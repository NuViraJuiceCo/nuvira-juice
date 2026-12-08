import { customerBack } from '@/lib/customerBackNavigation';
import React, { useState, useRef } from 'react';
import { availableCreditBalance } from '@/lib/creditBalance';
import SEO from '@/components/SEO';
import {isPrintifyLine, goodsRequestItems} from '@/lib/bagFulfillment';
import ShippedOrderItems from '@/components/checkout/ShippedOrderItems';
import ShippedGoodsCheckout from '@/components/checkout/ShippedGoodsCheckout';
import useShippedBagQuote from '@/components/checkout/useShippedBagQuote';
import CheckoutExperience, { CheckoutAction, CheckoutAddress, CheckoutRewardNotice } from '@/components/checkout/CheckoutExperience';
import OrderItemThumbnail from '@/components/orders/OrderItemThumbnail';
import FirstOrderOffer from '@/components/shop/FirstOrderOffer';
import EmbeddedPayment from '@/components/checkout/EmbeddedPayment';
import RewardEmbeddedCheckout from '@/components/checkout/RewardEmbeddedCheckout';
import PaidCheckoutRecovery from '@/components/checkout/PaidCheckoutRecovery';
import { readPaidCheckoutAttempt, savePaidCheckoutAttempt, clearPaidCheckoutAttempt } from '@/lib/paidCheckoutAttempt';
import { readRewardCheckoutRecovery, cancelRewardCheckoutRecovery } from '@/lib/rewardCheckoutRecovery';
import { readRewardCheckoutAttempt, saveRewardCheckoutAttempt, clearRewardCheckoutAttempt } from '@/lib/rewardCheckoutAttempt';
import { rewardDeliveryMinimumSubtotal, rewardDeliveryErrorMessage } from '@/lib/rewardDeliveryMinimum';
import { isEarnedRewardItem } from '@/lib/rewardSelection';
import { verifyCheckoutCatalog } from '@/lib/checkoutCatalogPreflight';
import { useCheckoutReceiptHandoff } from '@/lib/useCheckoutReceiptHandoff';
import { Navigate, useNavigate } from 'react-router-dom';
import { ChevronDown, Truck, Gift, LockKeyhole } from 'lucide-react';
import BagReturnSelector from '@/components/checkout/BagReturnSelector';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AddressAutocomplete from '@/components/AddressAutocomplete';
import { Label } from '@/components/ui/label';
import { useCart } from '@/lib/cartContext';
import { useAuth } from '@/lib/AuthContext';
import { isAdminUser } from '@/lib/admin-access';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { invalidateCustomerDashboard } from '@/lib/customerDashboardQueries';
import { Switch } from '@/components/ui/switch';
import { base44, invokeCustomerGateway } from '@/api/base44Client';
import { redirectToLogin } from '@/lib/nativeAuthRedirect';
import { saveGuestLoyaltyActivationContext } from '@/lib/guestLoyaltyActivation';
import DeliveryDatePicker from '@/components/checkout/DeliveryDatePicker';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { AnimatePresence } from 'framer-motion';
import OutOfAreaModal from '@/components/checkout/OutOfAreaModal';
import Zone3RouteReviewPanel from '@/components/checkout/Zone3RouteReviewPanel';
import { HEALTH_ADVISORY_CONFIG } from '@/components/HealthAdvisory';
import { normalizeValidatedCheckoutCode } from '@/lib/checkoutPromotions';
import { orderMinimumStatus } from '@/lib/orderMinimums';
import { buildCustomerName, normalizeNamePart, resolveCustomerIdentity } from '@/lib/customerIdentity';
import {
  getAnalyticsConsent,
  getGoogleMeasurementContext,
  trackGoogleAddPaymentInfo,
  trackGoogleAddShippingInfo,
} from '@/lib/googleAnalytics';
import { getMarketingConsent, getMetaCapiAttributionContext, trackMetaAddPaymentInfo } from '@/lib/metaPixel';
import { trackSnapAddBilling } from '@/lib/snapPixel';

const CHECKOUT_PROCESSING_WATCHDOG_MS = 20000;

const CHECKOUT_START_STAGES = {
  IDLE: 'idle',
  CHECKING_CART: 'checking_cart',
  SAVING_PROFILE: 'saving_profile',
  SAVING_BAG_RETURN: 'saving_bag_return',
  CREATING_PAYMENT_ATTEMPT: 'creating_payment_attempt',
  PAYMENT_ELEMENT_READY: 'payment_element_ready',
  FAILED_BEFORE_PAYMENT_ATTEMPT: 'failed_before_payment_attempt',
  PAYMENT_ATTEMPT_STATE_UNKNOWN: 'payment_attempt_state_unknown',
  SLOW_PROCESSING: 'slow_processing',
};

const CHECKOUT_COPY = {
  PRE_ATTEMPT_FAILURE: 'We couldn’t save your checkout details. Please check your connection and try again.',
  NO_WRITE_FAILURE: 'Checkout did not start. Please review your details and try again.',
  AMBIGUOUS_STATE: 'We couldn’t confirm whether checkout started. Please don’t retry yet. We’re checking your order.',
  SLOW_PROCESSING: 'Still checking your checkout. Please don’t close, refresh, or tap again.',
};

const normalizeCheckoutEmail = (value) => String(value || '').trim().toLowerCase();
const isValidCheckoutEmail = (value) => {
  const normalized = normalizeCheckoutEmail(value);
  return normalized.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
};

const BAG_RETURN_COMPLETED_STATUSES = new Set([
  'delivered',
  'picked_up',
  'fulfilled',
  'completed',
  'complete',
]);

const normalizeOrderStatus = (value) => String(value || '')
  .trim()
  .toLowerCase()
  .replace(/[\s-]+/g, '_');

const isEligibleBagReturnSourceOrder = (order) => {
  if (!order || order.is_test_order || order.is_abandoned_checkout || order.do_not_recover) return false;

  const paymentWasCaptured = order.payment_captured === true
    || ['paid', 'refunded'].includes(normalizeOrderStatus(order.payment_status))
    || ['paid', 'refunded'].includes(normalizeOrderStatus(order.financial_status));
  if (!paymentWasCaptured) return false;

  return [
    order.status,
    order.delivery_status,
    order.fulfillment_status,
    order.effective_delivery_status,
    order.effective_fulfillment_status,
  ].some(status => BAG_RETURN_COMPLETED_STATUSES.has(normalizeOrderStatus(status)));
};


export default function Checkout() {
  const {items,clearCart}=useCart();
  const {user}=useAuth();
  const navigate=useNavigate();
  const {receiptHandoff,handoffToReceipt}=useCheckoutReceiptHandoff({clearCart,navigate});
  if (receiptHandoff) return <p role="status">Payment received. Your receipt will arrive by email.</p>;
  if (items.length && items.every(isPrintifyLine)) return <ShippedGoodsCheckout
    key={JSON.stringify([user?.id, goodsRequestItems(items)])} user={user} items={items}
    onPaid={()=>{toast.success('Payment received. Your receipt will arrive by email.');handoffToReceipt('/shop',{clearPurchasedCart: true});}}/>;
  return <CheckoutFlow />;
}

function CheckoutFlow() {
  const navigate = useNavigate();
  const { items:bagItems, clearCart, clearEarnedRewardItems, trackCheckoutStarted } = useCart();
  const items=React.useMemo(()=>bagItems.filter(item=>!isPrintifyLine(item)),[bagItems]);
  const shippedItems=React.useMemo(()=>bagItems.filter(isPrintifyLine),[bagItems]);
  const subtotal=items.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const { receiptHandoff, handoffToReceipt } = useCheckoutReceiptHandoff({ clearCart, navigate });

  // Safety net 1: if Stripe redirected back to /checkout with session_id in URL
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');
    const orderNumber = params.get('order_number');
    if (sessionId) {
      const dest = `/order-confirmation?session_id=${sessionId}${orderNumber ? `&order_number=${orderNumber}` : ''}`;
      handoffToReceipt(dest, { replace: true });
      return;
    }
    // Safety net 2: detect pending session stored before Stripe redirect (PWA resume case)
    const pending = localStorage.getItem('nuvira_pending_checkout_session');
    if (pending) {
      try {
        const { session_id: sid, order_number: onum, timestamp } = JSON.parse(pending);
        // Only act on sessions < 30 minutes old
        if (sid && Date.now() - timestamp < 30 * 60 * 1000) {
          localStorage.removeItem('nuvira_pending_checkout_session');
          const dest = `/order-confirmation?session_id=${sid}${onum ? `&order_number=${onum}` : ''}`;
          handoffToReceipt(dest, { replace: true });
        } else {
          localStorage.removeItem('nuvira_pending_checkout_session');
        }
      } catch {
        localStorage.removeItem('nuvira_pending_checkout_session');
      }
    }
  }, []);

  const { user, isLoadingAuth } = useAuth();
  const dashboardQueryClient = useQueryClient();
  // A checkout may reserve benefits even if the customer goes back or a request
  // times out. Never treat a pre-checkout account balance as freshly validated
  // on return. No payment authority changes. Entry starts no request; exit may
  // refresh an already-mounted destination observer to avoid a pending/idle page.
  React.useEffect(() => {
    void invalidateCustomerDashboard(dashboardQueryClient, { refetchType: 'none' });
    return () => { void invalidateCustomerDashboard(dashboardQueryClient); };
  }, [dashboardQueryClient]);
  const journeyCheckoutTrackedRef = useRef(false);
  const fulfillmentType = 'delivery';
  const isGuestCheckout = !user?.email;
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState(user?.email || '');
  const [address, setAddress] = useState({ street: '', city: '', state: '', zip: '' });
  const shipped=useShippedBagQuote(shippedItems,address,user);
  const shippedAmount=shipped.quote ? shipped.quote.totalCents/100 : shippedItems.reduce((sum,item)=>sum+item.price*item.quantity,0);
  const [phone, setPhone] = useState('');
  const [prefilled, setPrefilled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutStartStage, setCheckoutStartStage] = useState(CHECKOUT_START_STAGES.IDLE);
  const [checkoutStartMessage, setCheckoutStartMessage] = useState('');
  const [checkoutStartLocked, setCheckoutStartLocked] = useState(false);
  const [clientSecret, setClientSecret] = useState(null);
  const [rewardCheckoutSessionId, setRewardCheckoutSessionId] = useState(null);
  const [routeCheckout, setRouteCheckout] = useState(null);
  const [rewardCheckoutRecovery, setRewardCheckoutRecovery] = useState(null);
  const [rewardRecoveryState, setRewardRecoveryState] = useState(null);
  const [rewardRecoveryCheckedOwner, setRewardRecoveryCheckedOwner] = useState(null);
  const rewardAttemptTrackedRef = useRef(false);
  const rewardRecoveryOwnerRef = useRef(null);
  const paidAttemptRef = useRef(null);
  const [paidRecovery, setPaidRecovery] = useState(null);
  const [publishableKey, setPublishableKey] = useState(null);
  const [pendingOrderNumber, setPendingOrderNumber] = useState(null);
  const [paymentTotal, setPaymentTotal] = useState(0);
  const [confirmedDeliverySchedule, setConfirmedDeliverySchedule] = useState(null);
  const [usePoints, setUsePoints] = useState(false);
  const [smsConsent, setSmsConsent] = useState(false);
  const [showOutOfArea, setShowOutOfArea] = useState(false);
  const [bagReturn, setBagReturn] = useState({ smallBags: 0, toteBags: 0 });
  const [useCredits, setUseCredits] = useState(false);
  const [discountCodeInput, setDiscountCodeInput] = useState('');
  const [appliedDiscountCode, setAppliedDiscountCode] = useState(null);
  const [isApplyingDiscountCode, setIsApplyingDiscountCode] = useState(false);
  const [addressValidated, setAddressValidated] = useState(false);
  const [validatingAddress, setValidatingAddress] = useState(false);
  const [addressValidationError, setAddressValidationError] = useState('');
  const [rewardValidationError, setRewardValidationError] = useState('');
  const [rewardSelectionRevision, setRewardSelectionRevision] = useState(0);
  const [deliveryZone, setDeliveryZone] = useState(null);
  // Full eligibility result from validateDeliveryEligibility
  const [zoneEligibility, setZoneEligibility] = useState(null);
  const [healthAdvisoryAcknowledged, setHealthAdvisoryAcknowledged] = useState(false);
  const [selectedDeliveryOption, setSelectedDeliveryOption] = useState(null);
  const [scheduleOptionsOverride, setScheduleOptionsOverride] = useState(null);
  // Stable idempotency key for this checkout session — generated once on mount,
  // reused on retries so duplicate calls to createPaymentIntent return the same PI.
  const checkoutIdempotencyKey = React.useRef(
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `nv-checkout-${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
  const checkoutAttemptInFlightRef = useRef(false);
  const checkoutCustomerIdentityRef = useRef('');
  checkoutCustomerIdentityRef.current = `${user?.id || ''}:${user?.email || ''}`;
  const checkoutStartLockedRef = useRef(false);
  const checkoutWatchdogRef = useRef(null);
  const shippingAnalyticsTrackedRef = useRef(false);
  const paymentAnalyticsTrackedRef = useRef(false);
  const checkoutCode = appliedDiscountCode;
  const normalizedCustomerEmail = normalizeCheckoutEmail(user?.email || checkoutEmail);
  const guestOrderToken = React.useRef(
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? `${crypto.randomUUID()}-${crypto.randomUUID()}`
      : `nv-guest-${Date.now()}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`
  );

  React.useEffect(() => {
    if (user?.email) setCheckoutEmail(user.email);
  }, [user?.email]);

  React.useEffect(() => {
    if (items.length === 0 || journeyCheckoutTrackedRef.current) return;
    journeyCheckoutTrackedRef.current = true;
    trackCheckoutStarted();
  }, [items.length, trackCheckoutStarted]);

  const activeReward = React.useMemo(() => {
    if (!user?.email) return null;
    try { return JSON.parse(localStorage.getItem(`activeReward_${user.email}`)) || null; } catch { return null; }
  }, [user?.email, rewardSelectionRevision]);

  const { data: userProfile, isFetched: userProfileFetched } = useQuery({
    queryKey: ['user-profile-checkout', user?.email],
    queryFn: async () => {
      const profiles = await base44.entities.UserProfile.filter({ customer_email: user?.email });
      return profiles[0] || null;
    },
    enabled: !!user?.email,
  });

  // Pre-populate fields from saved profile once
  React.useEffect(() => {
    if (prefilled || !user) return;
    if (!userProfileFetched) return;
    const identity = resolveCustomerIdentity({ profile: userProfile, user });
    setFirstName(identity.firstName);
    setLastName(identity.lastName);
    if (userProfile?.phone) setPhone(userProfile.phone);
    if (userProfile?.address) {
      const parts = userProfile.address.split(',').map(s => s.trim());
      setAddress({ street: parts[0]||'', city: parts[1]||'', state: parts[2]||'', zip: parts[3]||'' });
    }
    if (userProfile?.sms_consent) setSmsConsent(true);
    setPrefilled(true);
  }, [userProfile, user, prefilled, userProfileFetched]);

  // Validate address in real-time for delivery orders
  const addressDebounceRef = React.useRef(null);
  const addressValidationRequestRef = React.useRef(0);
  const [hasShownOutOfAreaModal, setHasShownOutOfAreaModal] = React.useState(false);

  React.useEffect(() => {
    const validationRequestId = ++addressValidationRequestRef.current;
    setRewardValidationError('');
    if (addressDebounceRef.current) {
      clearTimeout(addressDebounceRef.current);
      addressDebounceRef.current = null;
    }

    if (fulfillmentType !== 'delivery') {
      setAddressValidated(true);
      setValidatingAddress(false);
      return;
    }

    const hasCompleteDeliveryAddress = Boolean(
      address.street?.trim() &&
      address.city?.trim() &&
      address.state?.trim() &&
      address.zip?.trim()
    );
    const addrString = [address.street, address.city, address.state, address.zip].filter(Boolean).join(', ');
    if (!hasCompleteDeliveryAddress) {
      setAddressValidated(false);
      setZoneEligibility(null);
      setDeliveryZone(null);
      setAddressValidationError('');
      setHasShownOutOfAreaModal(false);
      setValidatingAddress(false);
      return;
    }

    setValidatingAddress(true);
    setAddressValidationError('');
    // Clear previous result while re-validating
    setZoneEligibility(null);
    setAddressValidated(false);

    addressDebounceRef.current = setTimeout(async () => {
      const hasEarnedReward = Boolean(activeReward) || items.some(isEarnedRewardItem);
      let rewardValueUnconfirmed = hasEarnedReward || items.some(item => item.isBirthdayReward || item.birthday_product_id);
      try {
        const qualifyingSubtotal = await rewardDeliveryMinimumSubtotal({ subtotal, items, activeReward,
          preview: payload => base44.functions.invoke('createPaymentIntent', payload) });
        rewardValueUnconfirmed = false;
        if (addressValidationRequestRef.current !== validationRequestId) return;
        const res = await invokeCustomerGateway('validateDeliveryEligibility', {
          delivery_address: addrString,
          address_line1: address.street || '',
          address_city: address.city || '',
          address_state: address.state || '',
          address_postal_code: address.zip || '',
          cart_subtotal: qualifyingSubtotal,
          order_type: 'one_time',
        });
        const eligibility = res?.data || res;
        if (addressValidationRequestRef.current !== validationRequestId) return;
        if (!eligibility || typeof eligibility.checkout_allowed !== 'boolean') {
          throw new Error('invalid_delivery_eligibility_response');
        }
        setZoneEligibility(eligibility);

        // Zone 1 & Zone 2 (minimum met) → valid for checkout
        const isValid = !!eligibility?.checkout_allowed &&
          (eligibility.zone_type === 'core' || eligibility.zone_type === 'extended');

        setAddressValidated(isValid);
        setDeliveryZone(isValid ? { fee: eligibility.delivery_fee ?? 0, distance: eligibility.estimated_distance_miles } : null);

        // Show out-of-area modal for waitlist/unavailable
        if (eligibility?.zone_type === 'waitlist_only' && !hasShownOutOfAreaModal) {
          setHasShownOutOfAreaModal(true);
          setShowOutOfArea(true);
        }
      } catch (err) {
        if (addressValidationRequestRef.current !== validationRequestId) return;
        console.error('Address validation error:', err);
        setAddressValidated(false);
        setZoneEligibility(null);
        setDeliveryZone(null);
        if (rewardValueUnconfirmed && hasEarnedReward) {
          setRewardValidationError(rewardDeliveryErrorMessage(err));
          setAddressValidationError('');
        } else {
          setAddressValidationError(rewardValueUnconfirmed
            ? 'We could not verify your birthday reward. Return to your cart to review it before continuing.'
            : 'We could not verify this delivery address. Re-enter it and select a Google-verified suggestion.');
        }
      } finally {
        if (addressValidationRequestRef.current === validationRequestId) {
          setValidatingAddress(false);
        }
      }
    }, 800);

    return () => {
      clearTimeout(addressDebounceRef.current);
      if (addressValidationRequestRef.current === validationRequestId) addressValidationRequestRef.current += 1;
    };
  }, [address, fulfillmentType, subtotal, items, activeReward, hasShownOutOfAreaModal, rewardSelectionRevision]);

  const rewardSelectionLocked = Boolean(isSubmitting || checkoutStartLocked || clientSecret || rewardCheckoutSessionId || rewardCheckoutRecovery || paidAttemptRef.current);
  const resetRewardDeliveryValidation = () => {
    // Invalidate an in-flight quote before local selection changes can rerender.
    addressValidationRequestRef.current += 1;
    clearTimeout(addressDebounceRef.current);
    setAddressValidated(false);
    setZoneEligibility(null);
    setDeliveryZone(null);
    setAddressValidationError('');
    setRewardValidationError('');
    setRewardSelectionRevision(value => value + 1);
  };
  const handleRemoveCheckoutReward = () => {
    if (rewardSelectionLocked || checkoutAttemptInFlightRef.current || checkoutStartLockedRef.current) return;
    try {
      if (user?.email) localStorage.removeItem(`activeReward_${user.email}`);
    } catch {
      toast.error('We could not remove the saved selection. Please try again.');
      return;
    }
    resetRewardDeliveryValidation();
    clearEarnedRewardItems();
    // Do not automatically spend a larger points/credit amount after removal.
    setUsePoints(false);
    setUseCredits(false);
    setAppliedDiscountCode(null);
    toast.success('Reward removed from this order. Your points have not been spent.');
    requestAnimationFrame(() => document.querySelector('.nv-checkout-active h2')?.focus());
  };
  const handleRetryCheckoutReward = () => {
    if (rewardSelectionLocked || checkoutAttemptInFlightRef.current || checkoutStartLockedRef.current) return;
    resetRewardDeliveryValidation();
  };

  const {
    data: scheduleOptionsPayload,
    isLoading: scheduleOptionsLoading,
  } = useQuery({
    queryKey: ['checkout-schedule-options'],
    queryFn: async () => {
      const res = await base44.functions.invoke('calculateNuViraFulfillmentSchedule', {
        mode: 'options',
        created_at: new Date().toISOString(),
        option_count: 2,
      });
      const data = res?.data || res;
      if (!data?.ok || !Array.isArray(data.options)) {
        throw new Error(data?.error || 'Could not load delivery windows');
      }
      return data;
    },
    staleTime: 60 * 1000,
  });

  const { data: userCreditsData } = useQuery({
    queryKey: ['nuvira-credits-checkout', user?.email],
    queryFn: async () => {
      const res = await base44.entities.NuViraCredit.filter({ customer_email: user?.email });
      return res.length === 1 ? res[0] : null;
    },
    enabled: !!user?.email,
  });

  const { data: lastOrderData = [] } = useQuery({
    queryKey: ['last-order-checkout', user?.email],
    queryFn: async () => {
      const recentOrders = await base44.entities.Order.filter(
        { customer_email: user?.email },
        '-created_date',
        20
      );
      return recentOrders.filter(isEligibleBagReturnSourceOrder).slice(0, 1);
    },
    enabled: !!user?.email,
  });

  const { data: userPointsData, refetch: refreshCheckoutPoints } = useQuery({
    queryKey: ['user-points', user?.email],
    queryFn: () => base44.entities.UserPoints.filter({ customer_email: user?.email }),
    enabled: !!user?.email,
  });

  // Fetch active subscription + plan to apply perks
  const { data: activeSubscription } = useQuery({
    queryKey: ['active-subscription', user?.email],
    queryFn: async () => {
      const subs = await base44.entities.Subscription.filter({ customer_email: user.email, status: 'active' });
      if (!subs.length) return null;
      const plans = await base44.entities.SubscriptionPlan.list();
      const plan = plans.find(p => p.id === subs[0].plan_id);
      return { ...subs[0], plan };
    },
    enabled: !!user?.email,
  });

  const subDiscountPct = activeSubscription?.plan?.discount_percent || 0;
  const subFreeDelivery = subDiscountPct > 0; // any discounted plan also gets free delivery

  const availablePoints = Math.max(0, Number(userPointsData?.[0]?.total_points || 0)
    - Number(userPointsData?.[0]?.reserved_points || 0));
  // 100 pts = $1
  // Selected tier points and a cash-value points discount share one balance.
  const maxDiscount = Math.floor(Math.max(0, availablePoints - Number(activeReward?.points_required || 0)) / 100);

  const deliveryOptions = scheduleOptionsOverride || scheduleOptionsPayload?.options || [];
  React.useEffect(() => {
    if (!deliveryOptions.length) {
      if (selectedDeliveryOption) setSelectedDeliveryOption(null);
      return;
    }
    const selectedStillValid = selectedDeliveryOption?.option_id &&
      deliveryOptions.some(option => option.option_id === selectedDeliveryOption.option_id);
    if (!selectedStillValid) {
      setSelectedDeliveryOption(deliveryOptions.find(option => option.is_default) || deliveryOptions[0]);
    }
  }, [deliveryOptions, selectedDeliveryOption]);
  const selectedDeliveryLabel = selectedDeliveryOption?.delivery_date
    ? format(new Date(selectedDeliveryOption.delivery_date + 'T12:00:00'), 'EEEE, MMMM d')
    : null;

  const rewardFreeDelivery = activeReward?.reward_type === 'free_delivery';
  const rewardDiscountPct = ['discount', 'discount_10pct'].includes(activeReward?.reward_type) ? 10 : 0;
  const rewardDiscountAmt = rewardDiscountPct > 0 ? subtotal * rewardDiscountPct / 100 : 0;
  const baseFee = zoneEligibility?.delivery_fee ?? deliveryZone?.fee ?? 0;
  const deliveryFee = (fulfillmentType === 'delivery' && !rewardFreeDelivery && !subFreeDelivery) ? baseFee : 0;
  const subDiscountAmt = Math.min(subtotal - rewardDiscountAmt,
    subDiscountPct > 0 ? Math.round(subtotal * subDiscountPct) / 100 : 0);
  const afterAccountDiscounts = Math.max(0, Math.round((subtotal - rewardDiscountAmt - subDiscountAmt) * 100) / 100);
  const pointsDiscount = usePoints ? Math.min(maxDiscount, afterAccountDiscounts) : 0;
  const pointsUsed = Math.round(pointsDiscount * 100);
  const availableCredits = availableCreditBalance(userCreditsData);
  const creditsDiscount = useCredits ? Math.min(availableCredits,
    Math.max(0, Math.round((afterAccountDiscounts - pointsDiscount) * 100) / 100)) : 0;
  const merchandiseTotalBeforePromotion = Math.max(
    0,
    subtotal - pointsDiscount - rewardDiscountAmt - subDiscountAmt - creditsDiscount
  );
  const referralDiscount = checkoutCode?.type === 'referral'
    ? Math.min(checkoutCode.amount, merchandiseTotalBeforePromotion)
    : 0;
  const promotionDiscount = checkoutCode?.type === 'promotion'
    ? Math.min(checkoutCode.amount, merchandiseTotalBeforePromotion)
    : 0;
  const checkoutCodeDiscount = referralDiscount + promotionDiscount;
  const totalBeforePromotion = merchandiseTotalBeforePromotion + deliveryFee + shippedAmount;
  const total = Math.max(0, merchandiseTotalBeforePromotion - checkoutCodeDiscount) + deliveryFee + shippedAmount;

  React.useEffect(() => {
    if (!checkoutCode) return;
    if (Math.abs(checkoutCode.eligibleSubtotal - merchandiseTotalBeforePromotion) < 0.01) return;
    setAppliedDiscountCode(null);
    setDiscountCodeInput('');
    toast.info('Reapply your discount code after changing another discount.');
  }, [checkoutCode, merchandiseTotalBeforePromotion]);

  // Last order bottle count for smart bag suggestion
  const lastOrderItems = lastOrderData[0]?.items || [];
  const lastOrderBottles = lastOrderItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const totalBottles = items.reduce((sum, item) => {
    if (item.category === 'bundle') return sum + (item.bottles_per_unit || 3) * item.quantity;
    if (item.category === 'juice') return sum + item.quantity;
    if (item.category === 'shot') return sum + item.quantity;
    if (!item.category && item.title && !/tote|bag|shirt|merch/i.test(item.title)) return sum + item.quantity;
    return sum;
  }, 0);

  const setCheckoutStartLockedSafely = (locked) => {
    checkoutStartLockedRef.current = locked;
    setCheckoutStartLocked(locked);
  };

  const forgetRewardAttempt = () => {
    if (!rewardAttemptTrackedRef.current) return;
    if (!user?.id) throw new Error('reward_recovery_owner_unavailable');
    clearRewardCheckoutAttempt(localStorage, user.id, checkoutIdempotencyKey.current);
    rewardAttemptTrackedRef.current = false;
  };
  const forgetPaidAttempt = () => {
    if (!paidAttemptRef.current) return;
    clearPaidCheckoutAttempt(localStorage, paidAttemptRef.current);
    paidAttemptRef.current = null;
  };

  React.useEffect(() => {
    if (isLoadingAuth) return;
    const owner = user?.id || '';
    // Rechecking auth for the same account must not tear down its active frame.
    if (rewardRecoveryOwnerRef.current === owner) return;
    let cancelled = false;
    let recoveryTimer;
    const recover = async () => {
      try {
        setRewardCheckoutRecovery(null);
        setRewardRecoveryState(null);
        setRewardCheckoutSessionId(null);
        setClientSecret(null);
        setCheckoutStartLockedSafely(false);
        setCheckoutStartMessage('');
        checkoutAttemptInFlightRef.current = false;
        setIsSubmitting(false);
        rewardAttemptTrackedRef.current = false;
        paidAttemptRef.current = null;
        setPaidRecovery(null);
        const guestPending = readPaidCheckoutAttempt(localStorage, 'guest');
        const memberPending = owner ? readPaidCheckoutAttempt(localStorage, `account:${owner}`) : null;
        const pending = owner ? readRewardCheckoutAttempt(localStorage, owner) : null;
        if (guestPending || memberPending) {
          if ((guestPending && memberPending) || pending) throw new Error('multiple_checkout_attempts_need_review');
          const paid = memberPending || guestPending;
          paidAttemptRef.current = paid;
          checkoutIdempotencyKey.current = paid.attempt_key;
          if (paid.owner === 'guest') guestOrderToken.current = paid.guest_order_token;
          setCheckoutStartLockedSafely(true);
          setPaidRecovery({ attempt: paid });
          return;
        }
        if (!pending) return;
        rewardAttemptTrackedRef.current = true;
        checkoutIdempotencyKey.current = pending.attempt_key;
        setCheckoutStartLockedSafely(true);
        setCheckoutStartStage(CHECKOUT_START_STAGES.PAYMENT_ATTEMPT_STATE_UNKNOWN);
        setCheckoutStartMessage('Checking your earlier reward checkout. Please do not start another order yet.');
        const response = await Promise.race([
          base44.functions.invoke('createPaymentIntent', {
            mode: 'read_reward_checkout_recovery', checkout_idempotency_key: pending.attempt_key,
          }),
          new Promise((_, reject) => {
            recoveryTimer = setTimeout(() => reject(new Error('reward_recovery_timeout')), 15000);
          }),
        ]);
        if (cancelled) return;
        const payload = response?.data;
        const recovery = payload?.ok === true && payload.writes_performed === false
          && ['open', 'complete', 'expired'].includes(payload.state)
          ? readRewardCheckoutRecovery({ ...payload, ok: false, error_code: 'REWARD_CHECKOUT_NOT_READY' }) : null;
        if (!recovery) throw new Error('reward_recovery_unconfirmed');
        setRewardCheckoutRecovery(recovery);
        setRewardRecoveryState(payload.state);
        setRouteCheckout(payload.routeReview || null);
        setCheckoutStartMessage(payload.state === 'complete'
          ? 'Your earlier reward confirmation reached the payment provider. Check your orders for its fulfillment status. Do not place it again.'
          : 'An earlier reward checkout was found. Check your orders, or cancel that attempt before starting again.');
      } catch {
        if (cancelled) return;
        // Corrupt/inaccessible storage is not proof there was no paid attempt.
        if (!rewardAttemptTrackedRef.current) setPaidRecovery({ attempt: null });
        setCheckoutStartLockedSafely(true);
        setCheckoutStartStage(CHECKOUT_START_STAGES.PAYMENT_ATTEMPT_STATE_UNKNOWN);
        setCheckoutStartMessage('We could not confirm your earlier reward checkout. Check your orders or contact NuVira before starting again.');
      } finally {
        clearTimeout(recoveryTimer);
        if (!cancelled) {
          rewardRecoveryOwnerRef.current = owner;
          setRewardRecoveryCheckedOwner(owner);
        }
      }
    };
    void recover();
    return () => { cancelled = true; clearTimeout(recoveryTimer); };
  }, [user?.id, isLoadingAuth]);

  const clearCheckoutProcessingWatchdog = () => {
    if (checkoutWatchdogRef.current) {
      clearTimeout(checkoutWatchdogRef.current);
      checkoutWatchdogRef.current = null;
    }
  };

  const startCheckoutProcessingWatchdog = () => {
    clearCheckoutProcessingWatchdog();
    checkoutWatchdogRef.current = setTimeout(() => {
      if (!clientSecret && checkoutAttemptInFlightRef.current) {
        setCheckoutStartStage(CHECKOUT_START_STAGES.SLOW_PROCESSING);
        setCheckoutStartMessage(CHECKOUT_COPY.SLOW_PROCESSING);
      }
    }, CHECKOUT_PROCESSING_WATCHDOG_MS);
  };

  React.useEffect(() => {
    return () => {
      clearCheckoutProcessingWatchdog();
      checkoutAttemptInFlightRef.current = false;
    };
  }, []);

  const isValidCheckoutStartSuccess = (data) => (
    typeof data?.clientSecret === 'string' &&
    data.clientSecret.includes('_secret_') &&
    typeof data?.publishableKey === 'string' &&
    typeof data?.orderNumber === 'string'
  );

  const isExplicitNoWriteCheckoutStartFailure = (data) => (
    data?.writes_performed === false &&
    data?.payment_intent_created === false &&
    data?.order_created === false
  );

  const markCheckoutStateUnknown = (error) => {
    if (error && typeof error === 'object') {
      error.checkoutStateUnknown = true;
      return error;
    }
    const unknown = new Error('checkout_state_unknown');
    unknown.checkoutStateUnknown = true;
    return unknown;
  };

  const showPreAttemptCheckoutFailure = () => {
    clearCheckoutProcessingWatchdog();
    checkoutAttemptInFlightRef.current = false;
    setCheckoutStartLockedSafely(false);
    setCheckoutStartStage(CHECKOUT_START_STAGES.FAILED_BEFORE_PAYMENT_ATTEMPT);
    setCheckoutStartMessage(CHECKOUT_COPY.PRE_ATTEMPT_FAILURE);
    setIsSubmitting(false);
    toast.error(CHECKOUT_COPY.PRE_ATTEMPT_FAILURE);
  };

  const showExplicitNoWriteCheckoutFailure = (message) => {
    try { forgetRewardAttempt(); forgetPaidAttempt(); } catch {
      showAmbiguousCheckoutStartState();
      return;
    }
    clearCheckoutProcessingWatchdog();
    checkoutAttemptInFlightRef.current = false;
    setCheckoutStartLockedSafely(false);
    setCheckoutStartStage(CHECKOUT_START_STAGES.FAILED_BEFORE_PAYMENT_ATTEMPT);
    setCheckoutStartMessage(CHECKOUT_COPY.NO_WRITE_FAILURE);
    setIsSubmitting(false);
    toast.error(message || CHECKOUT_COPY.NO_WRITE_FAILURE);
  };

  const showAmbiguousCheckoutStartState = () => {
    clearCheckoutProcessingWatchdog();
    checkoutAttemptInFlightRef.current = false;
    setCheckoutStartLockedSafely(true);
    setCheckoutStartStage(CHECKOUT_START_STAGES.PAYMENT_ATTEMPT_STATE_UNKNOWN);
    setCheckoutStartMessage(CHECKOUT_COPY.AMBIGUOUS_STATE);
    setIsSubmitting(false);
    if (paidAttemptRef.current) setPaidRecovery({ attempt: paidAttemptRef.current });
    toast.error(CHECKOUT_COPY.AMBIGUOUS_STATE);
  };

  const handlePlaceOrder = async (routeAcknowledged = false) => {
    if (checkoutAttemptInFlightRef.current || checkoutStartLockedRef.current) return;

    // Visiting /checkout directly must not bypass the cart's item minimum.
    // A fully earned bundle may qualify without adding any paid merchandise.
    const minimumStatus = orderMinimumStatus(items);
    if (!minimumStatus.meetsMinimum) {
      toast.error(minimumStatus.error);
      return;
    }

    // Block checkout if running inside an iframe (preview mode)
    if (window.self !== window.top) {
      alert('Checkout only works from the published app, not the preview.');
      return;
    }

    if (shippedItems.length && !shipped.quote) {
      toast.error('Confirm your shipping estimate before continuing.');
      return;
    }

    // Verify health advisory acknowledgment
    if (!healthAdvisoryAcknowledged) {
      toast.error('Please acknowledge the health advisory before placing your order.');
      return;
    }

    const normalizedFirstName = normalizeNamePart(firstName);
    const normalizedLastName = normalizeNamePart(lastName);
    const resolvedName = buildCustomerName(normalizedFirstName, normalizedLastName);

    if (!isValidCheckoutEmail(normalizedCustomerEmail)) {
      toast.error('Please enter a valid email for your receipt and delivery updates');
      return;
    }

    if (!normalizedFirstName || !normalizedLastName) {
      toast.error('Please enter the first and last name for this order');
      return;
    }

    const addrString = [address.street, address.city, address.state, address.zip].filter(Boolean).join(', ');
    if (fulfillmentType === 'delivery' && !address.street.trim()) {
      toast.error('Please enter a delivery address');
      return;
    }
    if (!phone.trim()) {
      toast.error('Please enter your phone number');
      return;
    }
    if (!selectedDeliveryOption?.option_id) {
      toast.error('We’re having trouble confirming your delivery window right now. Please try again in a few minutes or contact NuVira support.');
      return;
    }

    checkoutAttemptInFlightRef.current = true;
    setCheckoutStartLockedSafely(false);
    setCheckoutStartStage(CHECKOUT_START_STAGES.CHECKING_CART);
    setCheckoutStartMessage('');
    setIsSubmitting(true);
    startCheckoutProcessingWatchdog();

    let paymentAttemptStarted = false;

    try {
      // Confirm eligibility is valid before submitting (already validated by debounce, but double-check state)
      if (fulfillmentType === 'delivery') {
        if (!zoneEligibility?.checkout_allowed) {
          clearCheckoutProcessingWatchdog();
          checkoutAttemptInFlightRef.current = false;
          setIsSubmitting(false);
          if (zoneEligibility?.zone_type === 'waitlist_only') {
            setShowOutOfArea(true);
          } else {
            toast.error(zoneEligibility?.customer_message || 'Delivery is not available to this address. Please check your address.');
          }
          return;
        }
        // Route review uses the same protected checkout, with explicit consent.
        if (zoneEligibility.zone_type === 'route_review' && (routeAcknowledged !== true || !user?.id)) {
          clearCheckoutProcessingWatchdog();
          checkoutAttemptInFlightRef.current = false;
          setIsSubmitting(false);
          toast.error('This address requires route review. Please contact us to arrange delivery.');
          return;
        }
      }

      // Ordinary carts get the same server catalog authority as reward carts.
      // This read finishes before any profile, bag-return or payment write.
      if (!activeReward) {
        const preflightOwner = `${user?.id || ''}:${user?.email || ''}`;
        const discardObsoletePreflight = () => {
          // Unmount cleanup has already cleared the in-flight flag. Account
          // changes must also prevent this old closure from submitting data.
          if (!checkoutAttemptInFlightRef.current) return true;
          if (checkoutCustomerIdentityRef.current === preflightOwner) return false;
          clearCheckoutProcessingWatchdog();
          checkoutAttemptInFlightRef.current = false;
          setIsSubmitting(false);
          return true;
        };
        try {
          await verifyCheckoutCatalog((_name, payload) => base44.functions.invoke('createPaymentIntent', payload), items);
          if (discardObsoletePreflight()) return;
        } catch (error) {
          if (discardObsoletePreflight()) return;
          clearCheckoutProcessingWatchdog();
          checkoutAttemptInFlightRef.current = false;
          setCheckoutStartLockedSafely(false);
          setCheckoutStartStage(CHECKOUT_START_STAGES.FAILED_BEFORE_PAYMENT_ATTEMPT);
          setCheckoutStartMessage(error.message);
          setIsSubmitting(false);
          toast.error(error.message);
          // Keep any existing recovery marker and idempotency key untouched.
          return;
        }
      }

      // Save phone & address to profile so they persist to account settings
      if (user?.email) {
        setCheckoutStartStage(CHECKOUT_START_STAGES.SAVING_PROFILE);
        const profileData = {
          first_name: normalizedFirstName,
          last_name: normalizedLastName,
          phone: phone.trim(),
          address: addrString,
          sms_consent: smsConsent,
          sms_consent_date: smsConsent ? new Date().toISOString() : null,
        };
        const profiles = await base44.entities.UserProfile.filter({ customer_email: user.email });
        if (profiles.length > 0) {
          await base44.entities.UserProfile.update(profiles[0].id, profileData);
        } else {
          try {
            await base44.entities.UserProfile.create({ customer_email: user.email, ...profileData });
          } catch (error) {
            throw markCheckoutStateUnknown(error);
          }
        }
      }

      let pendingBagReturnId = null;

      // Save bag return request if any
      if ((bagReturn.smallBags > 0 || bagReturn.toteBags > 0) && user?.email) {
        setCheckoutStartStage(CHECKOUT_START_STAGES.SAVING_BAG_RETURN);
        // Check for existing pending return for this customer to avoid duplicates.
        // A read failure is pre-write and retryable; a lost response from create is ambiguous.
        const existingPending = await base44.entities.BagReturn.filter({
          customer_email: user.email,
          order_id: 'pending',
        });

        if (existingPending.length > 1) {
          throw new Error('Multiple pending bag returns need admin review before checkout.');
        }

        if (existingPending.length === 0) {
          try {
            const createdReturn = await base44.entities.BagReturn.create({
              order_id: 'pending', // will be updated post-checkout
              customer_email: user.email,
              small_bags_requested: bagReturn.smallBags,
              tote_bags_requested: bagReturn.toteBags,
              verification_status: 'requested',
              credit_issued: 0,
            });
            pendingBagReturnId = createdReturn?.id || null;
          } catch (error) {
            throw markCheckoutStateUnknown(error);
          }
        } else {
          pendingBagReturnId = existingPending[0].id;
          if (Number(existingPending[0].small_bags_requested || 0) !== bagReturn.smallBags ||
              Number(existingPending[0].tote_bags_requested || 0) !== bagReturn.toteBags) {
            await base44.entities.BagReturn.update(existingPending[0].id, {
              small_bags_requested: bagReturn.smallBags,
              tote_bags_requested: bagReturn.toteBags,
            });
          }
        }
      }

      setCheckoutStartStage(CHECKOUT_START_STAGES.CREATING_PAYMENT_ATTEMPT);
      paymentAttemptStarted = true;

      const analyticsMeasurementConsent = getAnalyticsConsent() === 'granted';
      const googleMeasurementContext = analyticsMeasurementConsent
        ? await getGoogleMeasurementContext()
        : null;
      const marketingMeasurementConsent = getMarketingConsent() === 'granted';
      const metaCapiContext = marketingMeasurementConsent
        ? getMetaCapiAttributionContext()
        : null;

      if (!checkoutAttemptInFlightRef.current || checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) return;

      // Persist before the request can reach Stripe. Only the fully covered
      // reward candidate uses this no-payment recovery contract. Storage
      // failure stops preparation; no secret, contact data or cart is saved.
      if (!isGuestCheckout && (activeReward || pointsUsed > 0 || creditsDiscount > 0) && totalBeforePromotion === 0) {
        saveRewardCheckoutAttempt(localStorage, user.id, checkoutIdempotencyKey.current);
        rewardAttemptTrackedRef.current = true;
      } else {
        const savedAttempt = await savePaidCheckoutAttempt(localStorage, {
          owner: isGuestCheckout ? 'guest' : `account:${user.id}`, email: normalizedCustomerEmail,
          attemptKey: checkoutIdempotencyKey.current, guestToken: isGuestCheckout ? guestOrderToken.current : null,
        });
        if (!checkoutAttemptInFlightRef.current || checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) {
          // No provider request was sent. Clear only this exact newly saved
          // reference, not a newer account/tab's attempt.
          try { clearPaidCheckoutAttempt(localStorage, savedAttempt); } catch { /* Retain ambiguous storage for review. */ }
          return;
        }
        paidAttemptRef.current = savedAttempt;
      }

      if (!checkoutAttemptInFlightRef.current || checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) return;

      const paymentRequest = {
        ...(zoneEligibility?.zone_type === 'route_review' ? {
          mode: 'prepare_route_review', customer_acknowledged_hold: routeAcknowledged === true,
        } : {}),
        items,
        ...(shippedItems.length ? {items:bagItems,bag_version:1,expected_shipped_cents:shipped.quote.totalCents} : {}),
        subtotal,
        delivery_fee: deliveryFee,
        // The backend applies public promotion codes itself. Sending the
        // pre-promotion total prevents a client-calculated code discount from
        // being trusted or subtracted twice.
        total: totalBeforePromotion,
        fulfillment_type: fulfillmentType,
        delivery_address: addrString,
        // Structured address fields (required by Hub)
        address_line1: address.street || '',
        address_line2: address.street2 || '',
        address_city: address.city || '',
        address_state: address.state || '',
        address_postal_code: address.zip || '',
        contact_phone: phone.trim(),
        selected_schedule_option_id: selectedDeliveryOption?.option_id || null,
        selected_schedule_option: selectedDeliveryOption || null,
        estimated_delivery_date: selectedDeliveryOption?.delivery_date || null,
        selected_delivery_date: selectedDeliveryOption?.delivery_date || null,
        assigned_delivery_date: selectedDeliveryOption?.delivery_date || null,
        production_date: selectedDeliveryOption?.production_date || null,
        delivery_window_label: selectedDeliveryOption?.delivery_window_label || null,
        delivery_window_start: selectedDeliveryOption?.delivery_window_start || null,
        delivery_window_end: selectedDeliveryOption?.delivery_window_end || null,
        delivery_schedule_source: selectedDeliveryOption ? 'customer_selected' : 'system_default',
        customer_email: normalizedCustomerEmail,
        guest_checkout: isGuestCheckout,
        guest_order_token: isGuestCheckout ? guestOrderToken.current : null,
        customer_name: resolvedName,
        customer_first_name: normalizedFirstName,
        customer_last_name: normalizedLastName,
        points_discount: pointsDiscount,
        points_used: pointsUsed,
        credits_discount: creditsDiscount,
        referral_discount: referralDiscount,
        referral_code: checkoutCode?.type === 'referral' ? checkoutCode.code : null,
        promotion_code: checkoutCode?.type === 'promotion' ? checkoutCode.code : null,
        discount_code: checkoutCode?.code || null,
        discount_contract_version: 2,
        active_reward: activeReward || null,
        reward_discount: rewardDiscountAmt,
        // Zone eligibility snapshot
        zone_key: zoneEligibility?.zone_key || null,
        // Idempotency key — stable for this checkout session, reused on retries
        checkout_idempotency_key: checkoutIdempotencyKey.current,
        bag_return_request_id: pendingBagReturnId,
        // Health advisory acknowledgment
        health_advisory_acknowledged: true,
        health_advisory_acknowledged_at: new Date().toISOString(),
        health_advisory_version: HEALTH_ADVISORY_CONFIG.version,
        analytics_measurement_consent: analyticsMeasurementConsent ? 'granted' : 'denied',
        google_measurement_context: googleMeasurementContext,
        marketing_measurement_consent: marketingMeasurementConsent ? 'granted' : 'denied',
        meta_capi_context: metaCapiContext,
      };
      const res = shippedItems.length
        ? await base44.functions.invoke('nuviraMixedBagCheckout', paymentRequest)
        : await base44.functions.invoke('createPaymentIntent', paymentRequest);

      if (!checkoutAttemptInFlightRef.current || checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) return;

      if (shippedItems.length && res.data?.shippedGoods?.totalCents !== shipped.quote.totalCents) {
        throw Error('The merchandise total changed. Review your bag before paying.');
      }
      if (res.data?.checkoutKind === 'reward_no_payment' && res.data.checkoutCompleted === true
        && res.data.effectiveTotal === 0 && typeof res.data.orderNumber === 'string'
        && /^cs_[A-Za-z0-9_]+$/.test(res.data.checkoutSessionId || '') && !isGuestCheckout) {
        clearCheckoutProcessingWatchdog();
        checkoutAttemptInFlightRef.current = false;
        // A provider replay is not proof of local settlement. The confirmation
        // page polls the owned order and requires the verified reward receipt.
        try { forgetRewardAttempt(); forgetPaidAttempt(); } catch { /* The owned order remains the recovery destination. */ }
        localStorage.removeItem('nuvira_pending_checkout_session');
        if (res.data.routeReview) handoffToReceipt('/zone3-review-submitted', { clearPurchasedCart: true, state: {
          requestNumber: res.data.requestNumber, darId: res.data.darId, total: 0 } });
        else handoffToReceipt(`/order-confirmation?order_number=${encodeURIComponent(res.data.orderNumber)}`, { clearPurchasedCart: true });
        return;
      }

      const rewardSessionResponse = res.data?.checkoutKind === 'reward_no_payment';
      const validRewardSession = rewardSessionResponse && !isGuestCheckout && res.data.effectiveTotal === 0
        && /^cs_[A-Za-z0-9_]+$/.test(res.data.checkoutSessionId || '')
        && res.data.clientSecret?.startsWith(`${res.data.checkoutSessionId}_secret_`);
      const validPaymentIntent = !rewardSessionResponse && !res.data?.checkoutKind
        && typeof res.data?.clientSecret === 'string' && res.data.clientSecret.startsWith('pi_');
      if (isValidCheckoutStartSuccess(res.data) && (validPaymentIntent || validRewardSession)) {
        if (validRewardSession) {
          saveRewardCheckoutAttempt(localStorage, user.id, checkoutIdempotencyKey.current);
          rewardAttemptTrackedRef.current = true;
          // The authoritative total can change the provider type (for example,
          // a verified member delivery benefit). Save the new recovery kind
          // before retiring the old one, never leave a confirmable gap.
          forgetPaidAttempt();
        } else {
          if (!paidAttemptRef.current) {
            const savedAttempt = await savePaidCheckoutAttempt(localStorage, {
              owner: isGuestCheckout ? 'guest' : `account:${user.id}`, email: normalizedCustomerEmail,
              attemptKey: checkoutIdempotencyKey.current, guestToken: isGuestCheckout ? guestOrderToken.current : null,
            });
            // Here Stripe already exists, so retain its old-owner marker even
            // if the account changed while local persistence was finishing.
            if (!checkoutAttemptInFlightRef.current || checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) return;
            paidAttemptRef.current = savedAttempt;
          }
          forgetRewardAttempt();
        }
        if (!checkoutAttemptInFlightRef.current || checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) return;
        console.group('[NuVira Checkout] createPaymentIntent Response');
        console.log('Source              : FRESH call to createPaymentIntent (not localStorage/sessionStorage)');
        console.log('orderNumber         :', res.data.orderNumber);
        console.log('effectiveTotal      :', res.data.effectiveTotal);
        console.log('Checkout start      : success');
        console.groupEnd();

        clearCheckoutProcessingWatchdog();
        checkoutAttemptInFlightRef.current = false;
        setCheckoutStartLockedSafely(false);
        setCheckoutStartStage(CHECKOUT_START_STAGES.PAYMENT_ELEMENT_READY);
        setCheckoutStartMessage('');

        if (!shippingAnalyticsTrackedRef.current) {
          shippingAnalyticsTrackedRef.current = true;
          void trackGoogleAddShippingInfo(
            items,
            res.data.effectiveTotal ?? total,
            'Local delivery',
            checkoutCode?.code || '',
          );
        }

        // Embedded flow: surface PaymentElement in-page
        setClientSecret(res.data.clientSecret);
        setRouteCheckout(res.data.routeReview ? { requestNumber: res.data.requestNumber, darId: res.data.darId } : null);
        setRewardCheckoutSessionId(validRewardSession ? res.data.checkoutSessionId : null);
        setPublishableKey(res.data.publishableKey);
        setPendingOrderNumber(res.data.orderNumber);
        setPaymentTotal(res.data.effectiveTotal ?? total);
        setConfirmedDeliverySchedule(res.data.confirmedDeliverySchedule || null);
        setIsSubmitting(false);
        return;
      }

      const recoverableReward = !isGuestCheckout && readRewardCheckoutRecovery(res.data);
      if (recoverableReward) {
        setRewardCheckoutRecovery(recoverableReward);
        showAmbiguousCheckoutStartState();
        setCheckoutStartMessage('Your reward checkout could not finish preparing. Check your orders, or safely cancel this attempt before starting again.');
        return;
      }
      if (isExplicitNoWriteCheckoutStartFailure(res.data)) {
        showExplicitNoWriteCheckoutFailure(res.data?.message || res.data?.error);
        if (res.data?.error_code === 'STALE_DELIVERY_SELECTION') {
          const latest = Array.isArray(res.data.latest_options) ? res.data.latest_options : [];
          setScheduleOptionsOverride(latest);
          setSelectedDeliveryOption(latest.find(option => option.is_default) || latest[0] || null);
        }
        return;
      }

      showAmbiguousCheckoutStartState();
    } catch (error) {
      if (!checkoutAttemptInFlightRef.current || checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) return;
      const explicitFailure = error?.data || error?.response?.data || null;
      const recoverableReward = !isGuestCheckout && readRewardCheckoutRecovery(explicitFailure);
      if (recoverableReward) {
        setRewardCheckoutRecovery(recoverableReward);
        showAmbiguousCheckoutStartState();
        setCheckoutStartMessage('Your reward checkout could not finish preparing. Check your orders, or safely cancel this attempt before starting again.');
        return;
      }
      if (isExplicitNoWriteCheckoutStartFailure(explicitFailure)) {
        showExplicitNoWriteCheckoutFailure(explicitFailure?.message || explicitFailure?.error);
        return;
      }
      if (paymentAttemptStarted || error?.checkoutStateUnknown) {
        showAmbiguousCheckoutStartState();
        return;
      }
      showPreAttemptCheckoutFailure();
    }
  };

  if (receiptHandoff) {
    return <div className="min-h-[50vh] flex items-center justify-center px-6 text-center" role="status" aria-live="polite">
      Opening your order…
    </div>;
  }

  if (isLoadingAuth || rewardRecoveryCheckedOwner !== (user?.id || '')) {
    return <div className="min-h-[50vh] flex items-center justify-center px-6 text-center" role="status">
      Checking your secure checkout…
    </div>;
  }

  if (paidRecovery) return <PaidCheckoutRecovery key={`${user?.id || 'guest'}:${paidRecovery.attempt?.attempt_key || 'unknown'}`}
    attempt={paidRecovery.attempt}
    onCancelled={async () => {
      forgetPaidAttempt();
      checkoutIdempotencyKey.current = crypto.randomUUID();
      guestOrderToken.current = `${crypto.randomUUID()}-${crypto.randomUUID()}`;
      setPaidRecovery(null); setClientSecret(null); setPendingOrderNumber(null); setConfirmedDeliverySchedule(null); setRouteCheckout(null);
      setCheckoutStartLockedSafely(false); setCheckoutStartMessage(''); setIsSubmitting(false);
      setCheckoutStartStage(CHECKOUT_START_STAGES.IDLE);
      await refreshCheckoutPoints();
    }}
    onReceipt={async (attempt, proof) => {
      if (attempt.owner === 'guest') sessionStorage.setItem('nuvira_guest_order_confirmation', JSON.stringify({
        order_number: attempt.order_number, token: attempt.guest_order_token, timestamp: Date.now(),
      }));
      // Processing is not final. Retain its recovery marker until success is
      // provider-confirmed; never discard another cart assembled after reload.
      if (proof.state === 'succeeded') forgetPaidAttempt();
      handoffToReceipt(`/order-confirmation?order_number=${encodeURIComponent(attempt.order_number)}${attempt.owner === 'guest' ? '&guest_checkout=1' : ''}`);
    }} />;

  if (items.length === 0 && !checkoutStartLocked) {
    return <Navigate to="/cart" replace />;
  }

  // Block checkout if profile setup is incomplete
  if (user && userProfile !== undefined && !userProfile?.onboarding_complete) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 text-center">
        <div className="nuvira-icon-badge w-16 h-16 rounded-full flex items-center justify-center mb-4">
          <span className="text-3xl">🌿</span>
        </div>
        <h2 className="font-heading text-2xl font-bold mb-2">One Quick Step First</h2>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-xs">
          Before placing your order, we only need your name and phone number. Delivery details are collected here when delivery is selected.
        </p>
        <Button
          onClick={() => navigate('/account-setup')}
          className="w-full max-w-xs h-12 rounded-xl font-semibold"
        >
          Complete My Profile →
        </Button>
        <button
          onClick={() => customerBack(navigate, '/cart', true)}
          className="mt-4 text-xs text-muted-foreground underline"
        >
          Go back to cart
        </button>
      </div>
    );
  }

  const handleEditOrderDetails = async () => {
    if (isSubmitting || checkoutStartLocked) return;
    if (!rewardCheckoutSessionId && paidAttemptRef.current) {
      setClientSecret(null);
      setCheckoutStartLockedSafely(true);
      setPaidRecovery({ attempt: paidAttemptRef.current });
      return;
    }
    if (rewardCheckoutSessionId) {
      if (checkoutAttemptInFlightRef.current) return;
      checkoutAttemptInFlightRef.current = true;
      setIsSubmitting(true);
      try {
        const result = await base44.functions.invoke('createPaymentIntent', {
          mode: 'cancel_reward_checkout', checkout_session_id: rewardCheckoutSessionId,
        });
        if (result.data?.ok !== true || (result.data.checkout_session_expired !== true && result.data.route_review_cancelled !== true)
          || result.data.reward_reservation_released !== true) throw new Error('cancel_unconfirmed');
        forgetRewardAttempt();
        checkoutIdempotencyKey.current = crypto.randomUUID();
        setRewardCheckoutSessionId(null);
        await refreshCheckoutPoints();
      } catch {
        toast.error('We could not confirm cancellation. Check your orders before starting another checkout.');
        return;
      } finally {
        checkoutAttemptInFlightRef.current = false;
        setIsSubmitting(false);
      }
    }
    setClientSecret(null); setPendingOrderNumber(null); setConfirmedDeliverySchedule(null); setRouteCheckout(null);
  };

  const contactReady = isValidCheckoutEmail(normalizedCustomerEmail) && Boolean(normalizeNamePart(firstName) && normalizeNamePart(lastName) && phone.trim());
  const routeReview = zoneEligibility?.zone_type === 'route_review' && zoneEligibility?.checkout_allowed;
  const checkoutMinimum = orderMinimumStatus(items);
  const deliveryReady = checkoutMinimum.meetsMinimum && Boolean(routeReview || (addressValidated && zoneEligibility?.checkout_allowed && selectedDeliveryOption?.option_id));

  return (
    <CheckoutExperience
      items={bagItems}
      total={clientSecret ? paymentTotal : total}
      paymentReady={Boolean(clientSecret)}
      rewardOnly={Boolean(rewardCheckoutSessionId)}
      locked={isSubmitting || checkoutStartLocked}
      memberReady={Boolean(user?.email && prefilled && contactReady)}
      contactReady={contactReady}
      contactSummary={contactReady ? [buildCustomerName(firstName, lastName), normalizedCustomerEmail].join(' · ') : ''}
      deliverySummary={selectedDeliveryOption ? selectedDeliveryLabel : ''}
      deliveryReady={deliveryReady && (!shippedItems.length || !!shipped.quote)}
      deliveryMessage={!checkoutMinimum.meetsMinimum ? checkoutMinimum.error : validatingAddress ? 'Checking your delivery address…' : rewardValidationError ? 'Review the selected reward above to continue with delivery.' : addressValidationError || zoneEligibility?.customer_message || 'Enter your address and choose an available delivery window to continue.'}
      rewardNotice={<CheckoutRewardNotice reward={activeReward} error={rewardValidationError} hasRewardItems={items.some(isEarnedRewardItem)}
        locked={rewardSelectionLocked} checking={validatingAddress} onRemove={handleRemoveCheckoutReward}
        onEdit={clientSecret ? handleEditOrderDetails : undefined} editingLocked={isSubmitting || checkoutStartLocked}
        onRetry={handleRetryCheckoutReward} onReview={() => {
          if (!rewardSelectionLocked && !checkoutAttemptInFlightRef.current && !checkoutStartLockedRef.current) navigate('/rewards');
        }} />}
      onBack={() => customerBack(navigate, '/cart', true)}
      onEditBenefits={handleEditOrderDetails}
      benefitsLabel={user?.email && availablePoints >= 100 ? `Save up to $${maxDiscount.toFixed(2)} with points · Offers` : 'Rewards & discount code'}
      summary={<>
{/* Order Summary */}
      <div className="mx-4 bg-secondary/40 rounded-xl p-4 mb-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Order Summary</h3>
        {shippedItems.length>0 && <h4 className="mb-2 font-semibold">Local NuVira delivery</h4>}
        {items.map(item => (
          <div key={item.cart_line_key || item.product_id} className="nv-checkout-item">
            <OrderItemThumbnail item={item} /><span className="text-foreground/80">{item.quantity}x {item.title}</span>
            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div className="border-t border-border/50 mt-2 pt-2">
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
          </div>
          {pointsDiscount > 0 && (
            <div className="flex justify-between text-xs text-cyan-600 mb-1 font-medium">
              <span>Points Discount</span><span>-${pointsDiscount.toFixed(2)}</span>
            </div>
          )}
          {activeReward && rewardDiscountAmt > 0 && (
            <div className="flex justify-between text-xs text-primary mb-1 font-medium">
              <span>{activeReward.title}</span><span>-${rewardDiscountAmt.toFixed(2)}</span>
            </div>
          )}
          {activeReward && rewardFreeDelivery && (
            <div className="flex justify-between text-xs text-primary mb-1 font-medium">
              <span>{activeReward.title}</span><span>Free!</span>
            </div>
          )}
          {subDiscountAmt > 0 && (
            <div className="flex justify-between text-xs text-primary mb-1 font-medium">
              <span>Subscriber {subDiscountPct}% Discount</span><span>-${subDiscountAmt.toFixed(2)}</span>
            </div>
          )}
          {creditsDiscount > 0 && (
            <div className="flex justify-between text-xs text-primary mb-1 font-medium">
              <span>NuVira Credits</span><span>-${creditsDiscount.toFixed(2)}</span>
            </div>
          )}
          {referralDiscount > 0 && (
            <div className="flex justify-between text-xs text-primary mb-1 font-medium">
              <span>{checkoutCode?.label || 'Referral code'}</span><span>-${referralDiscount.toFixed(2)}</span>
            </div>
          )}
          {promotionDiscount > 0 && (
            <div className="flex justify-between text-xs text-primary mb-1 font-medium">
              <span>{checkoutCode?.label || 'Discount code'}</span><span>-${promotionDiscount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-xs text-muted-foreground mb-1">
            <span>Delivery</span>
            <span>{zoneEligibility ? (deliveryFee > 0 ? `$${deliveryFee.toFixed(2)}` : 'Free') : 'Calculated after address'}</span>
          </div>
          {shippedItems.length>0 && <section className="my-3 border-y py-3" aria-label="Shipped merchandise">
            <h4 className="font-semibold">Ships separately</h4>
            <ShippedOrderItems items={shippedItems} quote={shipped.quote} />
            {shipped.quote ? <dl className="mt-2 text-sm">{[['Merchandise',shipped.quote.subtotalCents],['Shipping',shipped.quote.shippingCents],['Estimated tax',shipped.quote.taxCents]].map(([label,value])=><div key={label} className="flex justify-between"><dt>{label}</dt><dd>${(value/100).toFixed(2)}</dd></div>)}</dl>
            : <p role="status">{shipped.error || 'Shipping and tax calculated for your delivery address.'} {shipped.error && <button type="button" className="underline" onClick={shipped.retry}>Retry estimate</button>}</p>}
          </section>}
          <div className="flex justify-between text-sm font-bold mt-1.5">
            <span>Total</span><span>${(clientSecret ? paymentTotal : total).toFixed(2)}</span>
          </div>
        </div>
      </div>
      </>}
      benefits={<>
{/* Subscriber Perks Banner */}
      {activeSubscription?.plan && (
        <div className="mx-4 mb-5 bg-nuvira-gradient-soft border border-nuvira rounded-xl p-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <span className="text-sm">⭐</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-primary">{activeSubscription.plan.name} Perks Applied!</p>
              <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                {subFreeDelivery && <p className="text-[11px] text-primary/80">✓ Free delivery</p>}
                {subDiscountPct > 0 && <p className="text-[11px] text-primary/80">✓ {subDiscountPct}% off your order (-${subDiscountAmt.toFixed(2)})</p>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NuVira Credits */}
      {user?.email && availableCredits > 0 && (
        <div className="mx-4 mb-5 bg-nuvira-gradient-soft border border-nuvira rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-primary/15 rounded-full flex items-center justify-center">
                <span className="text-sm">🌿</span>
              </div>
              <div>
                <p className="text-sm font-semibold">NuVira Credits</p>
                <p className="text-[11px] text-muted-foreground">${availableCredits.toFixed(2)} available</p>
              </div>
            </div>
            <Switch checked={useCredits} onCheckedChange={setUseCredits} />
          </div>
          {useCredits && (
            <p className="text-xs text-primary mt-2 font-medium">✓ -${creditsDiscount.toFixed(2)} applied to this order</p>
          )}
        </div>
      )}

      {/* Points Redemption */}
      {user?.email && availablePoints >= 100 && (
        <div className="mx-4 mb-5 bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-cyan-500/20 rounded-full flex items-center justify-center">
                <Gift className="w-4 h-4 text-cyan-600" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Use Loyalty Points</p>
                <p className="text-[11px] text-muted-foreground">{availablePoints.toLocaleString()} pts · save ${maxDiscount.toFixed(2)}</p>
              </div>
            </div>
            <Switch checked={usePoints} onCheckedChange={setUsePoints} />
          </div>
          {usePoints && (
            <p className="text-xs text-cyan-600 dark:text-cyan-400 mt-2 font-medium">✓ {pointsUsed.toLocaleString()} points applied · -${pointsDiscount.toFixed(2)} off</p>
          )}
        </div>
      )}

      {/* Discount Code */}
      <div className="mx-4 mb-5">
        <FirstOrderOffer className="mb-3" />
        <Label htmlFor="discount-code" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
          Discount Code
        </Label>
        <div className="flex gap-2">
          <Input
            id="discount-code"
            name="discountCode"
            aria-label="Discount Code"
            value={discountCodeInput}
            onChange={e => {
              setDiscountCodeInput(e.target.value);
              setAppliedDiscountCode(null);
            }}
            placeholder="Enter discount code"
            className="rounded-xl h-11 flex-1"
            disabled={Boolean(appliedDiscountCode)}
            autoCapitalize="characters"
            autoCorrect="off"
          />
          <Button
            type="button"
            variant="outline"
            className="rounded-xl h-11 px-4 shrink-0"
            disabled={isApplyingDiscountCode || (!appliedDiscountCode && !discountCodeInput.trim()) || (isGuestCheckout && !isValidCheckoutEmail(normalizedCustomerEmail))}
            onClick={async () => {
              if (appliedDiscountCode) {
                setAppliedDiscountCode(null);
                setDiscountCodeInput('');
                toast.success('Discount code removed');
                return;
              }
              setIsApplyingDiscountCode(true);
              try {
                const response = await base44.functions.invoke('createPaymentIntent', {
                  mode: 'validate_discount_code',
                  discount_code: discountCodeInput,
                  eligible_subtotal: merchandiseTotalBeforePromotion,
                  customer_email: normalizedCustomerEmail || null,
                  guest_checkout: isGuestCheckout,
                  points_discount: isGuestCheckout ? 0 : pointsDiscount,
                  reward_discount: isGuestCheckout ? 0 : rewardDiscountAmt,
                  credits_discount: isGuestCheckout ? 0 : creditsDiscount,
                  active_reward: isGuestCheckout ? null : activeReward || null,
                  points_used: isGuestCheckout ? 0 : pointsUsed,
                  items: items.map(item => ({ product_id: item.product_id, isFreeReward: item.isFreeReward === true,
                    isBirthdayReward: item.isBirthdayReward === true, birthday_product_id: item.birthday_product_id || null })),
                });
                const payload = response?.data || response;
                const resolvedCode = normalizeValidatedCheckoutCode(payload?.discount);
                if (!payload?.ok || !resolvedCode) {
                  toast.error('This discount code is not valid for the current order.');
                  return;
                }
                setDiscountCodeInput(resolvedCode.code);
                setAppliedDiscountCode(resolvedCode);
                toast.success(`${resolvedCode.label} applied`);
              } catch (error) {
                const message = error?.response?.data?.error || error?.message;
                toast.error(message || 'This discount code is not valid for the current order.');
              } finally {
                setIsApplyingDiscountCode(false);
              }
            }}
          >
            {isApplyingDiscountCode ? 'Checking...' : appliedDiscountCode ? 'Remove' : 'Apply'}
          </Button>
        </div>
        {checkoutCode && (
          <p className="text-xs text-primary font-medium mt-1.5">
            {checkoutCode.label} (-${checkoutCodeDiscount.toFixed(2)})
          </p>
        )}
      </div>
      </>}
      guest={isGuestCheckout ? <>
        <div className="mx-4 mb-5 rounded-2xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-start gap-3">
            <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">Secure guest checkout</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                No account is required. Google Pay, Apple Pay, and card are available at the secure payment step when supported on your device.
              </p>
              <p className="mt-2 text-[11px] font-medium leading-relaxed text-primary">
                You still earn 10 points per $1. After payment, use this same email to activate and access your rewards.
              </p>
              <button
                type="button"
                onClick={() => redirectToLogin('/checkout')}
                className="mt-2 text-[11px] font-semibold text-primary underline underline-offset-2"
              >
                Sign in to use rewards and view order history
              </button>
            </div>
          </div>
        </div>
      </> : null}
      contact={<>
{/* Contact */}
      <div className="px-4 space-y-4 mb-5">
        <div>
          <Label htmlFor="checkout-email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
            Email For Receipt &amp; Updates
          </Label>
          <Input
            id="checkout-email"
            name="email"
            type="email"
            inputMode="email"
            aria-label="Email for receipt and delivery updates"
            autoComplete="email"
            value={checkoutEmail}
            onChange={e => setCheckoutEmail(e.target.value)}
            placeholder="you@example.com"
            readOnly={Boolean(user?.email)}
            className="rounded-xl h-11"
          />
          {isGuestCheckout && checkoutEmail && !isValidCheckoutEmail(checkoutEmail) && (
            <p className="mt-1.5 text-xs font-medium text-destructive" role="alert">Enter a complete email address.</p>
          )}
        </div>
        <div>
          <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
            Name For This Order
          </Label>
          <div className="grid grid-cols-2 gap-3">
            <Input
              name="firstName"
              aria-label="First name"
              value={firstName}
              onChange={e => setFirstName(e.target.value)}
              placeholder="First name"
              autoComplete="given-name"
              className="rounded-xl h-11"
            />
            <Input
              name="lastName"
              aria-label="Last name"
              value={lastName}
              onChange={e => setLastName(e.target.value)}
              placeholder="Last name"
              autoComplete="family-name"
              className="rounded-xl h-11"
            />
          </div>
        </div>
        <div>
          <Label htmlFor="checkout-phone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
            Phone Number
          </Label>
          <Input
            id="checkout-phone"
            name="phone"
            type="tel"
            aria-label="Phone Number"
            autoComplete="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="(555) 123-4567"
            className="rounded-xl h-11"
          />
          <label className="flex items-start gap-2.5 mt-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={smsConsent}
              onChange={e => setSmsConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-border accent-primary shrink-0"
            />
            <span className="text-[11px] text-muted-foreground leading-snug">
              Send me order updates via SMS. I agree to receive text messages from NuVira Juice Co. at the number above. Message &amp; data rates may apply. Reply STOP to unsubscribe.
            </span>
          </label>
        </div>
        </div>
      </>}
      delivery={<>
{fulfillmentType === 'delivery' && (
          <div>
            <CheckoutAddress address={address} saved={Boolean(user?.email && prefilled)}>
            <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">
              Delivery Address
            </Label>
            <AddressAutocomplete
              value={address}
              onChange={setAddress}
              placeholder="123 Main St"
              className="rounded-xl h-11"
            />
            </CheckoutAddress>
            {validatingAddress && (
              <p className="text-xs text-muted-foreground mt-1.5">Checking delivery area...</p>
            )}
            {!validatingAddress && addressValidationError && (
              <p className="text-xs text-destructive font-medium mt-1.5" role="alert">{addressValidationError}</p>
            )}
            {!validatingAddress && zoneEligibility && (() => {
              const e = zoneEligibility;
              if (e.zone_type === 'core' && e.checkout_allowed) {
                return <p className="text-xs text-primary font-medium mt-1.5">✓ {e.customer_message}</p>;
              }
              if (e.zone_type === 'extended' && e.checkout_allowed) {
                return <p className="text-xs text-primary font-medium mt-1.5">✓ {e.customer_message}</p>;
              }
              if (e.zone_type === 'extended' && !e.checkout_allowed && e.reason_code === 'MINIMUM_ORDER_NOT_MET') {
                return (
                  <p className="text-xs text-cyan-600 font-medium mt-1.5">
                    {e.customer_message}
                  </p>
                );
              }
              if (e.zone_type === 'route_review') {
                return <p className="text-xs text-cyan-600 font-medium mt-1.5">⚠️ {e.customer_message}</p>;
              }
              if (e.zone_type === 'waitlist_only' || !e.checkout_allowed) {
                return <p className="text-xs text-destructive font-medium mt-1.5">{e.customer_message}</p>;
              }
              return null;
            })()}
          </div>
        )}
{/* Delivery Estimate */}
      {deliveryOptions.length <= 1 && <div className="mx-4 mb-5 bg-nuvira-gradient-soft border border-nuvira rounded-xl p-3.5 flex items-center gap-2.5">
        <Truck className="w-5 h-5 text-primary shrink-0" />
        <div>
          <p className="text-sm font-semibold text-primary">
            {selectedDeliveryOption
              ? `Delivered ${selectedDeliveryLabel}`
              : scheduleOptionsLoading ? 'Confirming delivery windows...' : 'Delivery window will be confirmed before payment'}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {selectedDeliveryOption?.delivery_window_label
              ? `${selectedDeliveryOption.delivery_window_label} · Fresh made the day before`
              : 'Included in our next fresh batch'}
          </p>
        </div>
      </div>}
{/* Delivery Date Selection */}
      {deliveryOptions.length > 1 && (
        <DeliveryDatePicker
          options={deliveryOptions}
          selected={selectedDeliveryOption?.delivery_date}
          onSelect={setSelectedDeliveryOption}
        />
      )}
        {/* Bag Return — delivery only, only if customer has a previous order */}
        {fulfillmentType === 'delivery' && lastOrderData.length > 0 && (
          <details className="nv-checkout-bags">
            <summary>Returning bags? <ChevronDown size={15} /></summary>
            <BagReturnSelector
              totalBottles={totalBottles}
              lastOrderBottles={lastOrderBottles || null}
              onChange={setBagReturn}
            />
          </details>
        )}
      </>}
      payment={<>
{/* Zone 3 Route Review — shown instead of normal checkout when address is in zone_3 */}
      {zoneEligibility?.zone_type === 'route_review' && zoneEligibility?.checkout_allowed && !clientSecret && (
        user?.email ? <Zone3RouteReviewPanel
          zoneEligibility={zoneEligibility}
          total={total}
          isSubmitting={isSubmitting}
          onPrepare={handlePlaceOrder}
          onCancel={() => customerBack(navigate, '/cart', true)}
        /> : (
          <div className="mx-4 mb-5 rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-center dark:border-cyan-800 dark:bg-cyan-950/30">
            <p className="text-sm font-semibold text-foreground">Sign in for route review</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">This address needs a manual delivery review and authorization hold, which must be linked to a verified account.</p>
            <Button type="button" onClick={() => redirectToLogin('/checkout')} className="mt-3 h-10 rounded-xl px-5 text-xs font-semibold">Sign In / Create Account</Button>
          </div>
        )
      )}
{/* Payment Step — embedded Stripe PaymentElement after form is submitted */}
      {clientSecret ? (
        <div className="px-4 md:px-6">
          <div className="mb-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{rewardCheckoutSessionId ? 'Confirm your reward order' : 'Payment'}</h3>
            <p className="text-[11px] text-muted-foreground">{rewardCheckoutSessionId
              ? 'Your earned rewards cover this order. No card or payment is required.'
              : 'Secure checkout — card, Link, and wallet payments accepted where available.'}</p>
          </div>
          {confirmedDeliverySchedule?.delivery_date && (
            <div className="mb-4 rounded-xl border border-primary/20 bg-primary/5 p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-primary mb-1">
                {routeCheckout ? 'Requested delivery — pending route approval' : 'Confirmed Delivery'}
              </p>
              <p className="text-sm font-semibold text-foreground">
                {format(new Date(confirmedDeliverySchedule.delivery_date + 'T12:00:00'), 'EEEE, MMMM d')}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {confirmedDeliverySchedule.delivery_window_label || 'Delivery window confirmed'} · Fresh made the day before
              </p>
            </div>
          )}
          {rewardCheckoutSessionId ? <RewardEmbeddedCheckout
            clientSecret={clientSecret} publishableKey={publishableKey} checkoutSessionId={rewardCheckoutSessionId}
            onComplete={() => {
              try { forgetRewardAttempt(); } catch { /* Continue to the receipt-verified owned order. */ }
              localStorage.removeItem('nuvira_pending_checkout_session');
              if (routeCheckout) handoffToReceipt('/zone3-review-submitted', { clearPurchasedCart: true, state: { ...routeCheckout, total: 0 } });
              else handoffToReceipt(`/order-confirmation?order_number=${encodeURIComponent(pendingOrderNumber)}`, { clearPurchasedCart: true });
            }}
          /> : <EmbeddedPayment
            recoverOnReturn
            confirmLabel={routeCheckout ? `Authorize Hold · $${paymentTotal.toFixed(2)}` : undefined}
            clientSecret={clientSecret}
            publishableKey={publishableKey}
            total={paymentTotal}
            customerName={buildCustomerName(firstName, lastName)}
            customerEmail={normalizedCustomerEmail}
            customerPhone={phone.trim()}
            isSubmitting={isSubmitting}
            setIsSubmitting={setIsSubmitting} showWalletDiagnostics={(isAdminUser(user)) && typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('wallet_diagnostics') === '1'}
            onPaymentAttempt={(paymentType) => {
              if (paymentAnalyticsTrackedRef.current) return;
              paymentAnalyticsTrackedRef.current = true;
              void trackGoogleAddPaymentInfo(items, paymentTotal, paymentType, checkoutCode?.code || '');
              void trackMetaAddPaymentInfo(items, paymentTotal);
              void trackSnapAddBilling(items, paymentTotal);
            }}
            onSuccess={(paymentIntentId) => {
              if (checkoutCustomerIdentityRef.current !== `${user?.id || ''}:${user?.email || ''}`) return;
              // Keep the opaque marker until a fresh recovery/receipt read.
              // Stripe can return requires_capture here; that is not final.
              localStorage.removeItem('nuvira_pending_checkout_session');
              if (isGuestCheckout) {
                sessionStorage.setItem('nuvira_guest_order_confirmation', JSON.stringify({
                  order_number: pendingOrderNumber,
                  token: guestOrderToken.current,
                  mixed_bag: shippedItems.length > 0,
                  timestamp: Date.now(),
                }));
                saveGuestLoyaltyActivationContext({
                  order_number: pendingOrderNumber,
                  customer_email: normalizedCustomerEmail,
                  customer_name: buildCustomerName(firstName, lastName),
                  contact_phone: phone.trim(),
                  total: paymentTotal,
                  guest_order_token: guestOrderToken.current,
                });
              }
              if (routeCheckout) handoffToReceipt('/zone3-review-submitted', { clearPurchasedCart: true, state: { ...routeCheckout, total: paymentTotal } });
              else handoffToReceipt(`/order-confirmation?order_number=${pendingOrderNumber}&pi=${paymentIntentId}${isGuestCheckout ? '&guest_checkout=1' : ''}`, { clearPurchasedCart: true });
            }}
            onError={(msg) => {
              toast.error(msg || 'Payment failed. Please try again.');
            }}
          />}
          <button
            disabled={isSubmitting || checkoutStartLocked}
            onClick={handleEditOrderDetails}
            className="w-full text-center text-xs text-muted-foreground underline mt-3"
          >
            ← Edit order details
          </button>
        </div>
      ) : (
        <div className="space-y-4 px-4 md:px-6">
          {/* Health Advisory Checkbox */}
          {!clientSecret && (
            <div className="w-full rounded-2xl border p-5" style={{ background: 'rgba(11, 61, 46, 0.06)', borderColor: 'rgba(218, 165, 32, 0.25)' }}>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={healthAdvisoryAcknowledged}
                  onChange={(e) => setHealthAdvisoryAcknowledged(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-border accent-primary shrink-0"
                />
                <span className="text-xs text-foreground/70 leading-relaxed">
                  {HEALTH_ADVISORY_CONFIG.checkboxLabel}
                </span>
              </label>
            </div>
          )}

          {checkoutStartMessage && (
            <div
              className={`w-full rounded-2xl border p-4 text-xs leading-relaxed ${
                checkoutStartStage === CHECKOUT_START_STAGES.PAYMENT_ATTEMPT_STATE_UNKNOWN ||
                checkoutStartStage === CHECKOUT_START_STAGES.SLOW_PROCESSING
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : 'border-destructive/20 bg-destructive/5 text-foreground'
              }`}
            >
              <p className="font-semibold">
                {checkoutStartStage === CHECKOUT_START_STAGES.PAYMENT_ATTEMPT_STATE_UNKNOWN
                  ? 'Checkout status needs review'
                  : checkoutStartStage === CHECKOUT_START_STAGES.SLOW_PROCESSING
                    ? 'Still checking checkout'
                    : 'Checkout needs attention'}
              </p>
              <p className="mt-1">{checkoutStartMessage}</p>
              {rewardCheckoutRecovery ? (
                <div className="mt-3 flex flex-col gap-2">
                  <button type="button" className="text-left font-semibold underline" disabled={isSubmitting}
                    onClick={() => navigate('/account/orders')}>
                    Check my orders
                  </button>
                  {routeCheckout && <button type="button" className="text-left font-semibold underline"
                    onClick={() => navigate(`/zone3-review-submitted?request=${encodeURIComponent(routeCheckout.requestNumber)}`)}>View delivery request</button>}
                  {rewardRecoveryState === 'complete' && !routeCheckout ? <button type="button" className="text-left font-semibold underline"
                    onClick={() => {
                      try { forgetRewardAttempt(); } catch { /* Keep the owned order as the recovery destination. */ }
                      handoffToReceipt(`/order-confirmation?order_number=${encodeURIComponent(rewardCheckoutRecovery.order_number)}`, { clearPurchasedCart: true });
                    }}>
                    View this reward order
                  </button> : (!routeCheckout || ['pending_authorization', 'pending_review'].includes(routeCheckout.status)) && <button type="button" className="text-left font-semibold underline" disabled={isSubmitting}
                    onClick={async () => {
                      if (checkoutAttemptInFlightRef.current) return;
                      checkoutAttemptInFlightRef.current = true;
                      setIsSubmitting(true);
                      try {
                        await cancelRewardCheckoutRecovery(
                          (_name, payload) => base44.functions.invoke('createPaymentIntent', payload), rewardCheckoutRecovery);
                        forgetRewardAttempt();
                        checkoutIdempotencyKey.current = crypto.randomUUID();
                        setRewardCheckoutRecovery(null);
                        setRewardCheckoutSessionId(null);
                        setRouteCheckout(null);
                        setClientSecret(null);
                        setPendingOrderNumber(null);
                        setConfirmedDeliverySchedule(null);
                        setCheckoutStartLockedSafely(false);
                        setCheckoutStartStage(CHECKOUT_START_STAGES.IDLE);
                        setCheckoutStartMessage('');
                        await refreshCheckoutPoints();
                      } catch {
                        toast.error('Cancellation could not be confirmed. Please check your orders or contact NuVira before trying again.');
                      } finally {
                        checkoutAttemptInFlightRef.current = false;
                        setIsSubmitting(false);
                      }
                    }}>
                    {isSubmitting ? 'Checking cancellation…' : 'Cancel this reward checkout'}
                  </button>}
                  <p>{routeCheckout ? routeCheckout.status === 'captured' ? 'Your route was approved. Check your order for fulfillment updates.'
                    : ['denied', 'expired'].includes(routeCheckout.status) ? 'This route request is closed. Check its details before starting another checkout.'
                      : 'Your benefits remain reserved until route approval or confirmed cancellation.' : rewardRecoveryState === 'complete'
                    ? 'This confirmation must not be repeated. Your order page checks its saved receipt independently.'
                    : 'No new checkout will start until cancellation and points release are confirmed.'}</p>
                </div>
              ) : (checkoutStartStage === CHECKOUT_START_STAGES.PAYMENT_ATTEMPT_STATE_UNKNOWN ||
                checkoutStartStage === CHECKOUT_START_STAGES.SLOW_PROCESSING) && (
                <div className="mt-2 space-y-2">
                  <p className="font-medium">Please contact NuVira before trying again.</p>
                  {user?.email && <button type="button" className="block font-semibold underline"
                    onClick={() => navigate('/account/orders')}>Open order history</button>}
                  <button type="button" className="block font-semibold underline"
                    onClick={() => navigate('/contact')}>Contact NuVira</button>
                </div>
              )}
            </div>
          )}

          {/* Place Order — shown until PaymentIntent is created (not shown for Zone 3 — handled by Zone3RouteReviewPanel) */}
          <div>
            {(() => {
            const zone = zoneEligibility;
            const needsMinimum = zone?.reason_code === 'MINIMUM_ORDER_NOT_MET';
            const isZone3 = zone?.zone_type === 'route_review';
            const isWaitlist = zone?.zone_type === 'waitlist_only';
            // Zone 3 is handled by Zone3RouteReviewPanel above — don't show normal button
            if (isZone3 && zone?.checkout_allowed) return null;
            const isBlocked = fulfillmentType === 'delivery' && (
              !addressValidated || needsMinimum || isWaitlist
            );
            let label = (activeReward || pointsUsed > 0 || creditsDiscount > 0) && total === 0 ? 'Review covered order' : `Review Payment · $${total.toFixed(2)}`;
            if (checkoutStartStage === CHECKOUT_START_STAGES.PAYMENT_ATTEMPT_STATE_UNKNOWN) label = 'Checkout status unknown';
            else if (checkoutStartStage === CHECKOUT_START_STAGES.SLOW_PROCESSING) label = 'Still checking...';
            else if (isSubmitting) label = 'Processing...';
            else if (validatingAddress) label = 'Checking address...';
            else if (fulfillmentType === 'delivery' && !zone && address.street) label = 'Checking delivery area...';
            else if (fulfillmentType === 'delivery' && !address.street) label = 'Enter a delivery address';
            else if (needsMinimum) label = `Add $${zone.amount_needed?.toFixed(2)} more to qualify`;
            else if (isZone3) label = 'Route review required — contact us';
            else if (isWaitlist) label = 'Delivery not available in your area';
            return (
              <CheckoutAction><Button
                onClick={handlePlaceOrder}
                disabled={isSubmitting || checkoutStartLocked || isBlocked || !healthAdvisoryAcknowledged}
                className="w-full h-12 rounded-xl font-semibold text-sm"
              >
                {label}
              </Button></CheckoutAction>
            );
            })()}
          </div>
        </div>
      )}
      </>}
    >
<SEO title="Checkout" description="Complete your NuVira Juice order." noindex={true} />
      <AnimatePresence>
        {showOutOfArea && (
          <OutOfAreaModal
            address={[address.street, address.city, address.state, address.zip].filter(Boolean).join(', ')}
            zip={address.zip}
            onClose={() => setShowOutOfArea(false)}
            cartItems={items}
          />
        )}
      </AnimatePresence>
    </CheckoutExperience>
  );
}
