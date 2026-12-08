import Stripe from 'npm:stripe@14.21.0';
import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';
import { handleMerchPayment } from '../../../base44/functions/stripeWebhook/merchPayment.ts';

// Stripe delivers both endpoints independently. The regular endpoint owns local orders.
Deno.serve(async request => {
  if (request.method !== 'POST') return new Response(null, {status:405});
  const signature = request.headers.get('stripe-signature');
  if (!signature) return new Response(null, {status:400});
  const payload = await request.text();
  const configurations = [
    {sandbox:false, signing:'NUVIRA_GOODS_RECEIPT_SIGNING_SECRET', key:'STRIPE_SECRET_KEY'},
    {sandbox:true, signing:'NUVIRA_GOODS_TEST_RECEIPT_SIGNING_SECRET', key:'STRIPE_SANDBOX_SECRET_KEY'},
  ];
  for (const config of configurations) {
    const signing = Deno.env.get(config.signing);
    if (!signing) continue;
    const stripe = new Stripe(Deno.env.get(config.key));
    let event;
    try { event = await stripe.webhooks.constructEventAsync(payload, signature, signing); }
    catch { continue; }
    if (event.livemode === config.sandbox) return new Response(null, {status:400});
    const intent = event.data.object;
    if (event.type !== 'payment_intent.succeeded' ||
        !(intent.metadata?.shipped_goods || intent.metadata?.nuvira_merch === (config.sandbox?'sandbox_v1':'v1'))) {
      return Response.json({received:true});
    }
    try {
      if (!config.sandbox && Deno.env.get('NUVIRA_STAGING_SAFE_MODE') === 'true') return new Response(null,{status:503});
      const latest = await stripe.paymentIntents.retrieve(intent.id,{expand:['latest_charge']});
      if (latest.latest_charge?.amount_refunded > 0) return Response.json({received:true});
      if (intent.metadata.shipped_goods) {
        const entities = createClientFromRequest(request).asServiceRole.entities;
        const [orders, sessions] = await Promise.all([
          entities.Order.filter({stripe_payment_intent_id:intent.id}),
          entities.CheckoutSession.filter({stripe_session_id:intent.id}),
        ]);
        const order = orders.find(row => row.order_number === intent.metadata.order_number);
        if (order && (['refunded','cancelled'].includes(order.status) || order.do_not_recover || order.amount_refunded > 0)) {
          return Response.json({received:true});
        }
        const cents = Number(intent.metadata.shipped_goods.split('|')[2]);
        if (!order || order.shipped_goods?.totalCents !== cents ||
            !sessions.some(row => row.checkout_data?.shipped_goods?.totalCents === cents)) {
          return new Response(null,{status:503});
        }
      }
      return await handleMerchPayment(event, config.sandbox);
    } catch {
      return new Response('Fulfillment receipt pending', {status:503});
    }
  }
  return new Response(null,{status:400});
});
