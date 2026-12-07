// Shopify serves these crops from the same product photo at the requested width.
export function merchImageProps(src, widths, sizes) {
  if (!src?.startsWith('https://cdn.shopify.com/')) return { src };
  const candidates = widths.map(width => {
    const resized = new URL(src);
    resized.searchParams.set('width', width);
    return resized.href + ' ' + width + 'w';
  });
  return { src, srcSet: candidates.join(', '), sizes };
}
