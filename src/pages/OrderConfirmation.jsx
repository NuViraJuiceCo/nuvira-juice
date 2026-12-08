import React, { useState, useEffect, useRef } from 'react';
import SEO from '@/components/SEO';
import BrowserAppPrompt from '@/components/BrowserAppPrompt';
import GoogleCustomerReviewsOptIn from '@/components/GoogleCustomerReviewsOptIn';
import { HEALTH_ADVISORY_CONFIG } from '@/components/HealthAdvisory';
import { SAFE_TOP_PADDING } from '@/components/layout/MobilePageHeader';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';
import { invalidateCustomerDashboard } from '@/lib/customerDashboardQueries';
import { CheckCircle, Truck, ArrowRight, Home, Clock, Mail, Gift, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { redirectToLogin } from '@/lib/nativeAuthRedirect';
import {
  ANALYTICS_CONSENT_EVENT,
  trackGooglePurchase,
} from '@/lib/googleAnalytics';
import { MARKETING_CONSENT_EVENT } from '@/lib/metaPixel';
import { classifyOrderConfirmation, isVerifiedNoPaymentOrder } from '@/lib/orderConfirmationState';
import { trackSnapPurchase } from '@/lib/snapPixel';
import {
  GUEST_LOYALTY_ACTIVATION_RETURN_ROUTE,
  purchasePointsForTotal,
  saveGuestLoyaltyActivationContext,
} from '@/lib/guestLoyaltyActivation';

const POLLING_TIMEOUT_MS = 60000;
const POLL_INTERVAL_MS = 3000;

/**
 * OrderConfirmation — lookup priority:
 * 1. Guest order + session-scoped token → token-authorized sanitized lookup
 * 2. ?session_id=cs_xxx  → calls getOrderBySession backend (handles webhook delay gracefully)
 * 3. ?order_number=NV-XX → direct entity filter (legacy / fast path)
 * 4. /order-confirmation/:id → entity ID lookup (legacy path)
 * 5. No params → friendly "check your orders" fallback
 *
 * NEVER navigates back to /checkout after a successful payment.
 */
export default function OrderConfirmation() {
  const queryClient = useQueryClient();
  const queryParams = new URLSearchParams(window.location.search);
  const sessionId   = queryParams.get('session_id');
  const orderNumber = queryParams.get('order_number');
  // pi= param from embedded checkout — treat same as order_number lookup
  const piParam     = queryParams.get('pi');
  const isGuestCheckout = queryParams.get('guest_checkout') === '1';

  const rawPathParam = window.location.pathname.split('/').pop();
  const pathId = rawPathParam && rawPathParam !== 'order-confirmation' ? rawPathParam : null;

  const lookupMode = isGuestCheckout && orderNumber
    ? 'guest_order'
    : sessionId ? 'session_id' : orderNumber ? 'order_number' : pathId ? 'path_id' : 'none';

  const [order, setOrder]         = useState(null);
  const [loading, setLoading]     = useState(lookupMode !== 'none');
  const [timedOut, setTimedOut]   = useState(false);
  const [paymentOk, setPaymentOk] = useState(false);
  const [confirmationUnavailable, setConfirmationUnavailable] = useState(false);
  const [resolvedOrderNumber, setResolvedOrderNumber] = useState(orderNumber || null);

  const pollRef    = useRef(null);
  const timeoutRef = useRef(null);
  const startTime  = useRef(Date.now());
  const snapPurchaseTrackedRef = useRef('');
  const dashboardOrdersInvalidatedRef = useRef(new Set());

  useEffect(() => {
    if (lookupMode === 'none') return;

    let finished = false;
    let requestInFlight = false;
    const stopPolling = () => {
      finished = true;
      clearInterval(pollRef.current);
      clearTimeout(timeoutRef.current);
    };
    const poll = async () => {
      if (finished || requestInFlight) return;
      requestInFlight = true;
      try {
        if (lookupMode === 'guest_order') {
          let guestConfirmation = null;
          try {
            guestConfirmation = JSON.parse(sessionStorage.getItem('nuvira_guest_order_confirmation') || 'null');
          } catch {
            guestConfirmation = null;
          }
          const tokenIsFresh = guestConfirmation?.timestamp && Date.now() - Number(guestConfirmation.timestamp) < 24 * 60 * 60 * 1000;
          if (!tokenIsFresh || guestConfirmation?.order_number !== orderNumber || !guestConfirmation?.token) {
            setConfirmationUnavailable(true);
            setLoading(false);
            stopPolling();
            return;
          }
          // Older saved receipts have no fulfillment marker. The mixed reader also supports local orders.
          const lookup = {
            mode: 'guest_order_status',
            order_number: orderNumber,
            guest_order_token: guestConfirmation.token,
          };
          const res = guestConfirmation.mixed_bag === false
            ? await base44.functions.invoke('createPaymentIntent', lookup)
            : await base44.functions.invoke('nuviraMixedBagCheckout', lookup);
          if (finished) return;
          const data = res?.data || res;
          if (data?.found && data?.order) {
            const state = classifyOrderConfirmation(data.order);
            if (state === 'pending') return;
            if (state === 'not_completed') {
              setConfirmationUnavailable(true); setLoading(false);
              stopPolling(); return;
            }
            setOrder(data.order);
            setLoading(false);
            saveGuestLoyaltyActivationContext({
              ...data.order,
              guest_order_token: guestConfirmation.token,
            });
            sessionStorage.removeItem('nuvira_guest_order_confirmation');
            stopPolling();
            return;
          }
        } else if (lookupMode === 'session_id') {
          const res = await base44.functions.invoke('getOrderBySession', { session_id: sessionId });
          if (finished) return;
          const data = res.data;

          // If Stripe confirms payment but order not created yet, keep polling
          if (data.payment_status === 'paid' || data.session_status === 'complete') {
            setPaymentOk(true);
          }

          if (data.order_number) {
            setResolvedOrderNumber(data.order_number);
          }

          if (data.found && data.order) {
            const state = classifyOrderConfirmation(data.order);
            if (state === 'pending') return;
            if (state === 'not_completed') {
              setConfirmationUnavailable(true); setLoading(false);
              stopPolling(); return;
            }
            setOrder(data.order);
            setLoading(false);
            stopPolling();
            return;
          }

        } else if (lookupMode === 'order_number') {
          const orders = await base44.entities.Order.filter({ order_number: orderNumber });
          if (finished) return;
          if (orders && orders.length > 0) {
            const o = orders[0];
            const state = classifyOrderConfirmation(o);
            if (state === 'pending') return;
            if (state === 'not_completed') {
              setConfirmationUnavailable(true); setLoading(false);
              stopPolling(); return;
            }
            setOrder(o);
            setLoading(false);
            stopPolling();
            return;
          }

        } else if (lookupMode === 'path_id') {
          const orders = await base44.entities.Order.filter({ id: pathId });
          if (finished) return;
          if (orders && orders.length > 0) {
            const state = classifyOrderConfirmation(orders[0]);
            if (state === 'pending') return;
            if (state === 'not_completed') {
              setConfirmationUnavailable(true); setLoading(false);
              stopPolling(); return;
            }
            setOrder(orders[0]);
            setLoading(false);
            stopPolling();
            return;
          }
        }
      } catch (e) {
        if (finished) return;
        if (lookupMode === 'guest_order' && [400, 403].includes(Number(e?.status))) {
          setConfirmationUnavailable(true);
          setLoading(false);
          stopPolling();
          return;
        }
        console.warn('[OrderConfirmation] Poll error:', e.message);
      } finally {
        requestInFlight = false;
      }
    };

    // Start polling immediately then every POLL_INTERVAL_MS
    poll();
    if (!finished) pollRef.current = setInterval(poll, POLL_INTERVAL_MS);

    // Timeout after POLLING_TIMEOUT_MS
    if (!finished) timeoutRef.current = setTimeout(() => {
      stopPolling();
      setTimedOut(true);
      setLoading(false);
    }, POLLING_TIMEOUT_MS);

    return stopPolling;
  }, []);

  useEffect(() => {
    // `order` is populated only by the accepted backend/entity readbacks above.
    // URL parameters or Stripe-session status alone never refresh account data.
    if (classifyOrderConfirmation(order) !== 'confirmed') return;
    const orderKey = String(order.id || order.order_number || '');
    if (!orderKey || dashboardOrdersInvalidatedRef.current.has(orderKey)) return;
    dashboardOrdersInvalidatedRef.current.add(orderKey);
    void invalidateCustomerDashboard(queryClient);
  }, [order, queryClient]);

  useEffect(() => {
    if (!order || (lookupMode !== 'session_id' && lookupMode !== 'order_number')) return undefined;

    const trackPurchase = () => {
      void trackGooglePurchase(order);
    };
    const trackSnap = async () => {
      const trackingKey = String(order?.order_number || order?.id || '');
      if (!trackingKey || snapPurchaseTrackedRef.current === trackingKey) return;
      const tracked = await trackSnapPurchase(order);
      if (tracked) snapPurchaseTrackedRef.current = trackingKey;
    };
    trackPurchase();
    void trackSnap();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, trackPurchase);
    window.addEventListener(MARKETING_CONSENT_EVENT, trackSnap);
    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, trackPurchase);
      window.removeEventListener(MARKETING_CONSENT_EVENT, trackSnap);
    };
  }, [lookupMode, order]);

  // ── Case 1: No params ──────────────────────────────────────────────────────
  if (lookupMode === 'none') {
    return (
      <div
        className="min-h-[80vh] flex flex-col items-center justify-center px-4 pb-8 text-center"
        style={{ paddingTop: SAFE_TOP_PADDING }}
      >
        <SEO title="Order Processing" noindex={true} />
        <div className="nuvira-icon-badge w-20 h-20 rounded-full flex items-center justify-center mb-5">
          <Mail className="w-10 h-10" />
        </div>
        <h1 className="font-heading text-2xl font-bold mb-2">Check Your Orders</h1>
        <p className="text-sm text-muted-foreground max-w-xs mb-6 leading-relaxed">
          We're processing your order. Please check your account orders — your order will appear there shortly. If you don't see it within a few minutes, contact us.
        </p>
        <div className="space-y-2.5 w-full max-w-sm">
          <Link to="/account/orders" className="block">
            <Button className="nuvira-gradient-button w-full h-11 rounded-xl font-semibold text-sm">
              View My Orders <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link to="/" replace className="block">
            <Button variant="outline" className="w-full h-11 rounded-xl font-semibold text-sm">
              <Home className="w-4 h-4 mr-2" /> Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // ── Case 2: Still polling ──────────────────────────────────────────────────
  if (loading) {
    const elapsed = Math.floor((Date.now() - startTime.current) / 1000);
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center" style={{ paddingTop: SAFE_TOP_PADDING }}>
        <SEO title="Order Processing" noindex={true} />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full mb-6"
        />
        <h2 className="font-heading text-xl font-bold mb-2">
          {paymentOk ? 'Finalizing your order…' : 'Confirming your order…'}
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs">
          We're checking your checkout status and delivery details. This usually takes a few seconds.
        </p>
        {elapsed > 10 && (
          <p className="text-xs text-muted-foreground mt-3 opacity-60">Still working… ({elapsed}s)</p>
        )}
        <p className="text-xs text-muted-foreground mt-4 opacity-50">Please do not place another order.</p>
      </div>
    );
  }

  // ── Case 3: Timed out ──────────────────────────────────────────────────────
  if ((timedOut || confirmationUnavailable) && !order) {
    return (
      <div
        className="min-h-[80vh] flex flex-col items-center justify-center px-4 pb-8 text-center"
        style={{ paddingTop: SAFE_TOP_PADDING }}
      >
        <SEO title="Check Your Order Status" noindex={true} />
        <div className="nuvira-icon-badge w-20 h-20 rounded-full flex items-center justify-center mb-5">
          <Clock className="w-10 h-10" />
        </div>
        <h1 className="font-heading text-2xl font-bold mb-2">Let's Check Your Order</h1>
        {(resolvedOrderNumber) && (
          <p className="text-sm text-muted-foreground mb-1">Order #{resolvedOrderNumber}</p>
        )}
        <p className="text-sm text-muted-foreground max-w-xs mb-6 leading-relaxed">
          We couldn't confirm the final order status here. Check your orders or your confirmation email. If you're unsure, contact NuVira before trying again.
          <strong className="block mt-2 text-foreground">Please do not place another order.</strong>
        </p>
        <div className="space-y-2.5 w-full max-w-sm">
          <Link to="/account/orders" className="block">
            <Button className="nuvira-gradient-button w-full h-11 rounded-xl font-semibold text-sm">
              View My Orders <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link to="/" replace className="block">
            <Button variant="outline" className="w-full h-11 rounded-xl font-semibold text-sm">
              <Home className="w-4 h-4 mr-2" /> Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!order) return null;

  const purchasePoints = Number(order.earned_points ?? purchasePointsForTotal(order.total));

  // ── Case 4: Order confirmed ────────────────────────────────────────────────
  return (
    <>
    <BrowserAppPrompt pageRoute="/account/orders" />
    <GoogleCustomerReviewsOptIn order={order} />
    <div
      className="min-h-[80vh] flex flex-col items-center justify-center px-4 pb-8"
      style={{ paddingTop: SAFE_TOP_PADDING }}
    >
      <SEO title="Order Confirmed" description="Your NuVira Juice order has been confirmed." noindex={true} />
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="nuvira-icon-badge w-20 h-20 rounded-full flex items-center justify-center mb-5"
      >
        <CheckCircle className="w-10 h-10" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <h1 className="font-heading text-2xl font-bold mb-1">Your Order is Confirmed!</h1>
        <p className="text-sm text-muted-foreground mb-1">Order #{order.order_number}</p>
        <p className="text-xs text-muted-foreground">We've received your NuVira order</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-sm mt-6"
      >
        {/* Delivery Info */}
        <div className="bg-nuvira-gradient-soft border border-nuvira rounded-xl p-4 flex items-center gap-3 mb-4">
          <Truck className="w-5 h-5 text-primary shrink-0" />
          <div>
            <p className="text-sm font-semibold text-primary">
              {order.shipped_goods ? 'Estimated local delivery' : 'Estimated delivery'}
            </p>
            <p className="text-xs text-muted-foreground">
              {order.estimated_delivery_date
                ? format(new Date(order.estimated_delivery_date + 'T00:00:00'), 'EEEE, MMMM d')
                : 'Included in our next fresh batch'}
            </p>
          </div>
        </div>

        {/* Health Advisory Reminder */}
         <div className="rounded-2xl p-3.5 border mb-6 flex items-start gap-3" style={{ background: 'rgba(11, 61, 46, 0.06)', borderColor: 'rgba(218, 165, 32, 0.25)' }}>
           <svg className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'rgba(218, 165, 32, 0.6)' }} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
           <p className="text-xs text-foreground/70 leading-relaxed">
             {HEALTH_ADVISORY_CONFIG.confirmationNotice}
           </p>
         </div>

        {/* Order Summary */}
         <div className="nuvira-premium-card rounded-xl p-4 mb-6">
           <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
             Order Summary
           </h3>
          {order.shipped_goods && <h4 className="mb-2 text-sm font-semibold">Local NuVira delivery</h4>}
          {order.items?.map((item, i) => (
            <div key={i} className="flex justify-between text-sm mb-1">
              <span>{item.quantity}x {item.title}</span>
              <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          {order.shipped_goods && <>
            <div className="flex justify-between text-sm"><span>Local delivery</span><span>${Number(order.delivery_fee || 0).toFixed(2)}</span></div>
            <h4 className="my-2 border-t pt-3 text-sm font-semibold">Shipped merchandise</h4>
            {order.shipped_goods.items?.map(item => (
              <div key={item.product_id} className="mb-1 flex justify-between gap-4 text-sm">
                <span>{item.quantity} × {item.title}<small className="block text-muted-foreground">{[item.color, item.size].filter(Boolean).join(' · ')}</small></span>
                <span>${(item.unitCents * item.quantity / 100).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between text-sm"><span>Merchandise shipping</span><span>${(order.shipped_goods.shippingCents / 100).toFixed(2)}</span></div>
            <div className="flex justify-between text-sm"><span>Merchandise tax</span><span>${(order.shipped_goods.taxCents / 100).toFixed(2)}</span></div>
          </>}
          <div className="border-t border-border/50 mt-2 pt-2 flex justify-between text-sm font-bold">
            <span>Total</span>
            <span>${order.total?.toFixed(2)}</span>
          </div>
          {isVerifiedNoPaymentOrder(order) && (
            <p className="mt-2 text-xs font-medium text-primary">Reward redeemed · No payment required</p>
          )}
        </div>

        {isGuestCheckout && (
          <div className="relative mb-6 overflow-hidden rounded-2xl border border-primary/25 bg-primary/5 p-4">
            <Sparkles className="absolute -right-2 -top-2 h-16 w-16 text-primary/10" />
            <div className="relative flex items-start gap-3">
              <div className="nuvira-icon-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <Gift className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-bold text-foreground">{purchasePoints.toLocaleString()} points earned</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  We saved these points to your checkout email. Activate with that same email to access rewards and track this order.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="space-y-2.5">
          {isGuestCheckout ? (
            <Button onClick={() => redirectToLogin(GUEST_LOYALTY_ACTIVATION_RETURN_ROUTE)} className="nuvira-gradient-button w-full h-11 rounded-xl font-semibold text-sm">
              Activate My Points <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <>
              <Link to={`/order-tracker/${order.order_number || order.id}`} className="block">
                <Button className="nuvira-gradient-button w-full h-11 rounded-xl font-semibold text-sm">
                  Track Your Order <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/account/orders" className="block">
                <Button variant="outline" className="w-full h-11 rounded-xl font-semibold text-sm">View All Orders</Button>
              </Link>
            </>
          )}
          <Link to="/" replace className="block">
            <Button variant="ghost" className="w-full h-11 rounded-xl font-semibold text-sm">
              <Home className="w-4 h-4 mr-2" /> Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
    </>
  );
}
