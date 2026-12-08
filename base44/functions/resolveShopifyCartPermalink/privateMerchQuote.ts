import { readMerchInventory } from '../../shared/merchInventory.ts';
import { previewPage } from './previewPage.ts';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { previewSelections, catalogForSession, merchSubtotal, verifiedOn } from '../../shared/merchCatalog.mjs';
import { quoteMerchDelivery } from '../createPaymentIntent/merchDeliveryQuote.mjs';

import { merchShopifyClient } from '../../shared/merchShopify.ts';

export async function privateMerchQuote(request: Request, body) {
  if (request.method === 'GET') return previewPage();
  const headers = { 'Cache-Control':'private, no-store' };
  const reply = (body, status = 200) => Response.json(body, {status,headers});
  const user = await createClientFromRequest(request).auth.me().catch(() => null);
  if (!user) return reply({error:'Sign in to preview merchandise.'},401);
  const products = catalogForSession(user);
  const retailTester = !!user.email && user.email.trim().toLowerCase() === Deno.env.get('MERCH_PREVIEW_TESTER_EMAIL')?.trim().toLowerCase();
  if (!products.length && !retailTester && !['admin','owner'].includes(user.role)) return reply({error:'Private preview.'},403);
  if (!body.mode) return reply({products: previewSelections(), pricingTier: products.length ? 'cost' : 'retail', verifiedOn});
  try {
    const catalogReview = body.mode === 'review_merch_catalog' && ['admin','owner'].includes(user.role);
    const quote = catalogReview ? null : merchSubtotal(user, body.items);
    if (body.mode === 'preview_merch_subtotal') return reply({quote,preview_only:true});
    if (!catalogReview && body.mode !== 'preview_merch_delivery') return reply({error:'Unknown preview.'},400);
    const graphql = await merchShopifyClient();
    if (body.inspectIntegration === true && ['admin','owner'].includes(user.role)) {
      const data = await graphql('{currentAppInstallation { app {title handle} accessScopes {handle} }}',{});
      const customerFields = await graphql(`query MerchPaymentReadiness {
        draftOrders(first:1,query:"tag:nuvira-merch-access-check") { nodes { id email shippingAddress { address1 } order { id } } }
      }`, {});
      return reply({protectedCheckoutFields:!!customerFields.draftOrders,scopes:data.currentAppInstallation.accessScopes.map(scope=>scope.handle),app:data.currentAppInstallation.app,canCalculate:data.currentAppInstallation.accessScopes.some(scope=>scope.handle==='write_draft_orders')});
    }
    if (catalogReview) {
      const nodes = await readMerchInventory(graphql);
      return reply({variants:nodes});
    }
    const delivered = await quoteMerchDelivery(quote, body.destination, graphql);
    return reply({quote:delivered,preview_only:true});
  } catch (error) {
    return reply({error:String(error.message || 'Unable to confirm delivered price.')},422);
  }
}
