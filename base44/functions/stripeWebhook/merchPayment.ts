import { merchShopifyClient } from '../../shared/merchShopify.ts';

export async function handleMerchPayment(event, sandbox = false) {
  if (event.type !== 'payment_intent.succeeded') return Response.json({received:true});
  const intent = event.data.object;
  const allocation = intent.metadata.shipped_goods?.split('|');
  const draft_id = allocation ? allocation[0] : intent.metadata.draft_id;
  const checkout_tag = allocation ? allocation[1] : intent.metadata.checkout_tag;
  const allocatedCents = allocation ? Number(allocation[2]) : intent.amount_received;
  if (!Number.isSafeInteger(allocatedCents) || allocatedCents < 1 || allocatedCents > intent.amount_received) throw Error('Invalid merchandise allocation');
  if (intent.livemode !== !sandbox || intent.status !== 'succeeded' || intent.currency !== 'usd' ||
      intent.amount_received !== intent.amount || !/^gid:\/\/shopify\/DraftOrder\/\d+$/.test(draft_id) ||
      !/^nv-merch-[a-f0-9]{40}$/.test(checkout_tag)) throw Error('Merchandise payment identity mismatch');
  const graphql = await merchShopifyClient();
  const vars = {id:draft_id};
  const {draftOrder} = await graphql(`query($id:ID!){draftOrder(id:$id){id tags order{id}
    totalPriceSet{presentmentMoney{amount currencyCode}}}}`,vars);
  const money = draftOrder?.totalPriceSet?.presentmentMoney;
  if (!draftOrder?.tags.includes(checkout_tag) || money?.currencyCode !== 'USD' ||
      Math.round(Number(money.amount)*100) !== allocatedCents) throw Error('Merchandise draft changed');
  if (sandbox) {
    if (!draftOrder.tags.includes('nuvira-merch-sandbox') || draftOrder.order) throw Error('Unexpected sandbox draft');
    const {tagsAdd} = await graphql('mutation($id:ID!){tagsAdd(id:$id,tags:["merch-sandbox-payment-verified"]){userErrors{message}}}',vars);
    if (tagsAdd.userErrors.length) throw Error('Unable to verify sandbox receipt');
    return Response.json({received:true});
  }
  if (!draftOrder.tags.includes('nuvira-merch')) throw Error('Unexpected live merchandise draft');
  if (!draftOrder.order) {
    const {draftOrderComplete} = await graphql(`mutation($id:ID!){draftOrderComplete(id:$id,paymentPending:false){
      draftOrder{order{id}} userErrors{message}}}`,vars);
    if (draftOrderComplete.userErrors.length || !draftOrderComplete.draftOrder?.order?.id)
      throw Error('Paid merchandise awaiting fulfillment order');
  }
  return Response.json({received:true});
}
