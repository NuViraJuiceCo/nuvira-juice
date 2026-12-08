import Stripe from 'npm:stripe@14.21.0';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { merchSubtotal } from '../../shared/merchCatalog.mjs';
import { merchShopifyClient } from '../../shared/merchShopify.ts';
import { prepareMerchDelivery } from '../createPaymentIntent/merchDeliveryQuote.mjs';

const reply = (data, status = 200) => Response.json(data, {status, headers:{'Cache-Control':'private, no-store'}});
import { prepareMerchDraft } from '../../shared/merchDraft.ts';
export async function checkoutMerch(req: Request, body) {
  if (req.method !== 'POST') return reply({error:'POST required'},405);
  const session = await createClientFromRequest(req).auth.me().catch(() => null);
  let stage = "quote";
  try {
    if (body.mode === 'sandbox_status' && ['admin','owner'].includes(session?.role)) {
      if (!/^gid:\/\/shopify\/DraftOrder\/\d+$/.test(body.draftId)) throw Error();
      const graphql = await merchShopifyClient();
      const {draftOrder} = await graphql('query($id:ID!){draftOrder(id:$id){tags order{id}}}',{id:body.draftId});
      if (!draftOrder?.tags.includes('nuvira-merch-sandbox')) throw Error();
      const stripe = new Stripe(Deno.env.get('STRIPE_SANDBOX_SECRET_KEY'));
      const {data} = await stripe.webhookEndpoints.list({limit:100});
      const recent = await stripe.events.list({type:'payment_intent.succeeded',limit:50});
      const event = recent.data.find(e=>e.data.object.metadata?.draft_id===body.draftId);
      return reply({pendingWebhooks:event?.pending_webhooks,eventId:event?.id,callbackVerified:draftOrder.tags.includes('merch-sandbox-payment-verified'),orderCreated:!!draftOrder.order,
        paymentWebhooks:data.filter(e=>e.url.includes('stripeWebhook')).map(e=>({endpoint:new URL(e.url).origin+new URL(e.url).pathname,
          active:e.status==='enabled',acceptsSuccess:e.enabled_events.includes('*')||e.enabled_events.includes('payment_intent.succeeded')}))});
    }
    const subtotal = merchSubtotal(session, body.items);
    if (body.mode === 'subtotal') return reply({quote:subtotal});
    if (!['quote','pay'].includes(body.mode) || body.destination?.countryCode !== 'US') throw Error();
    const graphql = await merchShopifyClient();
    const {quote,draftInput} = await prepareMerchDelivery(subtotal, body.destination, graphql);
    if (body.mode === 'quote') return reply({quote});
    const sandbox = body.sandbox === true && ['admin','owner'].includes(session?.role);
    if (body.sandbox && !sandbox) return reply({error:'Administrator required.'},403);
    if (!sandbox && Deno.env.get('MERCH_PAYMENTS_ENABLED') !== 'true') return reply({error:'Purchasing is currently unavailable.'},503);
    if (quote.totalCents !== body.expectedTotal) return reply({error:'Your total changed. Review the new quote.'},409);
    const email = String(session?.email || body.email || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
        !draftInput.shippingAddress.firstName || !draftInput.shippingAddress.lastName ||
        !/^[0-9a-f-]{36}$/i.test(body.attempt || '')) throw Error();
    const draft = await prepareMerchDraft({graphql,sandbox,attempt:body.attempt,owner:session?.id || null,email,draftInput,totalCents:quote.totalCents});
    const tag = draft.tag;
    stage = "payment_config";
    const key = Deno.env.get(sandbox ? 'STRIPE_SANDBOX_SECRET_KEY' : 'STRIPE_SECRET_KEY');
    if (sandbox && !/^(sk|rk)_test_/.test(key || '')) throw Error();
    const stripe = new Stripe(key);
    stage = "payment_confirmation";
    const intent = await stripe.paymentIntents.create({amount:quote.totalCents,currency:'usd',receipt_email:email,
      automatic_payment_methods:{enabled:true,allow_redirects:'never'},
      ...(sandbox ? {confirm:true,payment_method:'pm_card_visa'} : {}),
      metadata:{nuvira_merch:sandbox?'sandbox_v1':'v1',draft_id:draft.id,checkout_tag:tag}},
      {idempotencyKey:tag});
    if (sandbox) return reply({sandbox:true,confirmed:!intent.livemode && intent.status==='succeeded',
      amountReceived:intent.amount_received,draftId:draft.id,quote});
    if (intent.status === 'succeeded') return reply({paid:true});
    return reply({quote,clientSecret:intent.client_secret,publishableKey:Deno.env.get('STRIPE_PUBLISHABLE_KEY')});
  } catch (error) {
    if (body.sandbox === true && ['admin','owner'].includes(session?.role)) {
      return reply({error:'Sandbox checkout stopped at '+stage,detail:error.code || (error.message || 'Validation failed').slice(0,180)},422);
    }
    return reply({error:'Unable to confirm this selection or shipping address. Please review and retry.'},422); }
}
