import {isPrintifyLine} from '@/lib/bagFulfillment';
import React, { useState, useEffect } from 'react';
import SEO from '@/components/SEO';
import CartSummarySurface from '@/components/cart/CartSummarySurface';
import { Link, useNavigate } from 'react-router-dom';
import { PROGRAMS } from '@/components/home/ProgramCards';

import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Truck, Zap, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/lib/cartContext';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { redirectToLogin } from '@/lib/nativeAuthRedirect';
import CartDeliveryCheckPrompt from '@/components/delivery/CartDeliveryCheckPrompt';
import { getProductionInfo, getEligibleDeliveryOptions } from '@/lib/deliveryUtils';
import { motion, AnimatePresence } from 'framer-motion';
import BundleComposer from '@/components/cart/BundleComposer';
import OrderMinimumBuilder from '@/components/cart/OrderMinimumBuilder';
import { useAuth } from '@/lib/AuthContext';
import { useBirthdayReward } from '@/lib/birthdayReward';
import { useBirthdayCheckoutEligibility } from '@/lib/useBirthdayCheckoutEligibility';
import { birthdayEligibilityMessage, birthdayProductEligible } from '@/lib/birthdayCheckoutEligibility';
import FreeProductPicker from '@/components/FreeProductPicker';
import { validateActiveReward, getStoredActiveReward } from '@/lib/rewardManager';
import { ANALYTICS_CONSENT_EVENT, trackGoogleViewCart } from '@/lib/googleAnalytics';
import { orderMinimumStatus } from '@/lib/orderMinimums';
import { orderMinimumGuidance } from '@/lib/orderMinimumGuidance';
import { isEarnedRewardItem } from '@/lib/rewardSelection';
import ProductPhoto from '@/components/shop/ProductPhoto';
import FirstOrderOffer from '@/components/shop/FirstOrderOffer';
import { productThumbnailImage } from '@/lib/approved-product-media';

export default function Cart() {
  return <><SEO title="Your Cart" noindex /><CartContent /></>;
}

function CartContent() {
  const { items, updateQuantity, removeItem, updateBundleComposition, subtotal, itemCount, addItem, clearEarnedRewardItems } = useCart();
  const navigate = useNavigate();
  const { user, isLoadingAuth } = useAuth();
  const analyticsCartSignatureRef = React.useRef('');

  useEffect(() => {
    if (items.length === 0) return;
    const signature = items
      .map((item) => `${item.cart_line_key || item.product_id}:${item.quantity}`)
      .sort()
      .join('|');
    const trackCart = async () => {
      if (analyticsCartSignatureRef.current === signature) return;
      if (await trackGoogleViewCart(items, subtotal)) analyticsCartSignatureRef.current = signature;
    };
    const onConsent = (event) => {
      if (event.detail === 'granted') void trackCart();
    };
    void trackCart();
    window.addEventListener(ANALYTICS_CONSENT_EVENT, onConsent);
    return () => window.removeEventListener(ANALYTICS_CONSENT_EVENT, onConsent);
  }, [items, subtotal]);

  const { data: activeSubscription } = useQuery({
    queryKey: ['active-subscription-cart', user?.email],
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
  const subFreeDelivery = subDiscountPct > 0;
  // Delivery fee shown on cart is an estimate — exact fee is zone-validated at checkout.
  // Show "from $3.99" for non-subscribers (Zone 1A is the lowest possible fee).
  const effectiveDeliveryFee = subFreeDelivery ? 0 : null; // null = show estimated range

  const birthdayEligibility = useBirthdayCheckoutEligibility(user);
  const birthdayActive = birthdayEligibility.eligible;

  const [showBirthdayPicker, setShowBirthdayPicker] = useState(false);
  const birthdayPickerTriggerRef = React.useRef(null);
  const [activeReward, setActiveReward] = useState(null);
  const [isValidatingReward, setIsValidatingReward] = useState(false);
  const rewardMutationRef = React.useRef(0);
  const { rewardInCart, removeBirthdayReward } = useBirthdayReward(items, addItem, removeItem);

  // On mount and user change, validate active reward against backend
  useEffect(() => {
    if (isLoadingAuth) return;
    let cancelled = false;
    const validateReward = async () => {
      if (!user?.email) {
        setActiveReward(null);
        setIsValidatingReward(false);
        clearEarnedRewardItems();
        return;
      }
      setIsValidatingReward(true);
      const stored = getStoredActiveReward(user.email);
      if (stored) {
        const mutationVersion = rewardMutationRef.current;
        const validated = await validateActiveReward(stored, user.email);
        if (cancelled || mutationVersion !== rewardMutationRef.current) return;
        if (validated) {
          localStorage.setItem(`activeReward_${user.email}`, JSON.stringify(validated));
          setActiveReward(validated);
        } else {
          // Reward is invalid, clear it
          localStorage.removeItem(`activeReward_${user.email}`);
          setActiveReward(null);
          clearEarnedRewardItems();
        }
      } else {
        setActiveReward(null);
        clearEarnedRewardItems();
      }
      setIsValidatingReward(false);
    };
    validateReward();
    return () => { cancelled = true; };
  }, [user?.email, isLoadingAuth, clearEarnedRewardItems]);

  const handleRemoveCartItem = (item) => {
    if (isEarnedRewardItem(item)) {
      // Removing an earned product also removes its selected points cost.
      // A late validation response must not resurrect the removed reward.
      rewardMutationRef.current += 1;
      if (user?.email) localStorage.removeItem(`activeReward_${user.email}`);
      setActiveReward(null);
      setIsValidatingReward(false);
      clearEarnedRewardItems();
      return;
    }
    removeItem(item.cart_line_key || item.product_id);
  };

  const handleBirthdayProductSelect = (product) => {
    if (!birthdayActive || activeReward) return false;
    if (!birthdayProductEligible(product)) return false;
    addItem({ ...product, id: '__birthday_reward__', price: 0, title: `🎂 ${product.title} (Free)` }, 1,
      { isBirthdayReward: true, birthday_product_id: product.id });
    setShowBirthdayPicker(false);
  };

  const { data: schedules = [] } = useQuery({
    queryKey: ['delivery-schedule'],
    queryFn: () => base44.entities.DeliverySchedule.filter({ is_active: true }),
  });

  const { data: juices = [] } = useQuery({
    queryKey: ['juices-for-bundle'],
    queryFn: () => base44.entities.Product.filter({ category: 'juice', is_available: true }, 'sort_order', 20),
    enabled: items.some(i => i.category === 'bundle'),
  });

  const juiceColors = {
    'AURA': 'bg-orange-100 text-orange-700',
    'OASIS': 'bg-blue-100 text-blue-700',
    'RE-NU': 'bg-green-100 text-green-700',
  };

  const scheduleRules = schedules[0]?.rules || [];
  const productionInfo = getProductionInfo(scheduleRules);
  // Use getEligibleDeliveryOptions for correct post-2PM cutoff behavior (matches Checkout picker)
  const deliveryOptions = getEligibleDeliveryOptions(new Date(), false);
  const earliestOption = deliveryOptions[0] || null;
  const deliveryText = earliestOption
    ? `Delivered ${earliestOption.delivery_day_name}, ${new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Chicago' }).format(new Date(earliestOption.delivery_date + 'T12:00:00'))}`
    : 'Next available batch';
  const hasLocalItems = items.some(item => !isPrintifyLine(item));
  const hasShippedItems = items.some(isPrintifyLine);
  const hasBeverages = items.some(item => ['juice', 'shot', 'bundle'].includes(item.category));
  const minimumStatus = orderMinimumStatus(items);
  const meetsMinimum = minimumStatus.meetsMinimum;
  const minimumGuidance = orderMinimumGuidance(items);

  if (items.length === 0) {
    return (
      <div className="nv-cart-empty min-h-screen flex flex-col items-center justify-center px-5 pt-safe pb-safe">
        <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
          <ShoppingBag className="w-7 h-7 text-muted-foreground" />
        </div>
        <h2 className="font-heading text-lg font-semibold">Your cart is empty</h2>
        <p className="text-sm text-muted-foreground mt-1 mb-4">Explore juices, apparel, and accessories.</p>
        <Button asChild className="h-11 min-h-11 rounded-full px-6 nuvira-gradient-button">
          <Link to="/shop">Browse the shop</Link>
        </Button>
      </div>
    );
  }

  return (
    <div
      className="nv-cart-page mx-auto w-full max-w-3xl pb-[calc(22rem+env(safe-area-inset-bottom))] md:pb-[calc(14rem+env(safe-area-inset-bottom))]"
      style={{ paddingTop: 'max(1.5rem, env(safe-area-inset-top))' }}
    >
      {/* Header */}
      <div className="nv-cart-header px-5 pb-4 border-b border-border/30">
        <h1 className="font-heading text-2xl font-bold mb-1">Your Cart</h1>
        <p className="text-xs text-muted-foreground">{itemCount} {itemCount === 1 ? 'item' : 'items'}</p>
      </div>

      {/* Content Scrollable Area */}
      <div className="nv-cart-content space-y-3 px-5 pt-4">
        {/* Subscriber Perks Banner */}
        {hasBeverages && activeSubscription?.plan && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border border-primary/30 rounded-2xl p-3.5 shadow-sm" style={{ background: `linear-gradient(135deg, rgba(11,61,46,0.12) 0%, rgba(14,90,67,0.08) 100%)` }}>
            <div className="flex items-center gap-3">
              <span className="text-base">⭐</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-primary">{activeSubscription.plan.name} — Subscriber Perks</p>
                <div className="flex flex-wrap gap-x-3">
                  {subFreeDelivery && <p className="text-[10px] text-primary/80">✓ Free delivery</p>}
                  {subDiscountPct > 0 && <p className="text-[10px] text-primary/80">✓ {subDiscountPct}% off at checkout</p>}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Active Tier Reward Banner */}
        {hasBeverages && activeReward && !isValidatingReward && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="border border-primary/30 rounded-2xl p-3.5 shadow-sm" style={{ background: `linear-gradient(135deg, rgba(11,61,46,0.12) 0%, rgba(14,90,67,0.08) 100%)` }}>
            <div className="flex items-center gap-3">
              <span className="text-lg">{activeReward.icon || '🎁'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold">{activeReward.title} — Active!</p>
                <p className="text-[10px] text-muted-foreground line-clamp-1">{activeReward.description}</p>
              </div>
              <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full shrink-0">Applied</span>
            </div>
          </motion.div>
        )}

        {/* Birthday Reward Banner */}
        {hasBeverages && (birthdayActive || rewardInCart || birthdayEligibility.status === 'checkout_in_progress') && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-pink-500/10 border border-pink-500/30 rounded-2xl p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Gift className="w-4 h-4 text-pink-500 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold">🎂 Birthday Reward</p>
                  <p className="text-[10px] text-muted-foreground">{activeReward
                    ? 'Remove your selected tier reward to choose your birthday juice instead.'
                    : birthdayEligibilityMessage(birthdayEligibility)}</p>
                </div>
              </div>
              {rewardInCart ? (
                <button onClick={removeBirthdayReward} className="text-[10px] font-semibold text-pink-500 shrink-0">Remove</button>
              ) : (
                <button ref={birthdayPickerTriggerRef} disabled={!birthdayActive || Boolean(activeReward)} onClick={() => setShowBirthdayPicker(true)} className="text-[10px] font-semibold bg-pink-500 text-white px-2.5 py-1 rounded-lg shrink-0 disabled:opacity-50">Choose</button>
              )}
            </div>
          </motion.div>
        )}

        {hasBeverages && <OrderMinimumBuilder />}

        {hasBeverages && <FirstOrderOffer />}

        {/* Delivery area check prompt — only shown if ZIP not yet checked */}
        {hasLocalItems && <CartDeliveryCheckPrompt />}

        {/* Production Alert */}
        {hasBeverages && productionInfo && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-3.5 flex items-center gap-3">
            <Zap className="w-4 h-4 text-cyan-500 shrink-0 fill-cyan-400" />
            <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">{productionInfo.label}</p>
          </motion.div>
        )}

        {/* Delivery Estimate */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-primary/8 rounded-2xl p-3.5 flex items-center gap-3 border border-primary/20">
          <Truck className="w-4 h-4 text-primary shrink-0" />
          <p className="text-xs font-semibold text-primary">{hasLocalItems ? deliveryText : 'These items ship to your address.'}</p>
        </motion.div>

        {/* Cart Items Section */}
        <div className="pt-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50 mb-3 px-0.5">Items</p>
          <div className="space-y-3">
            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={item.cart_line_key || item.product_id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="nv-cart-item bg-card rounded-2xl p-3.5"
                  style={{
                    border: '1px solid hsl(var(--border) / 0.6)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)',
                  }}
                >
                  <div className="flex gap-3">
                    <div className="nv-cart-item-photo w-16 h-16 bg-secondary/50 rounded-xl overflow-hidden shrink-0">
                      {productThumbnailImage(item) ? (
                        <ProductPhoto product={item} thumbnail alt={item.title} className="w-full h-full" fillThumbnail />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          {item.category === 'merch' || item.category === 'apparel' ? <ShoppingBag className="w-6 h-6" /> : <span className="text-2xl">🍊</span>}
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{item.title}</p>
                      {hasShippedItems && hasLocalItems && <p className="text-xs text-muted-foreground">{isPrintifyLine(item) ? 'Shipped merchandise' : 'Local NuVira delivery'}</p>}
                      {item.size && <p className="text-[10px] text-foreground/55">{item.size}</p>}
                      <p className="text-sm font-bold mt-1 text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between gap-2">
                      <button type="button" onClick={() => handleRemoveCartItem(item)} aria-label={`Remove ${item.title} from cart`} className="p-1 hover:opacity-60 transition-opacity">
                        <Trash2 className="w-3.5 h-3.5 text-muted-foreground" />
                      </button>
                      {item.isBirthdayReward ? (
                        <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-1.5 rounded-lg">1 birthday juice</span>
                      ) : isEarnedRewardItem(item) ? (
                        <span className="text-[10px] font-semibold text-primary bg-primary/10 px-2 py-1.5 rounded-lg">{item.quantity} earned {item.quantity === 1 ? 'item' : 'items'}{item.reward_type === 'bundle_upgrade' ? ' · half price' : ''}</span>
                      ) : <div className="nv-cart-quantity flex items-center gap-1.5 bg-secondary rounded-lg px-2 py-1.5">
                        <button type="button" onClick={() => updateQuantity(item.cart_line_key || item.product_id, item.quantity - 1)} aria-label={`Decrease ${item.title} quantity`} className="hover:opacity-60">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                        <button type="button" disabled={isPrintifyLine(item) && item.quantity >= 99} onClick={() => updateQuantity(item.cart_line_key || item.product_id, item.quantity + 1)} aria-label={`Increase ${item.title} quantity`} className="hover:opacity-60">
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>}
                    </div>
                  </div>

                  {/* Bundle Details */}
                  {item.category === 'bundle' && (item.is_program || item.title?.includes('Trio')) && item.bundle_composition?.length > 0 && (() => {
                    const prog = PROGRAMS.find(p => item.title?.toLowerCase().includes(p.key));
                    return (
                      <div className="mt-3 pt-3 border-t border-border/40 space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Includes</p>
                        {item.bundle_composition.map(comp => {
                          const juice = juices.find(j => j.id === comp.product_id || j.title?.toLowerCase().includes(comp.product_name?.toLowerCase()));
                          return (
                            <div
                              key={comp.product_id}
                              className="rounded-xl p-2.5 flex items-center gap-2"
                              style={prog ? {
                                background: prog.gradientBg,
                                border: `1px solid ${prog.borderColor}`,
                              } : {
                                background: 'hsl(var(--secondary) / 0.4)',
                                border: '1px solid hsl(var(--border) / 0.4)',
                              }}
                            >
                              <div className="w-9 h-9 rounded-lg overflow-hidden flex-shrink-0 bg-muted shadow-sm">
                                {productThumbnailImage(juice) ? (
                                  <ProductPhoto product={juice} thumbnail alt={comp.product_name} className="w-full h-full" fillThumbnail />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-sm">🍊</div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-semibold" style={{ color: prog ? prog.accentColor : 'hsl(var(--foreground))' }}>{comp.product_name}</p>
                                <p className="text-[10px] text-muted-foreground">{comp.quantity} bottle{comp.quantity !== 1 ? 's' : ''}</p>
                              </div>
                              <span
                                className="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0"
                                style={prog ? { background: prog.chipBg, color: prog.accentColor } : { color: 'hsl(var(--muted-foreground))' }}
                              >×{comp.quantity}</span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}

                  {/* Bundle Composer */}
                  {item.category === 'bundle' && !item.is_program && !item.title?.includes('Trio') && item.bundle_composition?.length === 0 && item.bottles_per_unit && (
                    <BundleComposer
                      bundleSize={item.bottles_per_unit * item.quantity}
                      composition={item.bundle_composition || []}
                      juices={juices}
                      onChange={(comp) => updateBundleComposition(item.cart_line_key || item.product_id, comp)}
                    />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* AOV Upsell */}
        {hasBeverages && subtotal > 0 && subtotal < 144 && (
          <div className="nv-cart-recommendations">
            <p className="text-xs font-semibold uppercase tracking-widest text-foreground/50 mb-3 px-0.5">Complete Your Routine</p>
            <div className="nv-cart-recommendation-grid space-y-3">
              {PROGRAMS.slice(0, 2).map((program, idx) => (
                <Link key={program.key} to={`/program/${program.key}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="relative overflow-hidden rounded-2xl active:scale-[0.98] transition-transform"
                    style={{
                      border: `1.5px solid ${program.borderColor}`,
                      boxShadow: `0 6px 20px ${program.shadowColor}, 0 1px 4px rgba(0,0,0,0.06)`,
                    }}
                  >
                    {/* Photo strip */}
                    {program.image && (
                      <div className="relative h-28 overflow-hidden">
                        <img
                          src={program.image}
                          alt={program.name}
                          className={`w-full h-full object-cover ${program.imagePosition || 'object-center'}`}
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/70" />
                        {/* Name overlay */}
                        <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between">
                          <div>
                            <p className="font-heading text-base font-bold text-white drop-shadow leading-tight">
                              {program.name} <span className="text-sm">{program.emoji}</span>
                            </p>
                            <p className="text-white/80 text-[10px] font-semibold">{program.tagline}</p>
                          </div>
                          <div
                            className="text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0"
                            style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.3)' }}
                          >
                            From ${program.durationOptions[0].price}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Bottom info strip */}
                    <div className="flex items-center justify-between px-3.5 py-2.5" style={{ background: program.gradientBg }}>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ background: program.dotColor }} />
                        <p className="text-[11px] font-semibold" style={{ color: 'rgba(0,0,0,0.70)' }}>2 or 3 days · 8 or 12 bottles</p>
                      </div>
                      <p className="text-[11px] font-bold" style={{ color: program.accentColor }}>View Program →</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <CartSummarySurface>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-foreground/60">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-foreground/60">
              <span>{hasLocalItems ? 'Local delivery' : 'Shipping'}</span>
              <span>{!hasLocalItems ? 'Calculated at checkout' : effectiveDeliveryFee === 0 ? <span className="text-primary font-semibold">Free</span> : <span>from $3.99</span>}</span>
            </div>
            {hasLocalItems && hasShippedItems && <div className="flex justify-between text-xs text-foreground/60"><span>Merchandise shipping</span><span>Calculated at checkout</span></div>}
            {meetsMinimum && <div className="flex justify-between text-sm font-bold text-foreground pt-1 border-t border-border/30">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}+</span>
            </div>}
          </div>
          {/* Health Advisory Note */}
          {hasBeverages && meetsMinimum && <div className="text-[10px] text-foreground/60 leading-relaxed py-2 border-t border-border/20 pt-2">
            If pregnant, nursing, immunocompromised, elderly, purchasing for a child, or managing a medical condition, consult your healthcare provider.
          </div>}
          <Button
            onClick={() => {
              if (!meetsMinimum) return;
              navigate('/checkout');
            }}
            disabled={!meetsMinimum}
            className="w-full h-11 rounded-xl font-semibold text-sm nuvira-gradient-button disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {meetsMinimum ? 'Checkout' : minimumGuidance.canBuild ? 'Complete your mix above' : 'Review cart items'}
            {meetsMinimum && <ArrowRight className="w-4 h-4 ml-2" />}
          </Button>
          {!user && meetsMinimum && (
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-foreground/60">
              <span>Guest checkout available.</span>
              <button
                type="button"
                onClick={() => redirectToLogin('/checkout')}
                className="font-semibold text-primary underline underline-offset-2"
              >
                Sign in for rewards
              </button>
            </div>
          )}
      </CartSummarySurface>

      <FreeProductPicker
        triggerRef={birthdayPickerTriggerRef}
        open={showBirthdayPicker}
        onClose={() => setShowBirthdayPicker(false)}
        onSelect={handleBirthdayProductSelect}
        title="Choose Your Free Birthday Juice"
        category="juice"
        isEligible={birthdayProductEligible}
      />
    </div>
  );
}
