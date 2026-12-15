import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import {useAuth} from '@/lib/AuthContext';
import {goodsRequestItems,isPrintifyLine} from '@/lib/bagFulfillment';
import { base44 } from '@/api/base44Client';
import { trackGoogleAddToCart, trackGoogleBeginCheckout, trackGoogleRemoveFromCart } from '@/lib/googleAnalytics';
import { trackMetaAddToCart, trackMetaInitiateCheckout } from '@/lib/metaPixel';
import { trackSnapAddToCart, trackSnapStartCheckout } from '@/lib/snapPixel';
import { earnedRewardCartItem, earnedRewardCartItems, isEarnedRewardItem, replaceEarnedRewardItem, replaceEarnedRewardItems } from '@/lib/rewardSelection';

import { availableLine } from './saleMerch';

const CartContext = createContext();
const JOURNEY_SESSION_KEY = 'nuvira_customer_journey_session';

function journeySessionId() {
  try {
    const existing = window.localStorage?.getItem(JOURNEY_SESSION_KEY);
    if (existing) return existing;
    const created = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `nv-journey-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage?.setItem(JOURNEY_SESSION_KEY, created);
    return created;
  } catch {
    return `nv-journey-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

function journeySource() {
  const platform = window?.Capacitor?.getPlatform?.();
  return platform === 'ios' || platform === 'android' ? platform : 'web';
}

function journeyEventId(eventName) {
  const unique = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `customer:${eventName}:${unique}`;
}

function recordJourneyActivity(eventName, items) {
  const safeItems = Array.isArray(items) ? items.map(item => ({
    product_id: item.product_id,
    title: item.title,
    quantity: item.quantity,
    price: item.price,
  })) : [];
  base44.functions.invoke('customerJourneyAutomation', {
    action: 'record_activity',
    event_name: eventName,
    event_id: journeyEventId(eventName),
    session_id: journeySessionId(),
    source: journeySource(),
    path: `${window.location.pathname}${window.location.search}`,
    items: safeItems,
  }).catch(() => {
    // Journey analytics must never interrupt shopping or checkout.
  });
}

function readStoredCart() {
  try {
    const saved = window.localStorage?.getItem('nuvira_cart');
    const stored = saved ? JSON.parse(saved) : [];
    return Array.isArray(stored) ? stored.filter(item => item && availableLine(item.product_id)) : [];
  } catch {
    return [];
  }
}

function storeCart(items) {
  try {
    window.localStorage?.setItem('nuvira_cart', JSON.stringify(items));
  } catch {
    // Cart persistence should never prevent the app shell from rendering.
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart);
  const {user}=useAuth();
  const [accountPrices,setAccountPrices]=useState(null);
  const pricingKey=JSON.stringify([user?.id,user?.email,goodsRequestItems(items)]);
  useEffect(()=>{
    if (!user?.id || !items.some(isPrintifyLine)) return;
    let active=true;
    base44.functions.invoke('merchCheckout',{mode:'subtotal',items:goodsRequestItems(items)}).then(({data})=>{
      if (active && data?.quote?.items) setAccountPrices({key:pricingKey,byId:new Map(data.quote.items.map(line=>[line.product_id,line.unitCents/100]))});
    }).catch(()=>{});
    return ()=>{active=false;};
  },[pricingKey]);
  const displayed=accountPrices?.key===pricingKey ? items.map(item=>accountPrices.byId.has(item.product_id) ?
    {...item, price:accountPrices.byId.get(item.product_id)} : item) : items;
  const [cartPreview, setCartPreview] = useState(null);
  const previewTriggerRef = useRef(null);
  const cartTrackingTimerRef = useRef(null);
  const hasObservedInitialCartRef = useRef(false);

  const openCartPreview = useCallback((addedTitle = '', triggerElement = document.activeElement) => {
    previewTriggerRef.current = { element: triggerElement, path: window.location.pathname };
    setCartPreview({ open: true, addedTitle });
  }, []);
  const closeCartPreview = useCallback(() => {
    setCartPreview(current => current?.open ? { ...current, open: false } : current);
  }, []);
  const restoreCartPreviewFocus = useCallback(() => {
    const trigger = previewTriggerRef.current;
    if (trigger?.path === window.location.pathname && trigger.element?.isConnected) trigger.element.focus?.();
  }, []);

  useEffect(() => {
    storeCart(items);
    const isInitialObservation = !hasObservedInitialCartRef.current;
    hasObservedInitialCartRef.current = true;
    if (isInitialObservation && items.length === 0) return undefined;

    if (cartTrackingTimerRef.current) window.clearTimeout(cartTrackingTimerRef.current);
    cartTrackingTimerRef.current = window.setTimeout(() => {
      recordJourneyActivity(items.length > 0 ? 'cart_updated' : 'cart_cleared', items);
    }, 750);
    return () => {
      if (cartTrackingTimerRef.current) window.clearTimeout(cartTrackingTimerRef.current);
    };
  }, [items]);

  const addItem = (product, quantity = 1, extra = {}, { preview = false, triggerElement } = {}) => {
    // Earned items must use the validated reward selection path, never addItem.
    if (!availableLine(product.id)) return;
    if (isEarnedRewardItem({ ...extra, product_id: product.id })) return;
    if (extra.isBirthdayReward === true) {
      if (product.id !== '__birthday_reward__' || !extra.birthday_product_id || product.price !== 0) return;
      quantity = 1;
    }
    void trackGoogleAddToCart({ ...product, ...extra }, quantity);
    void trackMetaAddToCart({ ...product, ...extra }, quantity);
    void trackSnapAddToCart({ ...product, ...extra }, quantity);
    setItems(prev => {
      const nextLineKey = extra.cart_line_key || product.id;
      const existing = prev.find(i => (i.cart_line_key || i.product_id) === nextLineKey);
      if (existing) {
        return prev.map(i =>
          (i.cart_line_key || i.product_id) === nextLineKey
            ? (extra.isBirthdayReward === true ? { ...i, title: product.title, image_url: product.image_url,
              category: product.category, size: product.size, price: 0, quantity: 1, ...extra }
              : { ...i, quantity: isPrintifyLine(i) ? Math.min(99,i.quantity+quantity) : i.quantity + quantity })
            : i
        );
      }
      return [...prev, {
        product_id: product.id,
        title: product.title,
        price: product.price,
        quantity,
        image_url: product.image_url,
        size: product.size,
        category: product.category,
        shopify_product_id: product.shopify_product_id || null,
        shopify_variant_id: product.shopify_variant_id || null,
        meta_catalog_content_id: product.meta_catalog_content_id || null,
        is_program: product.is_program || false,
        ...extra,
      }];
    });
    if (preview) openCartPreview(product.title, triggerElement);
  };

  const removeItem = (lineKey) => {
    const existing = items.find(i => (i.cart_line_key || i.product_id) === lineKey);
    if (existing) void trackGoogleRemoveFromCart(existing, existing.quantity);
    setItems(prev => prev.filter(i => (i.cart_line_key || i.product_id) !== lineKey));
  };

  const updateQuantity = (lineKey, quantity) => {
    if (quantity <= 0) {
      removeItem(lineKey);
      return;
    }
    const existing = items.find(i => (i.cart_line_key || i.product_id) === lineKey);
    if (isPrintifyLine(existing) && quantity>99) return;
    if (isEarnedRewardItem(existing)) return; // Awarded quantity is fixed; removal remains available.
    if (existing?.isBirthdayReward) return;
    if (existing && quantity < existing.quantity) {
      void trackGoogleRemoveFromCart(existing, existing.quantity - quantity);
    }
    setItems(prev =>
      prev.map(i => (i.cart_line_key || i.product_id) === lineKey ? { ...i, quantity } : i)
    );
  };

  const updateBundleComposition = (lineKey, composition) => {
    setItems(prev => prev.map(i => (i.cart_line_key || i.product_id) === lineKey ? { ...i, bundle_composition: composition } : i));
  };

  const clearCart = () => setItems([]);
  const setEarnedRewardItem = useCallback((reward, product) => {
    const item = earnedRewardCartItem(reward, product);
    setItems(prev => replaceEarnedRewardItem(prev, item));
  }, []);
  const setEarnedRewardSelection = useCallback((reward, choices) => {
    const selection = earnedRewardCartItems(reward, choices);
    setItems(prev => replaceEarnedRewardItems(prev, selection));
  }, []);
  const clearEarnedRewardItems = useCallback(() => setItems(prev => (
    prev.some(isEarnedRewardItem) ? replaceEarnedRewardItem(prev) : prev
  )), []);
  const trackCheckoutStarted = () => {
    if (items.length > 0) recordJourneyActivity('checkout_started', items);
    if (items.length > 0) void trackGoogleBeginCheckout(items, subtotal);
    if (items.length > 0) void trackMetaInitiateCheckout(items, subtotal);
    if (items.length > 0) void trackSnapStartCheckout(items, subtotal);
  };

  const subtotal = displayed.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items:displayed, addItem, removeItem, updateQuantity, updateBundleComposition, clearCart,
      cartPreview, openCartPreview, closeCartPreview, restoreCartPreviewFocus,
      setEarnedRewardItem, setEarnedRewardSelection, clearEarnedRewardItems, trackCheckoutStarted, subtotal, itemCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
