import ProductSort from '@/components/shop/ProductSort';
import React, { useState, useMemo, useEffect, useRef } from 'react';
import SEO from '@/components/SEO';
import PullToRefresh from '@/components/PullToRefresh';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
import { GoodsCard, featuredGoods, matchesGoods, department, prices } from '@/components/shop/MerchCollection';
import ProductCard from '@/components/shop/ProductCard';
import ProgramCards from '@/components/home/ProgramCards';
import BrowserProgramDiscovery from '@/components/program/BrowserProgramDiscovery';
import { programCollectionSummary } from '@/lib/program-catalog';
import { absoluteUrl, productPath } from '@/lib/seo-slugs';
import { PUBLIC_PRODUCT_FALLBACKS } from '@/lib/public-products';
import { isNativeAppRuntime } from '@/lib/nativeRuntime';
import {
  ANALYTICS_CONSENT_EVENT,
  trackGoogleSearch,
  trackGoogleViewItemList,
} from '@/lib/googleAnalytics';
import {
  MARKETING_CONSENT_EVENT,
  trackMetaSearch,
} from '@/lib/metaPixel';
import { trackSnapSearch } from '@/lib/snapPixel';
import { productImageUrl } from '@/lib/product-seo';
import { publicCatalogQueryOptions, PUBLIC_WEBSITE_PRODUCT_LIMIT } from '@/lib/publicCatalogQueries';

const ALL_CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'juice', label: 'Juices' },
  { key: 'shot', label: 'Wellness Shots' },
  { key: 'apparel', label: 'Apparel' },
  ...(featuredGoods.some(item => department(item.name) === 'Headwear') ? [{ key: 'headwear', label: 'Headwear' }] : []),
  { key: 'accessories', label: 'Accessories' },
  { key: 'bundle', label: 'Bundles' },
  { key: 'wellness_pack', label: 'Wellness' },
  { key: 'seasonal', label: 'Seasonal' },
];

export default function Shop({ seoActive = true }) {
  const searchInput = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const legacyDepartment = searchParams.get('goods')?.toLowerCase();
  const requestedCategory = legacyDepartment || searchParams.get('category') || 'all';
  const sortValue = searchParams.get('sort');
  const sort = ['ascending', 'descending'].includes(sortValue) ? sortValue : 'featured';
  function setSort(value) {
    const next = new URLSearchParams(window.location.search);
    if (value === 'featured') next.delete('sort');
    else next.set('sort', value);
    setSearchParams(next, { preventScrollReset: true });
  }
  const category = ALL_CATEGORIES.some(item => item.key === requestedCategory) ? requestedCategory : 'all';
  const urlSearch = searchParams.get('q') || '';
  const [search, setSearchText] = useState(urlSearch);
  useEffect(() => {
    // A router render can trail the next keystroke. Restore only the current URL.
    if (urlSearch === (new URLSearchParams(window.location.search).get('q') || '')) {
      setSearchText(urlSearch);
    }
  }, [urlSearch]);
  function setSearch(value) {
    setSearchText(value);
    const next = new URLSearchParams(window.location.search);
    if (value) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }
  function setCategory(value) {
    const next = new URLSearchParams(window.location.search);
    for (const key of ['category', 'filter', 'goods']) next.delete(key);
    if (value !== 'all') next.set('category', value);
    setSearchParams(next, { preventScrollReset: true });
  }
  const [measurementRevision, setMeasurementRevision] = useState(0);
  const trackedGoogleListsRef = useRef(new Set());
  const trackedGoogleSearchesRef = useRef(new Set());
  const trackedMetaSearchesRef = useRef(new Set());
  const trackedSnapSearchesRef = useRef(new Set());
  const isNative = isNativeAppRuntime();
  const showWebsiteSeoLinks = seoActive && !isNativeAppRuntime() && category === 'all' && !search;

  const filterParam = searchParams.get('filter') === 'merch' ? null : searchParams.get('filter');
  const goodsMatches = useMemo(() => filterParam ? [] : featuredGoods.filter(item =>
    (category === 'all' || department(item.name).toLowerCase() === category) && matchesGoods(item, search)
  ), [category, filterParam, search]);
  const { data: products = [], isLoading, refetch } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      try {
        const liveProducts = await base44.entities.Product.filter({ is_available: true }, 'sort_order', isNative ? 100 : PUBLIC_WEBSITE_PRODUCT_LIMIT);
        return liveProducts?.length ? liveProducts : PUBLIC_PRODUCT_FALLBACKS;
      } catch (error) {
        console.warn('[Shop] Falling back to public product catalog', error);
        return PUBLIC_PRODUCT_FALLBACKS;
      }
    },
    ...publicCatalogQueryOptions('products', isNative),
  });

  const { data: bundles = [] } = useQuery({
    queryKey: ['bundles'],
    queryFn: () => base44.entities.SubscriptionBundle.list('sort_order', 100),
    ...publicCatalogQueryOptions('bundles', isNative),
  });



  const filtered = useMemo(() => {
    let result = products;

    // URL filter param
    if (filterParam === 'featured') result = result.filter(p => p.is_featured);
    else if (filterParam === 'best_sellers') result = result.filter(p => p.is_best_seller);
    else if (filterParam === 'seasonal') result = result.filter(p => p.is_seasonal);
    else if (filterParam === 'bundles') result = result.filter(p => p.category === 'bundle');

    // Category filter
    if (category === 'seasonal') {
      result = result.filter(p => p.is_seasonal || p.category === 'seasonal');
    } else if (category !== 'all') {
      result = result.filter(p => (p.category === 'merch' ? department(p.title).toLowerCase() : p.category) === category);
    }

    // Search
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      const escapedQuery = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const wordBoundaryRegex = new RegExp(`\\b${escapedQuery}`, 'i');
      result = result.filter(p => {
        // Direct product match
        const directMatch = wordBoundaryRegex.test(p.title || '') ||
          wordBoundaryRegex.test(p.short_description || '') ||
          wordBoundaryRegex.test(p.ingredients || '') ||
          p.tags?.some(t => t.toLowerCase().includes(q));
        
        if (directMatch) return true;
        
        // Check if bundle contains products matching the search
        if (p.category === 'bundle') {
          const bundle = bundles.find(b => b.id === p.id);
          if (bundle?.default_composition) {
            const containsIngredient = bundle.default_composition.some(item => {
              const product = products.find(prod => prod.id === item.product_id);
              return product && (
                wordBoundaryRegex.test(product.ingredients || '') ||
                wordBoundaryRegex.test(product.title || '')
              );
            });
            return containsIngredient;
          }
        }
        
        return false;
      });
    }

    return result;
  }, [products, bundles, category, search, filterParam]);

  const shopItems = useMemo(() => {
    const items = [];
    for (let index = 0; index < Math.max(filtered.length, goodsMatches.length); index += 1) {
      if (filtered[index]) items.push(filtered[index]);
      if (goodsMatches[index]) items.push(goodsMatches[index]);
    }
    if (sort === 'featured') return items;
    const amount = item => item.variants ? Math.min(...prices(item)) : Math.round(item.price * 100);
    return items.sort((a, b) => {
      const aPrice = amount(a);
      const bPrice = amount(b);
      if (!Number.isFinite(aPrice)) return Number.isFinite(bPrice) ? 1 : 0;
      if (!Number.isFinite(bPrice)) return -1;
      return sort === 'ascending' ? aPrice - bPrice : bPrice - aPrice;
    });
  }, [filtered, goodsMatches, sort]);

  useEffect(() => {
    const refreshMeasurement = () => setMeasurementRevision((value) => value + 1);
    window.addEventListener(ANALYTICS_CONSENT_EVENT, refreshMeasurement);
    window.addEventListener(MARKETING_CONSENT_EVENT, refreshMeasurement);
    return () => {
      window.removeEventListener(ANALYTICS_CONSENT_EVENT, refreshMeasurement);
      window.removeEventListener(MARKETING_CONSENT_EVENT, refreshMeasurement);
    };
  }, []);

  useEffect(() => {
    if (isLoading || filtered.length === 0) return undefined;
    const visibleItems = filtered.slice(0, 24);
    const listId = filterParam || category || 'all';
    const listName = search.trim() ? 'Shop search results' : `Shop: ${listId}`;
    const signature = `${listId}:${search.trim().toLowerCase()}:${visibleItems.map((item) => item.id).join(',')}`;
    if (trackedGoogleListsRef.current.has(signature)) return undefined;
    const timer = window.setTimeout(() => {
      void trackGoogleViewItemList(visibleItems, listId, listName).then((tracked) => {
        if (tracked) trackedGoogleListsRef.current.add(signature);
      });
    }, search.trim() ? 400 : 100);
    return () => window.clearTimeout(timer);
  }, [category, filterParam, filtered, isLoading, measurementRevision, search]);

  useEffect(() => {
    const term = search.trim().toLowerCase();
    if (term.length < 2) return undefined;
    const timer = window.setTimeout(() => {
      if (!trackedGoogleSearchesRef.current.has(term)) {
        void trackGoogleSearch(term).then((tracked) => {
          if (tracked) trackedGoogleSearchesRef.current.add(term);
        });
      }
      if (!trackedMetaSearchesRef.current.has(term)) {
        void trackMetaSearch(term).then((tracked) => {
          if (tracked) trackedMetaSearchesRef.current.add(term);
        });
      }
      if (!trackedSnapSearchesRef.current.has(term)) {
        void trackSnapSearch(term).then((tracked) => {
          if (tracked) trackedSnapSearchesRef.current.add(term);
        });
      }
    }, 650);
    return () => window.clearTimeout(timer);
  }, [measurementRevision, search]);

  const shopStructuredData = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "Shop NuVira",
        "description": "Browse fresh NuVira cold-pressed juices, wellness shots, bundles, merch, and 2- or 3-day programs for Wentzville and the St. Louis area.",
        "url": absoluteUrl('/shop'),
        "isPartOf": {
          "@type": "WebSite",
          "name": "NuVira Juice Co.",
          "url": absoluteUrl('/'),
          "potentialAction": {
            "@type": "SearchAction",
            "target": `${absoluteUrl('/shop')}?q={search_term_string}`,
            "query-input": "required name=search_term_string"
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": absoluteUrl('/') },
          { "@type": "ListItem", "position": 2, "name": "Shop", "item": absoluteUrl('/shop') }
        ]
      },
      {
        "@type": "ItemList",
        "name": "NuVira products",
        "itemListElement": products.slice(0, 20).map((product, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "url": absoluteUrl(productPath(product)),
          "item": {
            "@type": "Product",
            "name": product.title,
            "image": productImageUrl(product),
            "description": product.short_description || product.description,
            "brand": { "@type": "Brand", "name": "NuVira Juice Co." },
            "offers": {
              "@type": "Offer",
              "url": absoluteUrl(productPath(product)),
              "priceCurrency": "USD",
              "price": product.price?.toFixed(2),
              "availability": product.is_available !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              "seller": { "@type": "Organization", "name": "NuVira Juice Co." }
            }
          }
        }))
      }
    ]
  }), [products]);

  return (
    <PullToRefresh onRefresh={refetch}>
    <div className="storefront-shop pb-4" data-native-shop={isNative || undefined}>
      {seoActive && (
        <SEO
          title="Shop Juices, Apparel & Accessories"
          description="Shop NuVira cold-pressed juices, wellness shots, apparel, and accessories. Get juices delivered locally and merchandise shipped to your door."
          canonicalPath="/shop"
          structuredData={shopStructuredData}
        />
      )}
      <header className="shop-title-banner">
        <div className="shop-title-copy">
          {seoActive ? <h1>Shop</h1> : <div className="shop-title" aria-hidden="true">Shop</div>}
          <p>Cold-pressed juices, apparel and everyday essentials.</p>
        </div>
        <img src="/images/authentic-products/trio/trio-outdoor-bag.jpg"
          srcSet="/images/website-performance-20261006/gallery/trio-outdoor-bag-384.webp 384w, /images/authentic-products/trio/trio-outdoor-bag.jpg 1200w"
          sizes="(max-width: 680px) 40vw, (max-width: 1440px) 43vw, 600px"
          alt="" width="1200" height="1800" fetchPriority="high" />
      </header>

      {/* Search */}
      <div className="storefront-shop-search px-4 mb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            ref={searchInput}
            aria-label="Search products"
            placeholder="Search products…"
            onPointerDown={event => { event.currentTarget.dataset.pointerFocus = 'true'; }}
            onBlur={event => { delete event.currentTarget.dataset.pointerFocus; }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-11 rounded-xl bg-secondary/50 border-0 text-base md:text-base pr-12"
          />
          {search && (
            <button type="button" aria-label="Clear search"
              className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-xl text-muted-foreground"
              onClick={() => { setSearch(''); searchInput.current?.focus(); }}>
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Categories — only show tabs that have products (except "all") */}
      <div role="group" aria-label="Product category" className="storefront-shop-filters flex gap-2 px-4 overflow-x-auto pb-3 no-scrollbar">
        {ALL_CATEGORIES.filter(cat => {
          if (cat.key === 'all' || featuredGoods.some(item => department(item.name).toLowerCase() === cat.key)) return true;
          if (cat.key === 'seasonal') return products.some(p => p.is_seasonal || p.category === 'seasonal');
          return products.some(p => (p.category === 'merch' ? department(p.title).toLowerCase() : p.category) === cat.key);
        }).map(cat => (
          <button
            key={cat.key}
            aria-pressed={category===cat.key}
            onClick={() => setCategory(cat.key)}
            className={`shrink-0 min-h-11 px-4 rounded-full border text-xs font-semibold transition-all ${
              category === cat.key
                ? 'nuvira-filter-pill-active'
                : 'nuvira-filter-pill text-foreground/75 hover:text-foreground'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="storefront-shop-results px-5">
        {!isLoading && shopItems.length > 0 && <div className="shop-result-order">
          <span role="status">{shopItems.length} {shopItems.length === 1 ? 'product' : 'products'}</span>
          <ProductSort value={sort} onChange={setSort} />
        </div>}
        {isLoading ? (
          <div className="storefront-product-grid grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="bg-secondary/50 rounded-xl aspect-[3/4] animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 && !goodsMatches.length ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p role="status" className="text-lg font-heading font-semibold mb-1">{search.trim() ? 'No Matching Products' : 'Nothing Here Yet'}</p>
            <p className="text-muted-foreground text-sm mb-5">{search.trim() ? 'Try another search or browse all products.' : 'Explore the rest of the collection.'}</p>
            <button
              onClick={() => { setSearchParams({}, { preventScrollReset: true }); }}
              className="min-h-11 px-6 bg-primary text-primary-foreground rounded-full text-sm font-semibold"
            >
              Browse all products
            </button>
          </div>
        ) : (
          <div className="storefront-product-grid grid grid-cols-2 gap-3 lg:grid-cols-3 2xl:grid-cols-4">
            {shopItems.map(item => item.handle && item.variants ? (
              <GoodsCard key={item.handle} product={item} />
            ) : (
              <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <ProductCard product={item} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
      {/* Programs — show when not searching/filtering */}
      {!search.trim() && category === 'all' && !filterParam && (
        <div className="storefront-shop-programs mb-6">
          {!isNative ? <BrowserProgramDiscovery collection /> : <>
          <div className="px-5 mb-3">
            <h2 className="font-heading text-base font-bold">Juice Programs</h2>
            <p className="text-[11px] text-muted-foreground">{programCollectionSummary()}</p>
          </div>
          <ProgramCards />

          </>}
        </div>
      )}



      {showWebsiteSeoLinks && (
        <section className="hidden px-5 pt-8 pb-2 md:block">
          <div className="border-t border-border/35 pt-5">
            <h2 className="font-heading text-lg font-bold">Shop by Local Need</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Fresh cold-pressed juice, 2- and 3-day programs, and event options for Wentzville and the St. Louis area.
            </p>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <Link to="/cold-pressed-juice-delivery" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                Cold-Pressed Delivery
              </Link>
              <Link to="/juice-cleanse-wentzville" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                Juice Programs
              </Link>
              <Link to="/all-natural-juice-wentzville" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                All-Natural Juice
              </Link>
              <Link to="/juice-catering-st-louis" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                Juice Catering
              </Link>
              <Link to="/cold-pressed-juice-ofallon-mo" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                O'Fallon Juice
              </Link>
              <Link to="/juice-delivery-st-charles-mo" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                St. Charles Delivery
              </Link>
              <Link to="/wellness-shots-wentzville" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                Wellness Shots
              </Link>
              <Link to="/fresh-juice-for-events-st-louis" className="flex min-h-11 items-center rounded-lg border border-border/45 px-3 text-xs font-semibold text-foreground/80">
                Event Juice
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
    </PullToRefresh>
  );
}
