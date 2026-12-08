const draftFields = 'id tags status totalPriceSet { presentmentMoney {amount currencyCode} }';
export async function prepareMerchDraft({graphql,sandbox,attempt,owner,email,draftInput,totalCents}) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(
      [sandbox,attempt,owner,email,draftInput,totalCents])));
    const tag = 'nv-merch-' + Array.from(new Uint8Array(digest).slice(0,20), n => n.toString(16).padStart(2,'0')).join('');

    const matches = await graphql(`query($q:String!) {draftOrders(first:2,query:$q){nodes{${draftFields}}}}`,{q:'tag:'+tag});
    if (matches.draftOrders.nodes.length > 1) throw Error();
    let draft = matches.draftOrders.nodes[0];
    if (!draft) {

      const created = await graphql(`mutation($input:DraftOrderInput!){draftOrderCreate(input:$input){
        draftOrder{${draftFields}} userErrors{message}}}`,{input:{...draftInput,email,tags:[tag,sandbox?'nuvira-merch-sandbox':'nuvira-merch'],
          sessionToken:tag}});
      if (created.draftOrderCreate.userErrors.length) throw Error("Shopify draft: "+created.draftOrderCreate.userErrors.map(e=>e.message).join(", "));
      draft = created.draftOrderCreate.draftOrder;
    }

    const money = draft?.totalPriceSet?.presentmentMoney;
    if (!draft?.tags.includes(tag) || draft.status !== 'OPEN' || money?.currencyCode !== 'USD' ||
        Math.round(Number(money.amount)*100) !== totalCents) throw Error();
  return {id:draft.id,tag};
}
