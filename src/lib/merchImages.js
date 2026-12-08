// Request a smaller copy of the same supplier photo for thumbnails.
export function merchImageProps(src, widths, sizes) {
  const printify = src?.startsWith('https://images.printify.com/mockup/');
  if (!printify && !src?.startsWith('https://cdn.shopify.com/')) return { src };
  const candidates = widths.map(width => {
    const resized = new URL(src);
    resized.searchParams.set(printify ? 's' : 'width', width);
    return resized.href + ' ' + width + 'w';
  });
  return { src, srcSet: candidates.join(', '), sizes };
}
