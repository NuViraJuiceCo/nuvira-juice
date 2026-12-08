import { previewSelections } from './merchCatalog.mjs';
export async function readMerchInventory(graphql) {
  const selections = previewSelections();
  const skus = selections.flatMap(product => product.variants.map(variant => variant.sku));
  const nodes = [];
  for (let start = 0; start < skus.length; start += 20) {
    const query = skus.slice(start, start + 20).map(sku => 'sku:' + sku).join(' OR ');
    const data = await graphql(`query Catalog($query:String!) {
      productVariants(first:100,query:$query) { pageInfo {hasNextPage} nodes {
        id sku price inventoryQuantity inventoryPolicy inventoryItem {tracked}
        image {url} product {id vendor title handle status description featuredImage {url}}
      } }
    }`, {query});
    if (data.productVariants.pageInfo.hasNextPage) throw Error('Incomplete catalog page');
    nodes.push(...data.productVariants.nodes);
  }
  if (nodes.length !== skus.length || new Set(nodes.map(node => node.sku)).size !== skus.length ||
      nodes.some(node => !skus.includes(node.sku) || node.product.vendor !== 'Printify')) throw Error('Incomplete supplier mapping');
  return nodes;
}
