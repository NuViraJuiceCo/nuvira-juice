import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { base44 } from '@/api/base44Client';
import { submitCustomerInquiry } from '@/lib/customerCommunications';
import { useAuth } from '@/lib/AuthContext';
import { useQuery } from '@tanstack/react-query';
import { useCart } from '@/lib/cartContext';
import { isNativeAppRuntime } from '@/lib/nativeRuntime';
import { BRAND_IMAGES } from '@/lib/brandImages';
import { productPath } from '@/lib/seo-slugs';
import { PUBLIC_PRODUCT_FALLBACKS } from '@/lib/public-products';
import catalog from '@/lib/merch-products.json';
import MerchCollection from '@/components/shop/MerchCollection';

const TOTE_URL = BRAND_IMAGES.toteBag;

function normalizeProductMerch(product) {
  return {
    id: product.id || product.title,
    name: product.title || product.name,
    description: product.short_description || product.description,
    sizes: product.sizes || (product.size ? [product.size] : []),
    price: Number(product.price) || 0,
    image_url: product.image_url || TOTE_URL,
    is_available: product.is_available !== false,
    path: productPath(product),
    product: {
      ...product,
      id: product.id,
      title: product.title || product.name,
      short_description: product.short_description || product.description,
      description: product.description || product.short_description,
      image_url: product.image_url || TOTE_URL,
      price: Number(product.price) || 0,
      category: product.category || 'merch',
    },
  };
}

function normalizeLegacyMerch(item) {
  return {
    id: item.id || item.name,
    name: item.name || item.title,
    description: item.description || item.short_description,
    sizes: item.sizes || (item.size ? [item.size] : []),
    price: Number(item.price) || 0,
    image_url: item.image_url || TOTE_URL,
    is_available: item.is_available !== false,
    path: item.title ? productPath(item) : null,
    product: {
      id: item.id,
      title: item.name || item.title,
      short_description: item.description || item.short_description,
      description: item.description || item.short_description,
      image_url: item.image_url || TOTE_URL,
      price: Number(item.price) || 0,
      size: Array.isArray(item.sizes) ? item.sizes.join(', ') : item.size,
      category: 'merch',
    },
  };
}

export default function Merch({ search }) {
  const { user } = useAuth();
  const { addItem } = useCart();
  const [email, setEmail] = useState(user?.email || '');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { data: legacyMerchItems = [], isLoading: isLoadingLegacyMerch } = useQuery({
    queryKey: ['merch'],
    queryFn: () => base44.entities.Merch.filter({}, 'sort_order', 50),
  });

  const { data: merchProducts = [], isLoading: isLoadingMerchProducts } = useQuery({
    queryKey: ['merch-products'],
    queryFn: () => base44.entities.Product.filter({ category: 'merch', is_available: true }, 'sort_order', 50),
  });

  const merchItems = useMemo(() => {
    const normalized = [
      ...merchProducts.map(normalizeProductMerch),
      ...legacyMerchItems
        .filter(item => !merchProducts.some(product => product.id === item.id))
        .map(normalizeLegacyMerch),
    ].filter(item => item.name);

    const source = normalized.length > 0
      ? normalized
      : PUBLIC_PRODUCT_FALLBACKS.filter(product => product.category === 'merch').map(normalizeProductMerch);

    return Array.from(new Map(source.map(item => [item.id || item.name, item])).values());
  }, [legacyMerchItems, merchProducts]);

  const isLoadingMerch = isLoadingLegacyMerch || isLoadingMerchProducts;

  const handleNotify = async () => {
    if (!email) return;
    setLoading(true);
    try {
      await submitCustomerInquiry('merch_waitlist', {
        customer_email: email,
        subject: 'Merch drop waitlist',
        source: 'merch_page',
      });
      setSubmitted(true);
      toast.success("You're on the list! We'll notify you when merch drops.");
    } catch {
      toast.error('We could not save your request. Please email support@nuvirajuice.com.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMerch = (item, triggerElement) => {
    if (!item?.is_available) return;
    addItem(item.product, 1, {}, { preview: !isNativeAppRuntime(), triggerElement });
    if (isNativeAppRuntime()) toast.success(`${item.name} added to cart`);
  };

  return (
    <>
        <MerchCollection items={merchItems} onAdd={handleAddMerch} search={search} />
        {!isLoadingMerch && merchItems.length === 0 && !catalog.length && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="nuvira-premium-card mt-6 rounded-2xl p-5 md:p-6"
          >
            <div className="flex items-center gap-2 mb-3">
              <Bell className="w-4 h-4 text-primary" />
              <p className="font-semibold text-sm">Get notified at launch</p>
            </div>
            {submitted ? (
              <div className="rounded-xl border border-nuvira bg-nuvira-gradient-soft py-3 px-4 text-center">
                <p className="text-primary text-sm font-semibold">You're on the list</p>
                <p className="text-xs text-muted-foreground mt-0.5">We'll hit you first when merch drops.</p>
              </div>
            ) : (
              <div className="flex gap-2">
                <Input
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="rounded-xl h-11 flex-1"
                  type="email"
                />
                <Button
                  onClick={handleNotify}
                  disabled={loading || !email}
                  className="h-11 shrink-0 rounded-xl px-4"
                >
                  {loading ? '...' : 'Notify Me'}
                </Button>
              </div>
            )}
          </motion.div>
        )}

    </>
  );
}
