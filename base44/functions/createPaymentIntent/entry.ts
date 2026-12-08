var NuViraBag = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../../../../../private/tmp/nuvira-store-release.XLbSDd/helpers.ts
  var helpers_exports = {};
  __export(helpers_exports, {
    merchShopifyClient: () => merchShopifyClient,
    merchSubtotal: () => merchSubtotal,
    prepareMerchDelivery: () => prepareMerchDelivery,
    prepareMerchDraft: () => prepareMerchDraft
  });

  // base44/shared/merchCatalog.mjs
  var variant = (sku, color, size, retailCents) => ({ sku, color, size, retailCents });
  var catalog = [
    { id: "6b171296808026197a0949ed", name: "Embroidered Cuff Beanie", variants: [
      variant("99518160192535987626", "Olive", "One size", 1800),
      variant("24355053061850864508", "White", "One size", 1800)
    ] },
    { id: "6b171327051b3d71a90188f8", name: "Foam Trucker Hat", variants: [
      variant("26059816190578857107", "Black", "One size", 1800),
      variant("20738305763589480464", "White", "One size", 1800),
      variant("39683129711634781932", "Dark Green / White / Dark Green", "One size", 1800)
    ] },
    { id: "6b1713e3adf6457ecb0f091d", name: "Two-Tone Cap", variants: [
      variant("10246454410084932082", "Natural / Army", "One size", 2e3),
      variant("16087895868899075653", "Natural / Black", "One size", 2e3),
      variant("33199199535998860243", "Natural / Forest", "One size", 2e3),
      variant("18973654305435738601", "Natural / Walnut", "One size", 2e3)
    ] },
    { id: "6b1715a314e2ac1d7e095bc9", name: "Everyday Fleece Hoodie", variants: [
      variant("24623625753853113188", "White", "S", 2200),
      variant("25102288102705276878", "Black", "S", 2200),
      variant("32754320437440915183", "White", "M", 2200),
      variant("11322873682936814412", "Black", "M", 2200),
      variant("16226312211994309012", "White", "L", 2200),
      variant("61165122467256595098", "Black", "L", 2200),
      variant("31548498903709843781", "White", "XL", 2200),
      variant("11935366311765829321", "Black", "XL", 2200),
      variant("19034718324913424274", "White", "2XL", 2400),
      variant("32817566763344066575", "Black", "2XL", 2400),
      variant("21614192454376915372", "White", "3XL", 2500),
      variant("32846114075258229049", "Black", "3XL", 2500),
      variant("25563362955920059357", "White", "4XL", 2600),
      variant("59158933591405035168", "Black", "4XL", 2600),
      variant("20475432855800479319", "White", "5XL", 2600),
      variant("13153243259321850537", "Black", "5XL", 2600)
    ] },
    { id: "6b1716a62bb5cb4aa4094d4c", name: "Press Apron", variants: [
      variant("29301289810040028608", "Black", "One size", 1600)
    ] },
    { id: "6b171740063c076f50072ccc", name: "Micro-Rib Baby Tee", variants: [
      variant("67306084176535506321", "Solid Black Blend", "XS", 1900),
      variant("28279861877249535946", "Solid Natural Blend", "XS", 1900),
      variant("25923622963069217885", "Solid White Blend", "XS", 1900),
      variant("32299953349093315787", "Solid Black Blend", "S", 1900),
      variant("29087666063800759447", "Solid Natural Blend", "S", 1900),
      variant("30897970443918836722", "Solid White Blend", "S", 1900),
      variant("32376733957149974053", "Solid Black Blend", "M", 1900),
      variant("23068915781754662464", "Solid Natural Blend", "M", 1900),
      variant("21139470801945870593", "Solid White Blend", "M", 1900),
      variant("33631198994887280041", "Solid Black Blend", "L", 1900),
      variant("13798854316620129021", "Solid Natural Blend", "L", 1900),
      variant("16902408795051189277", "Solid White Blend", "L", 1900),
      variant("18376859834182033841", "Solid Black Blend", "XL", 1900),
      variant("21404764819581873283", "Solid Natural Blend", "XL", 1900),
      variant("18062639040532043805", "Solid White Blend", "XL", 1900),
      variant("13308258604467982437", "Solid Black Blend", "2XL", 1900),
      variant("16243977062565552122", "Solid Natural Blend", "2XL", 1900),
      variant("99951280533737208993", "Solid White Blend", "2XL", 1900)
    ] },
    { id: "6b171798f01d23ba9d0f37e2", name: "Daily Tumbler", variants: [
      variant("93532828007155968388", "Standard", "20oz", 2200)
    ] },
    { id: "6b170c30cd42c6d53600cb1a", name: "Logo Tee", variants: [
      variant("93448280639002439381", "Dark Grey Heather", "S", 1500),
      variant("24848203823656937892", "White", "S", 1500),
      variant("21346029844541840577", "Black Heather", "S", 1500),
      variant("10926364106552878949", "Dark Grey Heather", "M", 1500),
      variant("86354574360356035058", "White", "M", 1500),
      variant("16961183377863099552", "Black Heather", "M", 1500),
      variant("22620344522725895997", "Dark Grey Heather", "L", 1500),
      variant("12961318904842468474", "White", "L", 1500),
      variant("23253296458276409430", "Black Heather", "L", 1500),
      variant("92313395250940499896", "Dark Grey Heather", "XL", 1500),
      variant("14225999008502701125", "White", "XL", 1500),
      variant("48869740274597913071", "Black Heather", "XL", 1500),
      variant("19648365189847969849", "Dark Grey Heather", "2XL", 1800),
      variant("18702864115803800873", "White", "2XL", 1800),
      variant("17593757508694962942", "Black Heather", "2XL", 1800),
      variant("20930345505616213086", "White", "3XL", 2100)
    ] },
    { id: "6b170e7c051b3d71a9017f81", name: "Juice Glass", variants: [
      variant("13929762257962698115", "With lid and straw", "16oz", 2200)
    ] },
    { id: "6b170e58c195ccefc101fca3", name: "Heavyweight Logo Hoodie", variants: [
      variant("82734225798558714956", "Bone", "S", 4300),
      variant("10487510644004969254", "Sandstone", "S", 4300),
      variant("33361046848551433262", "White", "S", 4300),
      variant("34003740100399885252", "Bone", "M", 4300),
      variant("26150614901169995072", "Sandstone", "M", 4300),
      variant("21060116117682050850", "White", "M", 4300),
      variant("22963912994138390942", "Bone", "L", 4300),
      variant("18901105948725852625", "Sandstone", "L", 4300),
      variant("27277920387380505342", "White", "L", 4300),
      variant("24043000987156820539", "Bone", "XL", 4300),
      variant("22876635046134900913", "Sandstone", "XL", 4300),
      variant("77325040507895026138", "White", "XL", 4300),
      variant("33160224737695745887", "Bone", "2XL", 4500),
      variant("24294688159155854210", "Sandstone", "2XL", 4500),
      variant("82376405825608086168", "White", "2XL", 4500)
    ] },
    { id: "6b170dfecd42c6d53600ce32", name: "Logo Crewneck", variants: [
      variant("22740063889281099928", "Pepper", "S", 4e3),
      variant("79033003106245188125", "White", "S", 4e3),
      variant("90819737252083284979", "Pepper", "M", 4e3),
      variant("27394033578308975325", "White", "M", 4e3),
      variant("70363670131782789336", "Pepper", "L", 4e3),
      variant("16137931557312790554", "White", "L", 4e3),
      variant("16051297533979693400", "Pepper", "XL", 4e3),
      variant("17213148526525402832", "White", "XL", 4e3),
      variant("11509912476288226527", "Pepper", "2XL", 4600),
      variant("16070588157043079755", "White", "2XL", 4600),
      variant("15821101448867881005", "Pepper", "3XL", 5400),
      variant("43890473666588574235", "White", "3XL", 5400)
    ] },
    { id: "6b170dd9c195ccefc101fbc3", name: "Heavyweight Logo Tee", variants: [
      variant("66580539862731194335", "Black", "S", 3400),
      variant("45879445681761537209", "White", "S", 3400),
      variant("33056782659687883150", "Faded Black", "S", 3400),
      variant("10617110779982320036", "Black", "M", 3400),
      variant("11442746464200219052", "White", "M", 3400),
      variant("11392898504587701347", "Faded Black", "M", 3400),
      variant("39743178076369394538", "Black", "L", 3400),
      variant("20130365097233035093", "White", "L", 3400),
      variant("25205878421418776726", "Faded Black", "L", 3400),
      variant("21515351787313585379", "Black", "XL", 3400),
      variant("25410857264768335923", "White", "XL", 3400),
      variant("13867386370511519312", "Faded Black", "XL", 3400),
      variant("32070421040772889788", "Black", "2XL", 3900),
      variant("24998753420242475592", "White", "2XL", 3900),
      variant("67516536343158125448", "Faded Black", "2XL", 3900),
      variant("21163752572238824921", "Black", "3XL", 4e3),
      variant("70862455341146690692", "White", "3XL", 4e3),
      variant("17438554340405975201", "Faded Black", "3XL", 4e3)
    ] },
    { id: "6b170d87f01d23ba9d0f2746", name: "Women\u2019s Heavyweight Crop Tee", variants: [
      variant("10693736188522506099", "Faded Black", "S", 2300),
      variant("12059687653734666667", "Faded Bone", "S", 2300),
      variant("27628840886551523872", "Faded Bone", "M", 2300),
      variant("12499661885331360540", "Faded Black", "M", 2300),
      variant("26384851277057220098", "True Black", "M", 2300),
      variant("59324929922566830505", "Faded Black", "L", 2300),
      variant("33979232591976935796", "Faded Bone", "L", 2300),
      variant("19455358250837573473", "True Black", "L", 2300),
      variant("73729681450710440515", "Faded Black", "XL", 2300),
      variant("21212143903486489343", "Faded Bone", "XL", 2300),
      variant("27815380470202257861", "True Black", "XL", 2300),
      variant("21826733962289535223", "Faded Black", "2XL", 2600),
      variant("36659898960480390898", "Faded Bone", "2XL", 2600),
      variant("24441883443983681627", "True Black", "2XL", 2600)
    ] }
  ];
  var variants = new Map(catalog.flatMap((product) => product.variants.map((item) => ["printify:" + item.sku, { product, item }])));
  function isCostAccount(user) {
    const email = user?.email?.trim().toLowerCase();
    if (!email || user.email_verified === false || user.is_verified === false) return false;
    const allowed = (globalThis.Deno?.env.get("MERCH_COST_EMAILS") || "").split(",");
    return allowed.some((address) => address.trim().toLowerCase() === email);
  }
  function supplierPriceMap() {
    const prices = JSON.parse(globalThis.Deno.env.get("MERCH_SUPPLIER_CENTS") || "{}");
    for (const { item } of variants.values()) {
      if (!Number.isSafeInteger(prices[item.sku]) || prices[item.sku] <= 0) throw Error("Supplier pricing unavailable.");
    }
    return prices;
  }
  function merchSubtotal(user, items) {
    if (!Array.isArray(items) || !items.length || items.length > 80) throw new Error("Invalid merchandise cart.");
    const costs = isCostAccount(user) ? supplierPriceMap() : null;
    const lines = items.map(({ product_id, quantity }) => {
      const match = variants.get(product_id);
      if (!match || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99)
        throw new Error("Check your merchandise selection and quantity.");
      const { product, item } = match;
      const unitCents = costs ? costs[item.sku] : item.retailCents;
      return { product_id, quantity, title: product.name, color: item.color, size: item.size, unitCents };
    });
    return { ...(costs ? { atCost: true } : {}), items: lines, subtotalCents: lines.reduce((sum, line) => sum + line.quantity * line.unitCents, 0) };
  }

  // base44/shared/merchShopify.ts
  function shopifyClientSecrets() {
    const names = [
      "SHOPIFY_CLIENT_SECRET",
      "SHOPIFY_API_SECRET_KEY",
      "SHOPIFY_API_SECRET",
      "SHOPIFY_APP_SECRET",
      "SHOPIFY_SHARED_SECRET"
    ];
    const seen = /* @__PURE__ */ new Set();
    return names.flatMap((name) => {
      const value = Deno.env.get(name) || "";
      if (!value || seen.has(value)) return [];
      seen.add(value);
      return [{ name, value }];
    });
  }
  async function shopifyAccessToken(storeHost) {
    const clientId = Deno.env.get("SHOPIFY_CLIENT_ID") || "";
    const clientSecrets = shopifyClientSecrets();
    if (clientId && clientSecrets.length > 0) {
      let lastStatus = 400;
      for (const candidate of clientSecrets) {
        const response = await fetch(`https://${storeHost}/admin/oauth/access_token`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            client_id: clientId,
            client_secret: candidate.value,
            grant_type: "client_credentials"
          })
        });
        lastStatus = response.status;
        if (!response.ok) continue;
        const payload = await response.json().catch(() => ({}));
        if (!payload?.access_token) continue;
        return {
          ok: true,
          token: String(payload.access_token),
          authFlow: "client_credentials",
          credentialSource: candidate.name
        };
      }
      return { ok: false, status: lastStatus, error: "shopify_client_credentials_exchange_failed" };
    }
    const staticToken = Deno.env.get("SHOPIFY_API_TOKEN") || "";
    if (staticToken) return { ok: true, token: staticToken, authFlow: "legacy_static_token", credentialSource: null };
    return { ok: false, status: 500, error: "shopify_credentials_not_configured" };
  }
  async function merchShopifyClient() {
    const host = (Deno.env.get("SHOPIFY_STORE_URL") || "").trim().replace(/^https?:\/\//, "").replace(/\/$/, "");
    if (!["nuvira-juice-company.myshopify.com", "j01hk0-yw.myshopify.com"].includes(host)) throw Error("Unverified Shopify store");
    const auth = await shopifyAccessToken(host);
    if (!auth.ok) throw Error("Shopify authentication unavailable");
    const graphql = async (query, variables) => {
      const response = await fetch(`https://${host}/admin/api/2026-07/graphql.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": auth.token },
        body: JSON.stringify({ query, variables }),
        signal: AbortSignal.timeout(1e4)
      });
      if (!response.ok) throw Error("Shopify HTTP " + response.status);
      const payload = await response.json();
      if (payload.errors?.length) {
        const error = payload.errors[0];
        throw Error("Shopify " + (error.extensions?.code || "query error") + " at " + (error.path || []).join("."));
      }
      return payload.data;
    };
    return graphql;
  }

  // base44/functions/createPaymentIntent/merchDeliveryQuote.mjs
  var moneyFields = "presentmentMoney { amount currencyCode }";
  var calculate = `mutation Calculate($input: DraftOrderInput!) {
  draftOrderCalculate(input:$input) { userErrors { message } calculatedDraftOrder {
    availableShippingRates { handle title price { amount currencyCode } }
    subtotalPriceSet { ${moneyFields} } totalShippingPriceSet { ${moneyFields} }
    totalTaxSet { ${moneyFields} } totalPriceSet { ${moneyFields} }
    taxesIncluded
  } }
}`;
  function cents(money) {
    if (money?.currencyCode !== "USD" || !/^\d+(\.\d{1,2})?$/.test(String(money.amount))) throw Error("Unexpected currency or amount");
    return Math.round(Number(money.amount) * 100);
  }
  // Printify's 2026 holiday US surcharge is per order, regardless of parcel count.
function privateSurchargeCents(quote, address, now) {
  if (!quote.atCost || address.countryCode !== 'US') return 0;
  const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Chicago' }).format(now);
  return day >= '2026-10-15' && day <= '2027-01-17' ? 40 : 0;
}

async function prepareMerchDelivery(quote, destination, graphql, now = new Date()) {
    const shippingAddress = {};
    for (const key of ["address1", "city", "provinceCode", "zip", "countryCode"]) {
      const value = destination?.[key];
      if (typeof value !== "string" || !value.trim() || value.length > 160) throw Error("Incomplete shipping address");
      shippingAddress[key] = value.trim();
    }
    for (const field of ["address2", "firstName", "lastName"]) {
      if (destination[field]) {
        if (typeof destination[field] !== "string" || destination[field].length > 160) throw Error("Invalid shipping details");
        shippingAddress[field] = destination[field].trim();
      }
    }
    const skus = [...new Set(quote.items.map((line) => line.product_id.slice("printify:".length)))];
    const data = await graphql(`query Variants($query:String!){productVariants(first:250,query:$query){
    nodes { id sku product {vendor} } pageInfo {hasNextPage} }}`, { query: skus.map((sku) => "sku:" + sku).join(" OR ") });
    const variants2 = /* @__PURE__ */ new Map();
    for (const variant2 of data.productVariants.nodes) {
      if (!skus.includes(variant2.sku)) continue;
      if (variant2.product.vendor !== "Printify" || variants2.has(variant2.sku)) throw Error("Ambiguous merchandise variant");
      variants2.set(variant2.sku, variant2.id);
    }
    if (data.productVariants.pageInfo.hasNextPage || variants2.size !== skus.length) throw Error("Incomplete Shopify mapping");
    const lineItems = quote.items.map((line) => ({
      variantId: variants2.get(line.product_id.slice("printify:".length)),
      quantity: line.quantity,
      priceOverride: { amount: (line.unitCents / 100).toFixed(2), currencyCode: "USD" }
    }));
    const input = { lineItems, shippingAddress, acceptAutomaticDiscounts: false, allowDiscountCodesInCheckout: false, presentmentCurrencyCode: "USD" };
    async function compute(extra) {
      const { draftOrderCalculate: result } = await graphql(calculate, { input: { ...input, ...extra } });
      if (result.userErrors.length || !result.calculatedDraftOrder) throw Error("Shopify could not calculate this cart");
      return result.calculatedDraftOrder;
    }
    const initial = await compute({});
    const rates = initial.availableShippingRates.filter((rate2) => rate2.handle);
    if (!rates.length) throw Error("No shipping service for this address");
    const rate = rates.reduce((a, b) => cents(a.price) <= cents(b.price) ? a : b);
    const surchargeCents = privateSurchargeCents(quote, shippingAddress, now);
  const expectedShippingCents = cents(rate.price) + surchargeCents;
  const shippingLine = surchargeCents
    ? { title: rate.title, priceWithCurrency: { amount: (expectedShippingCents / 100).toFixed(2), currencyCode: 'USD' } }
    : { shippingRateHandle: rate.handle };
  const final = await compute({shippingLine});
    const shippingCents = cents(final.totalShippingPriceSet.presentmentMoney);
    const taxCents = cents(final.totalTaxSet.presentmentMoney);
    const totalCents = cents(final.totalPriceSet.presentmentMoney);
    if (cents(final.subtotalPriceSet.presentmentMoney) !== quote.subtotalCents || shippingCents !== expectedShippingCents || totalCents !== quote.subtotalCents + shippingCents + (final.taxesIncluded ? 0 : taxCents)) throw Error("Unconfirmed merchandise total");
    return {
      quote: { ...quote, shippingMethod: rate.title, shippingCents, taxCents, totalCents },
      draftInput: { ...input, shippingLine }
    };
  }

  // base44/shared/merchDraft.ts
  var draftFields = "id tags status totalPriceSet { presentmentMoney {amount currencyCode} }";
  async function prepareMerchDraft({ graphql, sandbox, attempt, owner, email, draftInput, totalCents }) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(
      [sandbox, attempt, owner, email, draftInput, totalCents]
    )));
    const tag = "nv-merch-" + Array.from(new Uint8Array(digest).slice(0, 20), (n) => n.toString(16).padStart(2, "0")).join("");
    const matches = await graphql(`query($q:String!) {draftOrders(first:2,query:$q){nodes{${draftFields}}}}`, { q: "tag:" + tag });
    if (matches.draftOrders.nodes.length > 1) throw Error();
    let draft = matches.draftOrders.nodes[0];
    if (!draft) {
      const created = await graphql(`mutation($input:DraftOrderInput!){draftOrderCreate(input:$input){
        draftOrder{${draftFields}} userErrors{message}}}`, { input: {
        ...draftInput,
        email,
        tags: [tag, sandbox ? "nuvira-merch-sandbox" : "nuvira-merch"],
        sessionToken: tag
      } });
      if (created.draftOrderCreate.userErrors.length) throw Error("Shopify draft: " + created.draftOrderCreate.userErrors.map((e) => e.message).join(", "));
      draft = created.draftOrderCreate.draftOrder;
    }
    const money = draft?.totalPriceSet?.presentmentMoney;
    if (!draft?.tags.includes(tag) || draft.status !== "OPEN" || money?.currencyCode !== "USD" || Math.round(Number(money.amount) * 100) !== totalCents) throw Error();
    return { id: draft.id, tag };
  }
  return __toCommonJS(helpers_exports);
})();

// joined:base44/shared/nativeAccountWriteProtection/completion.mjs
var ACCOUNT_DELETION_SOURCE_PREFIX = "native_v3_delete_";
var RETAINED_CATEGORIES = Object.freeze([
  "orders",
  "payment_records",
  "refund_records",
  "tax_records",
  "subscription_history",
  "fulfillment_and_delivery_records",
  "food_safety_and_compliance_records",
  "sync_and_audit_logs"
]);
var PAGE = 100;
var MAX_PAGES = 100;
var id = (v) => typeof v === "string" && /^[a-f0-9]{24}$/.test(v);
var rowID = (v) => typeof v === "string" && /^[A-Za-z0-9._:-]{1,180}$/.test(v);
var email = (v) => typeof v === "string" && v.length <= 254 && v === v.trim().toLowerCase() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
var notDisabled = (v) => v === false || v === null;
var own = (row, query) => row && rowID(row.id) && Object.entries(query).every(([k, v]) => row[k] === v);
var entities = (sdk) => sdk.asServiceRole.entities;
var actorFrom = (row) => typeof row.source === "string" && row.source.startsWith(ACCOUNT_DELETION_SOURCE_PREFIX) ? row.source.slice(ACCOUNT_DELETION_SOURCE_PREFIX.length) : null;
async function pages(api, query) {
  const result = [], seen = /* @__PURE__ */ new Set();
  for (let page = 0; page < MAX_PAGES; page++) {
    const rows = await api.filter(query, "id", PAGE, page * PAGE);
    if (!Array.isArray(rows) || rows.length > PAGE) throw Error("deletion_page_unconfirmed");
    for (const row of rows) {
      if (!own(row, query) || seen.has(row.id)) throw Error("deletion_page_unconfirmed");
      seen.add(row.id);
      result.push(row);
    }
    if (rows.length < PAGE) return result;
  }
  throw Error("deletion_page_limit");
}
async function fences(sdk, owner) {
  if (!email(owner)) throw Error("deletion_owner_refused");
  const rows = await pages(entities(sdk).AccountDeletionRequest, { requestor_email: owner });
  return rows.filter((row) => {
    const value = actorFrom(row);
    if (value === null) return false;
    if (!id(value)) throw Error("deletion_fence_invalid");
    return true;
  });
}
async function requireAccountOpen(sdk, owner) {
  const rows = await fences(sdk, owner);
  if (!rows.length) return;
  if (rows.some((row) => row.status !== "completed" || row.deleted_counts?.UserAccessRevoked !== 1 || row.deleted_counts?.ActivityRetirementVerified !== 1)) throw Error("account_deletion_pending");
  const current = await entities(sdk).User.filter({ email: owner }, "id", 2, 0);
  if (!Array.isArray(current) || current.length !== 1 || !id(current[0].id) || current[0].email !== owner || !notDisabled(current[0].disabled) || current[0].is_service !== false || current[0].role !== "user" || rows.some((row) => actorFrom(row) === current[0].id)) throw Error("account_removed");
}
var targets = Object.freeze([
  ["UserProfile", "customer_email"],
  ["NotificationPreference", "customer_email"],
  ["PushSubscription", "customer_email"],
  ["Notification", "customer_email"],
  ["UserPoints", "customer_email"],
  ["LoyaltyTransaction", "customer_email"],
  ["LoyaltyMember", "email"]
]);

// joined:base44/shared/nativeAccountWriteProtection/eligible-writer-protection.mjs
var ELIGIBLE_WRITER_KEYS = Object.freeze({
  UserProfile: "customer_email",
  NotificationPreference: "customer_email",
  Notification: "customer_email",
  UserPoints: "customer_email",
  LoyaltyTransaction: "customer_email",
  LoyaltyMember: "email"
});
var validID = (v) => typeof v === "string" && /^[A-Za-z0-9._:-]{1,180}$/.test(v);
var email2 = (v) => typeof v === "string" && v === v.trim().toLowerCase() && v.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
var refused = () => Error("eligible_write_deletion_protection_refused");
var plain = (v) => v && typeof v === "object" && Object.prototype.toString.call(v) === "[object Object]";
var stable = (v) => JSON.stringify(v, (_, x) => plain(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);
function owners(entity, row) {
  const primary = row?.[ELIGIBLE_WRITER_KEYS[entity]];
  if (!email2(primary)) throw refused();
  const result = [primary];
  if (entity === "UserProfile" && row.contact_email != null && row.contact_email !== "") {
    if (!email2(row.contact_email)) throw refused();
    result.push(row.contact_email);
  }
  return [...new Set(result)].sort();
}
async function epoch(sdk, owner, requireOpen = true) {
  if (requireOpen) await requireAccountOpen(sdk, owner);
  const seen = /* @__PURE__ */ new Set(), rows = [];
  for (let page = 0; page < 100; page++) {
    const part = await sdk.asServiceRole.entities.AccountDeletionRequest.filter({ requestor_email: owner }, "id", 100, page * 100);
    if (!Array.isArray(part) || part.length > 100) throw refused();
    for (const r of part) {
      if (!validID(r?.id) || r.requestor_email !== owner || seen.has(r.id)) throw refused();
      seen.add(r.id);
      if (typeof r.source === "string" && r.source.startsWith(ACCOUNT_DELETION_SOURCE_PREFIX)) rows.push([r.id, r.source, r.status, r.deleted_counts ?? null]);
    }
    if (part.length < 100) {
      if (requireOpen) await requireAccountOpen(sdk, owner);
      return stable(rows);
    }
  }
  throw refused();
}
async function snapshot(sdk, list2, requireOpen = true) {
  return Promise.all(list2.map(async (owner) => [owner, await epoch(sdk, owner, requireOpen)]));
}
async function exact(api, id6, key, owner) {
  if (!validID(id6)) throw refused();
  const rows = await api.filter({ id: id6 }, "id", 2, 0);
  if (!Array.isArray(rows) || rows.length > 1) throw refused();
  if (!rows.length) return null;
  if (rows[0]?.id !== id6 || owner !== void 0 && rows[0][key] !== owner) throw refused();
  return rows[0];
}
async function guarded(sdk, entity, api, operation, args) {
  const key = ELIGIBLE_WRITER_KEYS[entity];
  let row, patch, id6, before, list2;
  let deletionCrossed = false;
  try {
    if (operation === "create") {
      [patch] = args;
      if (args.length !== 1 || !plain(patch) || "id" in patch) throw refused();
      row = patch;
    } else {
      [id6, patch] = args;
      if (args.length !== 2 || !plain(patch) || "id" in patch) throw refused();
      const existing = await exact(api, id6, key);
      if (!existing) throw refused();
      if (key in patch && patch[key] !== existing[key]) throw refused();
      row = { ...existing, ...patch };
      list2 = [.../* @__PURE__ */ new Set([...owners(entity, existing), ...owners(entity, row)])].sort();
    }
    list2 ??= owners(entity, row);
    before = await snapshot(sdk, list2);
  } catch {
    throw refused();
  }
  let result;
  try {
    result = await api[operation](...args);
  } catch {
    throw refused();
  }
  try {
    const actual = await exact(api, result?.id ?? id6, key, row[key]);
    if (!actual || Object.entries(patch).some(([k, v]) => stable(actual[k]) !== stable(v))) throw refused();
    deletionCrossed = stable(await snapshot(sdk, list2, false)) !== stable(before);
    if (deletionCrossed) throw refused();
    await snapshot(sdk, list2);
    return result;
  } catch {
    if (!deletionCrossed) {
      try {
        deletionCrossed = stable(await snapshot(sdk, list2, false)) !== stable(before);
      } catch {
        throw refused();
      }
    }
    if (!deletionCrossed) throw refused();
    try {
      const actual = await exact(api, result?.id ?? id6, key, row[key]);
      if (actual && Object.entries(patch).every(([k, v]) => stable(actual[k]) === stable(v))) {
        await api.delete(actual.id);
        if (await exact(api, actual.id, key, row[key])) throw refused();
      }
    } catch {
      throw refused();
    }
    throw refused();
  }
}
function protectEligibleWriters(sdk) {
  const cache = /* @__PURE__ */ new WeakMap();
  const entitySet = (entities2) => new Proxy(entities2, { get(target, name) {
    const entity = Reflect.get(target, name);
    if (!Object.hasOwn(ELIGIBLE_WRITER_KEYS, name)) return entity;
    if (!entity || typeof entity !== "object") throw refused();
    if (cache.has(entity)) return cache.get(entity);
    const proxy = new Proxy(entity, { get(api, method) {
      if (["create", "update"].includes(method)) return (...args) => guarded(sdk, name, api, method, args);
      if (["bulkCreate", "bulkUpdate", "upsert", "updateMany", "createMany", "importEntities"].includes(method)) return async () => {
        throw refused();
      };
      const value = Reflect.get(api, method);
      return typeof value === "function" ? value.bind(api) : value;
    } });
    cache.set(entity, proxy);
    return proxy;
  } });
  let service;
  const serviceView = () => service ??= new Proxy(sdk.asServiceRole, { get(target, name) {
    const value = Reflect.get(target, name);
    return name === "entities" ? entitySet(value) : typeof value === "function" ? value.bind(target) : value;
  } });
  const auth = new Proxy(sdk.auth, { get(target, name) {
    const value = Reflect.get(target, name);
    if (name === "updateMe") return async (...args) => {
      try {
        const actor = await target.me();
        if (!validID(actor?.id) || !email2(actor.email)) throw refused();
        const before = await snapshot(sdk, [actor.email]);
        const row = await sdk.asServiceRole.entities.User.filter({ id: actor.id }, "id", 2, 0);
        if (!Array.isArray(row) || row.length !== 1 || row[0].id !== actor.id || row[0].email !== actor.email) throw refused();
        await snapshot(sdk, [actor.email]);
        const result = await value.apply(target, args);
        if (stable(before) !== stable(await snapshot(sdk, [actor.email]))) throw refused();
        return result;
      } catch {
        throw refused();
      }
    };
    return typeof value === "function" ? value.bind(target) : value;
  } });
  return new Proxy(sdk, { get(target, name) {
    if (name === "asServiceRole") return serviceView();
    if (name === "auth") return auth;
    const value = Reflect.get(target, name);
    return name === "entities" ? entitySet(value) : typeof value === "function" ? value.bind(target) : value;
  } });
}

// joined:base44/shared/nativeAccountWriteProtection/eligible-conditional-protection.mjs
var keys = Object.freeze({ UserPoints: "customer_email", LoyaltyMember: "email" });
var plain2 = (v) => v && Object.prototype.toString.call(v) === "[object Object]";
var stable2 = (v) => JSON.stringify(v, (_, x) => plain2(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x);
var fail = () => Error("conditional_deletion_protection_refused");
async function epoch2(sdk, owner, open = true) {
  if (open) await requireAccountOpen(sdk, owner);
  const all = [], seen = /* @__PURE__ */ new Set();
  for (let skip = 0; skip < 1e4; skip += 100) {
    const rows = await sdk.asServiceRole.entities.AccountDeletionRequest.filter({ requestor_email: owner }, "id", 100, skip);
    if (!Array.isArray(rows) || rows.length > 100) throw fail();
    for (const row of rows) {
      if (typeof row?.id !== "string" || !row.id || row.requestor_email !== owner || seen.has(row.id)) throw fail();
      seen.add(row.id);
      if (typeof row.source === "string" && row.source.startsWith(ACCOUNT_DELETION_SOURCE_PREFIX)) all.push([row.id, row.source, row.status, row.deleted_counts ?? null]);
    }
    if (rows.length < 100) {
      if (open) await requireAccountOpen(sdk, owner);
      return stable2(all);
    }
  }
  throw fail();
}
async function read(api, id6, key, owner) {
  const rows = await api.filter({ id: id6 }, "id", 2, 0);
  if (!Array.isArray(rows) || rows.length > 1 || rows[0] && (rows[0].id !== id6 || rows[0][key] !== owner)) throw fail();
  return rows[0] ?? null;
}
function validate(entity, args) {
  const key = keys[entity], [query, update] = args;
  if (args.length !== 2 || !plain2(query) || !plain2(update) || Object.keys(update).join(",") !== "$set" || !plain2(update.$set) || typeof query.id !== "string" || !/^[A-Za-z0-9._:-]{1,180}$/.test(query.id) || typeof query[key] !== "string" || query[key] !== query[key].trim().toLowerCase() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(query[key]) || Object.keys(query).some((k) => !["id", key, "points_ledger_revision", "$or"].includes(k)) || Object.keys(update.$set).some((k) => k === "id" || k === key || k.startsWith("$") || k.includes("."))) throw fail();
  if ("$or" in query) {
    if ("points_ledger_revision" in query || stable2(query.$or) !== stable2([{ points_ledger_revision: { $exists: false } }, { points_ledger_revision: 0 }])) throw fail();
  } else if (!Number.isSafeInteger(query.points_ledger_revision) || query.points_ledger_revision < 0) throw fail();
  if (!Number.isSafeInteger(update.$set.points_ledger_revision) || update.$set.points_ledger_revision < 0) throw fail();
  return { key, query, patch: update.$set, owner: query[key] };
}
async function conditional(sdk, entity, api, args) {
  let scope, before;
  try {
    scope = validate(entity, args);
    before = await epoch2(sdk, scope.owner);
    if (!await read(api, scope.query.id, scope.key, scope.owner)) throw fail();
    if (await epoch2(sdk, scope.owner) !== before) throw fail();
  } catch {
    throw fail();
  }
  const { query, patch, key, owner } = scope;
  let result, changed = false;
  try {
    result = await api.updateMany(...args);
  } catch {
    throw fail();
  }
  try {
    if (!result || result.success !== true || result.has_more !== false || ![0, 1].includes(result.updated)) throw fail();
    changed = await epoch2(sdk, owner, false) !== before;
    if (changed) throw fail();
    await epoch2(sdk, owner);
    if (result.updated === 1) {
      const row = await read(api, query.id, key, owner);
      if (!row || Object.entries(patch).some(([k, v]) => stable2(row[k]) !== stable2(v))) throw fail();
    }
    if (await epoch2(sdk, owner) !== before) throw fail();
    return result;
  } catch {
    if (!changed) try {
      changed = await epoch2(sdk, owner, false) !== before;
    } catch {
      throw fail();
    }
    if (changed && result?.success === true && result.updated === 1) {
      const row = await read(api, query.id, key, owner);
      if (row && Object.entries(patch).every(([k, v]) => stable2(row[k]) === stable2(v))) {
        await api.delete(query.id);
        if (await read(api, query.id, key, owner)) throw fail();
      }
    }
    throw fail();
  }
}
function protectCurrentEligibleWriters(sdk) {
  const protectedSDK = protectEligibleWriters(sdk);
  const entities2 = (wrapped, raw) => new Proxy(wrapped, { get(target, name) {
    const value = Reflect.get(target, name);
    if (!Object.hasOwn(keys, name)) return value;
    return new Proxy(value, { get(api, method) {
      return method === "updateMany" ? (...args) => conditional(sdk, name, raw[name], args) : Reflect.get(api, method);
    } });
  } });
  let service;
  return new Proxy(protectedSDK, { get(target, name) {
    if (name === "asServiceRole") return service ??= new Proxy(target.asServiceRole, { get(t, k) {
      return k === "entities" ? entities2(t.entities, sdk.asServiceRole.entities) : Reflect.get(t, k);
    } });
    if (name === "entities") return entities2(target.entities, sdk.entities);
    return Reflect.get(target, name);
  } });
}
var withCurrentEligibleWriterProtection = (factory) => (...args) => protectCurrentEligibleWriters(factory(...args));

// joined:base44/shared/nativeRouteOrigin.js
var NATIVE_ROUTE_ORIGIN = "nuvira-ios-v3-route-v1";
var own2 = (x, k) => x != null && Object.hasOwn(x, k);
var check = (x) => {
  if (!x) throw Error("native_route_origin_unconfirmed");
};
var stable3 = (x) => Array.isArray(x) ? x.map(stable3) : x && typeof x === "object" ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, stable3(x[k])])) : x;
var same = (a, b) => JSON.stringify(stable3(a)) === JSON.stringify(stable3(b));
function nativeRouteRequested(body2) {
  if (!own2(body2, "native_route_origin")) return false;
  check(body2.native_route_origin === NATIVE_ROUTE_ORIGIN && body2.guest_checkout === false && ["prepare_route_review", "read_paid_checkout_recovery", "resume_paid_checkout"].includes(body2.mode));
  if (body2.mode !== "prepare_route_review") return false;
  check(body2.customer_acknowledged_hold === true);
  return true;
}
function isNativeRouteEvent(event) {
  return event?.type === "payment_intent.succeeded" && Boolean(event.data?.object?.metadata?.route_review_request) && event.data.object.metadata.native_route_origin === NATIVE_ROUTE_ORIGIN;
}
function hasNativeRouteOrigin(p) {
  return own2(p?.provider?.metadata, "native_route_origin") || own2(p?.order?.route_review, "native_origin") || own2(p?.data?.route_review, "native_origin");
}
function assertNativeRouteOrigin(p, event = null) {
  const { provider: pi, order: o, context: c, data: d, dar: a } = p ?? {};
  const m = pi?.metadata;
  check(pi?.livemode === true && m?.native_route_origin === NATIVE_ROUTE_ORIGIN && m.checkout_mode === "account" && m.is_test_order !== "true" && m.internal_sandbox_checkout !== "true" && o?.route_review?.native_origin === NATIVE_ROUTE_ORIGIN && d?.route_review?.native_origin === NATIVE_ROUTE_ORIGIN && same(o.route_review, d.route_review) && o.guest_checkout === false && d.guest_checkout === false && typeof d.customer_app_user_id === "string" && d.customer_app_user_id.length > 0 && o.customer_app_user_id === d.customer_app_user_id && o.stripe_payment_intent_id === pi.id && c?.stripe_session_id === pi.id && o.customer_email === m.customer_email && d.customer_email === m.customer_email && c.customer_email === m.customer_email && o.order_number === m.order_number && d.order_number === m.order_number && c.order_number === m.order_number && /^[a-f0-9]{64}$/.test(m.checkout_context_hash ?? "") && o.checkout_context_hash === m.checkout_context_hash && d.checkout_context_hash === m.checkout_context_hash && d.route_review.request_number === m.route_review_request);
  if (a) check(a.order_id === o.id && a.checkout_provider_id === pi.id && a.checkout_context_hash === m.checkout_context_hash && a.request_number === m.route_review_request);
  if (event) {
    const ep = event.data?.object;
    check(isNativeRouteEvent(event) && event.livemode === true && ep?.livemode === true && ep.id === pi.id && [
      "native_route_origin",
      "route_review_request",
      "checkout_context_hash",
      "customer_email",
      "order_number",
      "checkout_mode",
      "checkout_version"
    ].every((k) => ep.metadata[k] === m[k]));
  }
  return p;
}
function assertNativeRouteOriginIfPresent(p) {
  if (hasNativeRouteOrigin(p)) assertNativeRouteOrigin(p);
  return p;
}

// joined:base44/shared/nativeRouteCheckpointStore.js
var check2 = (x) => {
  if (!x) throw Error("native_route_checkpoint_storage_unconfirmed");
};
var withoutState = (data) => {
  const c = structuredClone(data);
  delete c.native_route_postpayment;
  return c;
};
function nativeRouteStoredProof(proof3) {
  if (!hasNativeRouteOrigin(proof3)) return proof3;
  assertNativeRouteOrigin(proof3);
  const raw = proof3.context.checkout_data;
  check2(raw && Object.hasOwn(raw, "native_route_postpayment") && (raw.native_route_postpayment === null || raw.native_route_postpayment && typeof raw.native_route_postpayment === "object" && !Array.isArray(raw.native_route_postpayment)));
  const data = withoutState(raw);
  return {
    ...proof3,
    data,
    context: { ...proof3.context, checkout_data: data },
    order: { ...proof3.order, native_route_postpayment: structuredClone(raw.native_route_postpayment) }
  };
}

// joined:base44/shared/routePostPayment.js
var ROUTE_POSTPAYMENT_STEPS = Object.freeze([
  "loyalty",
  "native_operations",
  "shopify_mirror",
  "bag_return",
  "referral",
  "email",
  "sms",
  "admin_notice",
  "in_app_notice",
  "meta_measurement",
  "google_measurement"
]);
var copy = structuredClone;
function newRoutePostPaymentField() {
  return { native_route_postpayment: null };
}

// joined:base44/shared/operationalRoutePaid.js
function newOperationalRoutePaidFields() {
  return {
    reward_settlement: null,
    is_abandoned_checkout: false,
    abandoned_checkout: false,
    do_not_recover: false,
    canceled_at: null,
    amount_refunded: 0,
    refund_amount: 0,
    refund_status: "none",
    refund_review_required: false,
    refund_review_status: "none",
    refund_processing: null,
    refund_processing_revision: 0,
    stripe_refund_id: null,
    refunded_at: null,
    refund_event_id: null,
    refund_type: null,
    deleted_at: null,
    internal_sandbox_checkout: false,
    stripe_subscription_id: null
  };
}
var copy2 = structuredClone;

// joined:base44/functions/createPaymentIntent/entry.ts
import { createClientFromRequest as nuviraRawGuardedFactory1 } from "npm:@base44/sdk@0.8.52";
import Stripe from "npm:stripe@14.21.0";

// joined:base44/functions/createPaymentIntent/firstOrderEligibility.js
function firstOrderOfferIsConfigured(discount) {
  if (discount?.first_order_only !== true) return true;
  const end = String(discount.ends_at ?? "").trim();
  return discount.once_per_customer === true && (!end || Number.isFinite(Date.parse(end)));
}
function normalizedEmail(value) {
  return String(value || "").trim().toLowerCase();
}
function testPurchase(row) {
  return row?.is_test_order === true || row?.is_test === true || row?.test === true || row?.is_sandbox === true || /^(?:NV-SBX-|G\d+-TEST-)/i.test(String(row?.order_number || row?.shopify_order_number || row?.created_order_number || ""));
}
function pointOfSalePurchase(row) {
  if (!row) return false;
  const values = [
    row.source_channel,
    row.source_type,
    row.order_type,
    row.fulfillment_method,
    row.fulfillment_type,
    row.native_source
  ].map((value) => String(value || "").trim().toLowerCase());
  const tags = Array.isArray(row.tags) ? row.tags.map((value) => String(value || "").trim().toLowerCase()) : String(row.tags || "").split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  return row.is_pos_order === true || values.some((value) => value === "pos" || value === "shopify_pos") || tags.some((value) => ["pos", "pos_sale", "event_pos", "event_sale", "shopify_pos"].includes(value));
}
function hasPaidPurchaseEvidence(row) {
  if (!row || testPurchase(row) || pointOfSalePurchase(row)) return false;
  const states2 = [row.payment_status, row.financial_status, row.refund_status].map((value) => String(value || "").trim().toLowerCase());
  return row.payment_captured === true || states2.some((value) => ["paid", "captured", "partially_refunded", "fully_refunded", "refunded"].includes(value)) || String(row.status || "").toLowerCase() === "captured" || String(row.stripe_authorization_status || "").toLowerCase() === "succeeded";
}
async function priorPurchaseForEmail(entity, email6) {
  const escaped2 = email6.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const query = { customer_email: { $regex: `^\\s*${escaped2}\\s*$`, $options: "i" } };
  const pageSize = 200;
  const seen = /* @__PURE__ */ new Set();
  for (let skip = 0; skip < 1e4; skip += pageSize) {
    const rows = await entity.filter(query, "-created_date", pageSize, skip);
    if (!Array.isArray(rows)) throw new Error("invalid_purchase_history_response");
    for (const row of rows) {
      if (normalizedEmail(row?.customer_email) !== email6) throw new Error("purchase_history_identity_mismatch");
      if (hasPaidPurchaseEvidence(row)) return true;
      if (row?.id) {
        if (seen.has(row.id)) throw new Error("purchase_history_pagination_repeated");
        seen.add(row.id);
      }
    }
    if (rows.length < pageSize) return false;
  }
  throw new Error("purchase_history_limit_reached");
}
async function firstOrderEligibilityBlock(base44, promotion, customerEmail, accountEmail = null) {
  if (!promotion?.code || promotion.first_order_only !== true) return null;
  const email6 = normalizedEmail(customerEmail);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email6)) {
    return Response.json({
      ok: false,
      error_code: "CUSTOMER_EMAIL_REQUIRED",
      error: "Enter a valid email before applying this offer."
    }, { status: 400 });
  }
  const emails = [...new Set([email6, normalizedEmail(accountEmail)].filter(Boolean))];
  try {
    for (const identity2 of emails) {
      for (const name of ["Order", "ShopifyOrder", "DeliveryApprovalRequest"]) {
        if (await priorPurchaseForEmail(base44.asServiceRole.entities[name], identity2)) {
          return Response.json({
            ok: false,
            error_code: "FIRST_ORDER_OFFER_NOT_ELIGIBLE",
            error: "This first-online-order offer is not available for this checkout. Remove it to continue."
          }, { status: 409 });
        }
      }
    }
    return null;
  } catch {
    return Response.json({
      ok: false,
      error_code: "FIRST_ORDER_CHECK_UNAVAILABLE",
      error: "We could not verify this offer right now. Try again or remove the code to continue."
    }, { status: 503 });
  }
}
function firstOrderStackingBlock(promotion, discounts = [], checkout = {}) {
  if (promotion?.first_order_only !== true) return null;
  const selectedReward = Boolean(checkout.active_reward) || Number(checkout.points_used || 0) > 0 || Array.isArray(checkout.items) && checkout.items.some((item) => item?.isFreeReward === true || item?.isBirthdayReward === true || Boolean(item?.birthday_product_id) || String(item?.product_id || item?.id || "") === "__birthday_reward__" || String(item?.product_id || item?.id || "").startsWith("__free_reward_"));
  if (!selectedReward && !discounts.some((value) => Number(value || 0) > 0)) return null;
  return Response.json({
    ok: false,
    error_code: "FIRST_ORDER_OFFER_NOT_COMBINABLE",
    error: "Use this first-online-order offer without other discounts or rewards."
  }, { status: 400 });
}

// joined:base44/functions/createPaymentIntent/checkoutCompositionPolicy.js
var COMPOSITION_PROGRAM_VERSION = "2026-08-09.v2";
var FIXED_TRIO_ID = "69d490ce699b5f1ac4dde498";
var aliases = Object.freeze({
  "re-nu": Object.freeze({ id: "69d490ce699b5f1ac4dde496", name: "RE-NU" }),
  oasis: Object.freeze({ id: "69d490ce699b5f1ac4dde497", name: "OASIS" }),
  aura: Object.freeze({ id: "69d490ce699b5f1ac4dde495", name: "AURA" })
});
var trio = Object.freeze(["re-nu", "oasis", "aura"]);
var linkKeys = Object.freeze(["program_addon_for", "program_addon_days", "program_addon_schedule_version"]);
var codeMessage = "Please review this bundle or program and its paired shots before checkout.";
var reject = (fail7, code) => fail7(code, codeMessage);
var positive = (value) => Number.isSafeInteger(value) && value > 0 && value <= 100;
var option = (key, days) => ["radiance", "hydration", "reset"].includes(key) && [2, 3].includes(days) && (key !== "reset" || days === 3);
var hasProgramAddonFields = (item) => item && typeof item === "object" && linkKeys.some((key) => Object.hasOwn(item, key));
function assertCanonicalCatalogRole(product, fail7) {
  if (product?.id === FIXED_TRIO_ID && product.category !== "bundle") {
    reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
  }
}
function storedRows(rows, count, fail7) {
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 100) reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
  const seen = /* @__PURE__ */ new Set();
  const result = rows.map((row) => {
    if (!row || typeof row !== "object" || Array.isArray(row) || typeof row.product_id !== "string" || !/^[A-Za-z0-9._:-]{1,120}$/.test(row.product_id) || seen.has(row.product_id) || typeof row.product_name !== "string" || !row.product_name.trim() || row.product_name.length > 120 || !positive(row.quantity)) reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
    seen.add(row.product_id);
    return { product_id: row.product_id, product_name: row.product_name.trim(), quantity: row.quantity };
  });
  if (result.reduce((sum, row) => sum + row.quantity, 0) !== count) reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
  return result;
}
function constituentID(id6, products) {
  return products.has(id6) ? id6 : Object.hasOwn(aliases, id6) ? aliases[id6].id : id6;
}
function availableComponents(rows, products, fail7) {
  const seen = /* @__PURE__ */ new Set();
  return rows.map((row) => {
    const id6 = constituentID(row.product_id, products);
    const product = products.get(id6);
    if (seen.has(id6) || !product || product.id !== id6 || product.is_available !== true || product.category !== "juice" || typeof product.title !== "string" || !product.title.trim()) {
      reject(fail7, "BUNDLE_COMPONENT_UNAVAILABLE");
    }
    seen.add(id6);
    return { id: id6, quantity: row.quantity, product };
  });
}
function sameQuantities(actual, expected) {
  return actual.length === expected.length && expected.every((row) => actual.some((value) => value.id === row.id && value.quantity === row.quantity));
}
function programRecipe(product, count, fail7) {
  const key = product.program_key, days = product.program_days;
  if (product.is_program !== true || !option(key, days) || product.product_id !== `program_${key}_${days}day` || product.program_schedule_version !== COMPOSITION_PROGRAM_VERSION || count !== days * 4) {
    reject(fail7, "PROGRAM_COMPOSITION_UNAVAILABLE");
  }
  const main = key === "radiance" ? "aura" : key === "hydration" ? "oasis" : "re-nu";
  const other = key === "hydration" ? "aura" : "oasis";
  return [main, other].map((id6, index) => ({
    product_id: id6,
    product_name: aliases[id6].name,
    quantity: days * (index === 0 ? 3 : 1)
  }));
}
function canonicalCheckoutBundle(product, count, products, isProgram, requested, fail7) {
  if (!(products instanceof Map) || !positive(count)) reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
  const fixed = product.id === FIXED_TRIO_ID;
  if (fixed && (product.category !== "bundle" || product.is_available !== true || count !== 3)) {
    reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
  }
  const expected = fixed ? trio.map((id6) => ({ product_id: id6, product_name: aliases[id6].name, quantity: 1 })) : isProgram ? programRecipe(product, count, fail7) : null;
  const stored = product.bundle_composition;
  if (!expected && (stored === void 0 || stored === null)) reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
  const rows = expected || storedRows(stored, count, fail7);
  const components = availableComponents(rows, products, fail7);
  if (expected) {
    if (components.some((row, index) => row.id !== aliases[expected[index].product_id].id)) {
      reject(fail7, "BUNDLE_COMPONENT_UNAVAILABLE");
    }
    if (stored !== void 0 && stored !== null) {
      const existingRows = storedRows(stored, count, fail7);
      const existing = availableComponents(existingRows, products, fail7);
      if (!sameQuantities(existing, components) || existingRows.some((row, index) => {
        const canonical = expected.find((value) => aliases[value.product_id].id === existing[index].id);
        return row.product_name !== canonical?.product_name;
      })) reject(fail7, "BUNDLE_COMPOSITION_UNAVAILABLE");
    }
    return { bundle_composition: rows.map((row) => ({ ...row })) };
  }
  if (requested && Object.hasOwn(requested, "bundle_composition")) {
    const choices = requested.bundle_composition;
    if (!Array.isArray(choices) || choices.length !== rows.length || choices.some((row) => !row || typeof row.product_id !== "string" || !positive(row.quantity))) {
      reject(fail7, "BUNDLE_SELECTION_UNSUPPORTED");
    }
    const selected = choices.map((row) => ({ id: constituentID(row.product_id, products), quantity: row.quantity }));
    if (new Set(selected.map((row) => row.id)).size !== selected.length || !sameQuantities(selected, components)) {
      reject(fail7, "BUNDLE_SELECTION_UNSUPPORTED");
    }
  }
  return { bundle_composition: rows.map((row, index) => ({
    ...row,
    product_name: components[index].product.title.trim()
  })) };
}
function validateCheckoutPairings(lines2, requested, fail7) {
  if (!Array.isArray(lines2) || !Array.isArray(requested) || lines2.length !== requested.length || !lines2.length || lines2.length > 50) reject(fail7, "INVALID_ORDER_ITEMS");
  const parents = /* @__PURE__ */ new Map();
  for (const line of lines2) {
    if (line.is_program !== true) continue;
    const key = line.program_key, days = line.program_days;
    if (!option(key, days) || line.product_id !== `program_${key}_${days}day` || line.category !== "bundle" || line.program_schedule_version !== COMPOSITION_PROGRAM_VERSION || line.bottles_per_unit !== days * 4 || !positive(line.quantity) || line.isFreeReward || line.reward_id || line.isBirthdayReward || line.birthday_product_id) {
      reject(fail7, "PROGRAM_COMPOSITION_UNAVAILABLE");
    }
    const identity2 = `${key}:${days}`;
    parents.set(identity2, (parents.get(identity2) || 0) + days * line.quantity);
  }
  const totals = /* @__PURE__ */ new Map();
  return lines2.map((line, index) => {
    const input = requested[index];
    if (!hasProgramAddonFields(input)) {
      if (hasProgramAddonFields(line)) reject(fail7, "PROGRAM_ADDON_INVALID");
      return line;
    }
    const key = input.program_addon_for, days = input.program_addon_days;
    if (!Object.hasOwn(input, "program_addon_for") || !Object.hasOwn(input, "program_addon_days") || typeof key !== "string" || !Number.isSafeInteger(days) || !option(key, days) || Object.hasOwn(input, "program_addon_schedule_version") && input.program_addon_schedule_version !== COMPOSITION_PROGRAM_VERSION || line.category !== "shot" || line.is_program || !positive(line.quantity) || line.isFreeReward || line.reward_id || line.isBirthdayReward || line.birthday_product_id) {
      reject(fail7, "PROGRAM_ADDON_INVALID");
    }
    const identity2 = `${key}:${days}`;
    if (!parents.has(identity2)) reject(fail7, "PROGRAM_ADDON_PARENT_REQUIRED");
    const total = (totals.get(identity2) || 0) + line.quantity;
    if (!Number.isSafeInteger(total) || total > parents.get(identity2)) reject(fail7, "PROGRAM_ADDON_LIMIT_EXCEEDED");
    totals.set(identity2, total);
    return {
      ...line,
      program_addon_for: key,
      program_addon_days: days,
      program_addon_schedule_version: COMPOSITION_PROGRAM_VERSION
    };
  });
}

// joined:base44/shared/birthdayEntitlement.js
var BIRTHDAY_ENTITLEMENT_REVISION = "2026-09-08.birthday-entitlement-v1";
var BIRTHDAY_TIME_ZONE = "America/Chicago";
var BirthdayEntitlementError = class extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
};
var fail2 = (code) => {
  throw new BirthdayEntitlementError(code);
};
var DAY = 864e5;
var id2 = (value) => typeof value === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(value);
var timestamp = (value) => typeof value === "string" && /^\d{4}-\d\d-\d\dT(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,6})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value) && day(value.slice(0, 10)) !== null && Number.isFinite(Date.parse(value));
function day(value) {
  if (typeof value !== "string" || !/^\d{4}-\d\d-\d\d$/.test(value)) return null;
  const ms = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value ? ms / DAY : null;
}
var dayText = (value) => new Date(value * DAY).toISOString().slice(0, 10);
function localDay(value) {
  if (typeof value !== "number" && !timestamp(value) || value === null) return null;
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return null;
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
    timeZone: BIRTHDAY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date).map((part) => [part.type, part.value]));
  return day(`${parts.year}-${parts.month}-${parts.day}`);
}
function anniversary(year, monthDay) {
  return day(`${year}-${monthDay}`) ?? (monthDay === "02-29" ? day(`${year}-03-01`) : null);
}
function birthdayWindow({ birthday, signupDate, now = Date.now() }) {
  if (!birthday) return { eligible: false, status: "birthday_missing" };
  const birthDay = day(birthday);
  const today = localDay(now);
  const signup = timestamp(signupDate) ? localDay(signupDate) : null;
  if (birthDay === null || today === null || signup === null || birthDay > today || signup > today) {
    return { eligible: false, status: "birthday_verification_required" };
  }
  const monthDay = birthday.slice(5);
  const year = Number(dayText(today).slice(0, 4));
  for (const cycleYear of [year, year - 1]) {
    const start = anniversary(cycleYear, monthDay);
    if (start !== null && start > signup && today >= start && today <= start + 30) {
      return {
        eligible: true,
        status: "available",
        cycle_year: cycleYear,
        month_day: monthDay,
        window_start: dayText(start),
        window_end: dayText(start + 30)
      };
    }
  }
  return { eligible: false, status: "outside_birthday_window" };
}
function assertBirthdayWindow(request) {
  const start = Number.isInteger(request?.cycle_year) && request.cycle_year >= 1900 && request.cycle_year <= 9998 && typeof request.month_day === "string" && day(`2000-${request.month_day}`) !== null ? anniversary(request.cycle_year, request.month_day) : null;
  if (start === null || request.window_start !== dayText(start) || request.window_end !== dayText(start + 30)) {
    fail2("invalid_birthday_window");
  }
}
function birthdayReservationBinding(request) {
  assertBirthdayWindow(request);
  const noPayment = Boolean(request?.checkout_session_id);
  if (!/^birthday:[a-f0-9]{64}$/.test(request?.reservation_id || "") || !/^[a-f0-9]{64}$/.test(request?.context_hash || "") || !id2(request?.customer_app_user_id) || !id2(request?.product_id) || request.product_id.startsWith("__") || !Number.isSafeInteger(request?.retail_value_cents) || request.retail_value_cents <= 0 || (noPayment ? !/^cs_[A-Za-z0-9_]+$/.test(request.checkout_session_id) || Boolean(request.payment_intent_id) : !/^pi_[A-Za-z0-9_]+$/.test(request?.payment_intent_id || ""))) {
    fail2("invalid_birthday_reservation");
  }
  return Object.fromEntries([
    "reservation_id",
    "context_hash",
    "customer_app_user_id",
    "product_id",
    "retail_value_cents",
    noPayment ? "checkout_session_id" : "payment_intent_id",
    "cycle_year",
    "month_day",
    "window_start",
    "window_end"
  ].map((key) => [key, request[key]]));
}
function birthdayReservationState(account2) {
  const holds = account2.birthday_reservations === void 0 ? [] : account2.birthday_reservations;
  if (!Array.isArray(holds)) fail2("invalid_birthday_reservations");
  const ids = /* @__PURE__ */ new Set();
  const payments = /* @__PURE__ */ new Set();
  const activeCycles = /* @__PURE__ */ new Set();
  let owner;
  let monthDay;
  for (const hold of holds) {
    birthdayReservationBinding(hold);
    if (!["held", "consumed", "released"].includes(hold.status) || !timestamp(hold.created_at) || (hold.status === "held" ? hold.settled_at != null : !timestamp(hold.settled_at)) || hold.settled_at && Date.parse(hold.settled_at) < Date.parse(hold.created_at) || hold.status !== "released" && (localDay(hold.created_at) < day(hold.window_start) || localDay(hold.created_at) > day(hold.window_end)) || ids.has(hold.reservation_id) || payments.has(hold.checkout_session_id || hold.payment_intent_id) || owner && owner !== hold.customer_app_user_id || monthDay && monthDay !== hold.month_day || hold.status !== "released" && activeCycles.has(hold.cycle_year)) fail2("invalid_birthday_reservations");
    ids.add(hold.reservation_id);
    payments.add(hold.checkout_session_id || hold.payment_intent_id);
    if (hold.status !== "released") activeCycles.add(hold.cycle_year);
    owner = hold.customer_app_user_id;
    monthDay = hold.month_day;
  }
  return { holds, owner, monthDay };
}
function birthdayAvailability(account2, identity2, now = Date.now()) {
  const state = birthdayReservationState(account2);
  if (!id2(identity2?.userId)) return { eligible: false, status: "birthday_verification_required" };
  const window = birthdayWindow({ ...identity2, now });
  if (state.owner && (state.owner !== identity2.userId || state.monthDay !== identity2.birthday?.slice(5))) {
    return { eligible: false, status: "birthday_profile_review_required" };
  }
  if (!window.eligible) return window;
  const current = state.holds.find((hold) => hold.cycle_year === window.cycle_year && hold.status !== "released");
  return current ? { ...window, eligible: false, status: current.status === "consumed" ? "already_redeemed" : "checkout_in_progress" } : window;
}
function sameBinding(hold, request) {
  if (Object.entries(birthdayReservationBinding(request)).some(([key, value]) => hold[key] !== value)) fail2("birthday_reservation_context_conflict");
}
function reserveBirthdayOperation(account2, request, identity2, now = Date.now()) {
  const requested = birthdayReservationBinding(request);
  const state = birthdayReservationState(account2);
  if (identity2?.userId !== requested.customer_app_user_id) fail2("birthday_owner_mismatch");
  const existing = state.holds.find((hold) => hold.reservation_id === requested.reservation_id);
  if (existing) {
    sameBinding(existing, requested);
    if (existing.status === "released") fail2("birthday_reservation_already_released");
    if (!(requested.checkout_session_id ? ["open", "complete"] : ["requires_payment_method", "requires_confirmation", "requires_action", "succeeded"]).includes(request.provider_status)) {
      fail2("birthday_payment_not_reservable");
    }
    return { reservation: existing };
  }
  if (!(requested.checkout_session_id ? ["open"] : ["requires_payment_method", "requires_confirmation", "requires_action"]).includes(request.provider_status)) {
    fail2("birthday_payment_not_reservable");
  }
  const available = birthdayAvailability(account2, identity2, now);
  if (!available.eligible) fail2(available.status);
  for (const field of ["cycle_year", "month_day", "window_start", "window_end"]) {
    if (requested[field] !== available[field]) fail2("birthday_entitlement_changed");
  }
  const reservation = { ...requested, status: "held", created_at: new Date(now).toISOString() };
  return { reservation, patch: { birthday_reservations: [...state.holds, reservation] } };
}
function settleBirthdayOperation(account2, request, now = Date.now()) {
  const requested = birthdayReservationBinding(request);
  if (!(requested.checkout_session_id ? ["complete", "expired"] : ["succeeded", "canceled"]).includes(request.provider_status)) fail2("confirmed_birthday_payment_outcome_required");
  const state = birthdayReservationState(account2);
  const existing = state.holds.find((hold) => hold.reservation_id === requested.reservation_id);
  const status = ["succeeded", "complete"].includes(request.provider_status) && !(requested.checkout_session_id && request.route_review_outcome === "released") ? "consumed" : "released";
  const settledAt = new Date(now).toISOString();
  if (!existing) {
    if (status !== "released") fail2("birthday_reservation_missing");
    const reservation2 = { ...requested, status, created_at: settledAt, settled_at: settledAt };
    return { reservation: reservation2, patch: { birthday_reservations: [...state.holds, reservation2] } };
  }
  sameBinding(existing, requested);
  if (existing.status === status) return { reservation: existing };
  if (existing.status !== "held") fail2("birthday_reservation_outcome_conflict");
  const reservation = { ...existing, status, settled_at: settledAt };
  return { reservation, patch: { birthday_reservations: state.holds.map((hold) => hold === existing ? reservation : hold) } };
}

// joined:base44/shared/noPaymentBirthday.js
var NO_PAYMENT_BIRTHDAY_REVISION = "2026-09-09.no-payment-birthday-v1";
var check3 = (value) => {
  if (!value) throw new Error("no_payment_birthday_proof_unconfirmed");
};
var cents = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5 ? Math.round(value * 100) : NaN;
function noPaymentBirthdayMetadata(data) {
  const b = data.birthday_checkout;
  return JSON.stringify({
    revision: NO_PAYMENT_BIRTHDAY_REVISION,
    user: data.customer_app_user_id,
    product: b.product_id,
    cents: b.retail_value_cents,
    year: b.cycle_year,
    day: b.month_day,
    start: b.window_start,
    end: b.window_end
  });
}
function verifiedNoPaymentBirthdayMetadata(meta, sessionId = "cs_proof_shape_only") {
  check3(meta?.checkout_version === "4.0_reward_no_payment" && meta.checkout_mode === "account" && meta.internal_sandbox_checkout !== "true" && meta.is_test_order !== "true" && typeof meta.customer_email === "string" && meta.customer_email.includes("@") && typeof meta.order_number === "string" && meta.order_number && /^(points|credit):[a-f0-9]{64}$/.test(meta.reward_reservation_id || "") && typeof meta.no_payment_birthday === "string" && meta.no_payment_birthday.length <= 500);
  let b;
  try {
    b = JSON.parse(meta.no_payment_birthday);
  } catch {
    check3(false);
  }
  check3(b?.revision === NO_PAYMENT_BIRTHDAY_REVISION);
  return birthdayReservationBinding({
    reservation_id: meta.birthday_reservation_id,
    context_hash: meta.checkout_context_hash,
    customer_app_user_id: b.user,
    product_id: b.product,
    retail_value_cents: b.cents,
    cycle_year: b.year,
    month_day: b.day,
    window_start: b.start,
    window_end: b.end,
    checkout_session_id: sessionId
  });
}
function verifiedNoPaymentBirthdaySnapshot(data, meta) {
  const request = verifiedNoPaymentBirthdayMetadata(meta);
  const points = data?.points_used;
  const credit = cents(data?.credits_discount);
  check3(data?.no_payment_birthday_revision === NO_PAYMENT_BIRTHDAY_REVISION && data.birthday_checkout?.revision === BIRTHDAY_ENTITLEMENT_REVISION && noPaymentBirthdayMetadata(data) === meta.no_payment_birthday && data.birthday_reservation_id === meta.birthday_reservation_id && data.customer_email === meta.customer_email && data.order_number === meta.order_number && data.checkout_context_hash === meta.checkout_context_hash && data.reward_reservation_id === meta.reward_reservation_id && data.customer_app_user_id === request.customer_app_user_id && data.guest_checkout === false && data.internal_sandbox_checkout === false && !data.active_reward && !data.reward_checkout && cents(data.reward_discount ?? 0) === 0 && cents(data.promotion_discount_amount ?? 0) === 0 && cents(data.referral_discount ?? 0) === 0 && data.total === 0 && data.delivery_fee === 0 && cents(data.tax ?? 0) === 0 && cents(data.tax_amount ?? 0) === 0 && Number.isSafeInteger(points) && points >= 0 && data.reward_reservation_points === points && cents(data.points_discount) === points && Number.isSafeInteger(credit) && points + credit > 0 && (points > 0 ? meta.reward_reservation_id.startsWith("points:") && meta.no_payment_points === String(points) && data.points_reservation_revision === "2026-09-08.direct-points-v1" : !meta.no_payment_points) && (credit > 0 ? data.credit_reservation_revision === "2026-09-08.credit-reservation-v1" && /^credit:[a-f0-9]{64}$/.test(data.credit_reservation_id || "") && meta.credit_reservation_id === data.credit_reservation_id && meta.credit_reservation_cents === String(credit) && (points > 0 || meta.reward_reservation_id === data.credit_reservation_id) : !data.credit_reservation_id && !meta.credit_reservation_id) && Array.isArray(data.items) && data.items.length > 0 && data.items.length <= 50);
  let net = 0;
  let gifts = 0;
  for (const item of data.items) {
    check3(typeof item.product_id === "string" && item.product_id && !item.product_id.startsWith("__") && !item.isFreeReward && !item.reward_id && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100);
    if (item.isBirthdayReward || item.birthday_product_id) {
      gifts++;
      check3(item.isBirthdayReward === true && item.birthday_product_id === request.product_id && item.product_id === request.product_id && item.quantity === 1 && item.price === 0 && item.category === "juice" && /^(?:(?:12oz|12floz)(?:\/355ml)?|355ml)$/.test(String(item.size).toLowerCase().replace(/\s+/g, "")) && cents(item.catalog_unit_price) === request.retail_value_cents && cents(item.birthday_discount_amount) === request.retail_value_cents);
    } else check3(cents(item.price) > 0);
    net += cents(item.price) * item.quantity;
  }
  check3(gifts === 1 && Number.isSafeInteger(net) && cents(data.subtotal) === net && cents(data.birthday_discount) === request.retail_value_cents && cents(data.catalog_subtotal) === net + request.retail_value_cents && points + credit + cents(data.subscription_discount ?? 0) === net && cents(data.total_discounts) === net);
  return { points, credit_cents: credit, birthday: request };
}

// joined:base44/shared/noPaymentCredit.js
var NO_PAYMENT_CREDIT_REVISION = "2026-09-09.no-payment-credit-v1";
var check4 = (value) => {
  if (!value) throw new Error("no_payment_credit_context_unconfirmed");
};
var cents2 = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5 ? Math.round(value * 100) : NaN;
var same2 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function verifiedNoPaymentCreditMetadata(meta) {
  if (meta?.birthday_reservation_id) verifiedNoPaymentBirthdayMetadata(meta);
  check4(meta?.checkout_version === "4.0_reward_no_payment" && meta.checkout_mode === "account" && /^credit:[a-f0-9]{64}$/.test(meta.credit_reservation_id || "") && /^[a-f0-9]{64}$/.test(meta.checkout_context_hash || "") && /^[1-9][0-9]*$/.test(meta.credit_reservation_cents || "") && Number.isSafeInteger(Number(meta.credit_reservation_cents)) && /^(reward|points|credit):[a-f0-9]{64}$/.test(meta.reward_reservation_id || "") && (!meta.reward_reservation_id.startsWith("credit:") || meta.reward_reservation_id === meta.credit_reservation_id) && typeof meta.customer_email === "string" && meta.customer_email.includes("@") && typeof meta.order_number === "string" && meta.order_number && meta.is_test_order !== "true" && meta.internal_sandbox_checkout !== "true");
  return Number(meta.credit_reservation_cents);
}
function verifiedNoPaymentCreditSnapshot(data, meta) {
  if (meta?.birthday_reservation_id) return verifiedNoPaymentBirthdaySnapshot(data, meta);
  const credit = verifiedNoPaymentCreditMetadata(meta);
  check4(data?.no_payment_credit_revision === NO_PAYMENT_CREDIT_REVISION && data.credit_reservation_revision === "2026-09-08.credit-reservation-v1" && data.customer_email === meta.customer_email && data.order_number === meta.order_number && data.checkout_context_hash === meta.checkout_context_hash && data.reward_reservation_id === meta.reward_reservation_id && data.credit_reservation_id === meta.credit_reservation_id && cents2(data.credits_discount) === credit && data.total === 0 && data.delivery_fee === 0 && data.guest_checkout === false && data.internal_sandbox_checkout === false && !data.birthday_checkout && !data.birthday_reservation_id && cents2(data.birthday_discount ?? 0) === 0 && cents2(data.tax ?? 0) === 0 && cents2(data.tax_amount ?? 0) === 0 && cents2(data.promotion_discount_amount ?? 0) === 0 && cents2(data.referral_discount ?? 0) === 0 && Number.isSafeInteger(data.points_used) && data.points_used >= 0 && cents2(data.points_discount) === data.points_used && Array.isArray(data.items) && data.items.length > 0 && data.items.length <= 50);
  const tier = data.active_reward;
  if (tier) check4(meta.reward_reservation_id.startsWith("reward:") && data.reward_checkout?.revision === "2026-09-08.reward-checkout-v1" && same2(tier, data.reward_checkout.active_reward) && same2(data.items, data.reward_checkout.items) && Number.isSafeInteger(tier.points_required) && tier.points_required > 0 && data.reward_checkout.points_required === tier.points_required);
  else check4(!data.reward_checkout && cents2(data.reward_discount ?? 0) === 0 && meta.reward_reservation_id.startsWith(data.points_used > 0 ? "points:" : "credit:") && (data.points_used === 0 ? !meta.no_payment_points : meta.no_payment_points === String(data.points_used) && data.points_reservation_revision === "2026-09-08.direct-points-v1"));
  const points = (tier ? tier.points_required : 0) + data.points_used;
  check4(Number.isSafeInteger(points) && data.reward_reservation_points === points);
  let net = 0;
  let earned = 0;
  for (const item of data.items) {
    check4(typeof item.product_id === "string" && item.product_id && !item.product_id.startsWith("__") && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100 && !item.isBirthdayReward && !item.birthday_product_id && Number.isSafeInteger(cents2(item.price)));
    if (item.isFreeReward) {
      check4(tier && item.reward_id === tier.id && item.price === 0 && cents2(item.catalog_unit_price) > 0 && cents2(item.reward_discount_amount) === cents2(item.catalog_unit_price) * item.quantity);
      earned += cents2(item.reward_discount_amount);
    } else check4(!item.reward_id && cents2(item.price) > 0);
    net += cents2(item.price) * item.quantity;
  }
  check4(Number.isSafeInteger(net) && Number.isSafeInteger(earned) && cents2(data.subtotal) === net && cents2(data.reward_discount ?? 0) + cents2(data.subscription_discount ?? 0) + data.points_used + credit === net && cents2(data.total_discounts) === net);
  if (tier) check4(cents2(data.reward_checkout.subtotal) === net && cents2(data.reward_checkout.catalog_subtotal) === net + earned && cents2(data.reward_checkout.reward_item_discount) === earned && cents2(data.reward_checkout.reward_discount) === cents2(data.reward_discount) && cents2(data.reward_checkout.merchandise_total) === net - cents2(data.reward_discount));
  return { points, credit_cents: credit };
}

// joined:base44/shared/routeReview.js
var ROUTE_REVIEW_REVISION = "2026-09-09.route-review-v2";
var check5 = (value, code = "route_review_proof_unconfirmed") => {
  if (!value) throw new Error(code);
};
var same3 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var cents3 = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5 ? Math.round(value * 100) : NaN;
var single = (rows) => {
  check5(Array.isArray(rows) && rows.length === 1 && rows[0]?.id);
  return rows[0];
};
var reference = (value) => /^DAR-[A-F0-9]{24}$/.test(value || "");
var pending = (order) => order.status === "pending_payment" && order.payment_status === "pending" && order.financial_status === "pending" && order.payment_captured === false && !order.reward_settlement;
var oneTime = (row, allowRefunded = false) => !row.is_test_order && !row.internal_sandbox_checkout && !row.stripe_subscription_id && (allowRefunded || !(Number(row.amount_refunded || 0) > 0) && !["refunded", "partially_refunded"].includes(row.payment_status));
async function pricedProof(entities2, provider, allowRefunded = false) {
  const noPayment = /^cs_[A-Za-z0-9_]+$/.test(provider?.id || "");
  const meta = provider?.metadata || {};
  check5(provider?.livemode === true && provider.currency === "usd" && reference(meta.route_review_request) && meta.checkout_mode === "account" && meta.internal_sandbox_checkout !== "true" && meta.is_test_order !== "true" && meta.checkout_version === (noPayment ? "4.0_reward_no_payment" : "3.0_embedded") && /^[a-f0-9]{64}$/.test(meta.checkout_context_hash || ""));
  if (noPayment) check5(provider.mode === "payment" && provider.amount_total === 0 && provider.payment_intent === null && ["open", "complete", "expired"].includes(provider.status) && (provider.status !== "complete" || provider.payment_status === "no_payment_required"));
  else check5(/^pi_[A-Za-z0-9_]+$/.test(provider.id) && provider.capture_method === "manual" && Number.isSafeInteger(provider.amount) && provider.amount >= 50);
  const context2 = single(await entities2.CheckoutSession.filter({ stripe_session_id: provider.id }, void 0, 2));
  const order = single(await entities2.Order.filter({ [noPayment ? "stripe_checkout_session_id" : "stripe_payment_intent_id"]: provider.id }, void 0, 2));
  const data = context2.checkout_data;
  check5(data?.route_review?.revision === ROUTE_REVIEW_REVISION && data.route_review.request_number === meta.route_review_request && data.route_review.customer_acknowledged_hold === true && [order, context2, data].every((row) => row.customer_email === meta.customer_email && row.order_number === meta.order_number) && data.checkout_context_hash === meta.checkout_context_hash && data.guest_checkout === false && oneTime(order, allowRefunded) && oneTime(data) && same3(order.items, data.items) && cents3(order.total) === (noPayment ? 0 : provider.amount) && cents3(data.total) === cents3(order.total) && ["zone_3a_route_review_25_30", "zone_3b_route_review_30_35"].includes(order.delivery_zone_id) && data.route_review.zone_key === order.delivery_zone_id && meta.delivery_zone_key === order.delivery_zone_id && [
    "assigned_delivery_date",
    "assigned_production_day",
    "delivery_window_label",
    "assigned_delivery_window_start",
    "assigned_delivery_window_end",
    "address_line1",
    "address_line2",
    "address_city",
    "address_state",
    "address_postal_code",
    "contact_phone",
    "subtotal",
    "delivery_fee",
    "total_discounts"
  ].every((key) => same3(order[key], data[key])));
  const qualification = cents3(data.route_review.qualification_subtotal);
  check5(qualification >= (data.route_review.zone_key === "zone_3a_route_review_25_30" ? 5999 : 7200));
  return nativeRouteStoredProof(assertNativeRouteOriginIfPresent({ provider, noPayment, meta, order, context: context2, data }));
}
async function readRouteReview(entities2, provider) {
  return readRouteProof(entities2, provider);
}
async function readRouteProof(entities2, provider, allowRefunded = false) {
  const proof3 = await pricedProof(entities2, provider, allowRefunded);
  const dar = single(await entities2.DeliveryApprovalRequest.filter({ request_number: proof3.meta.route_review_request }, void 0, 2));
  check5(dar.checkout_revision === ROUTE_REVIEW_REVISION && dar.customer_email === proof3.order.customer_email && dar.order_id === proof3.order.id && dar.checkout_context_hash === proof3.meta.checkout_context_hash && dar.request_type === "one_time_order" && dar.zone_key === proof3.data.route_review.zone_key && dar.checkout_provider_id === provider.id && dar.customer_acknowledged_hold === true && same3(dar.cart_items, proof3.data.items) && cents3(dar.estimated_total) === cents3(proof3.data.total) && cents3(dar.estimated_delivery_fee) === cents3(proof3.data.delivery_fee) && cents3(dar.catalog_qualification_subtotal) === cents3(proof3.data.route_review.qualification_subtotal));
  return { ...proof3, dar };
}
async function prepareRouteReview({ entities: entities2, stripe: stripe2, providerId }) {
  const noPayment = /^cs_/.test(providerId || "");
  const provider = noPayment ? await stripe2.checkout.sessions.retrieve(providerId) : await stripe2.paymentIntents.retrieve(providerId);
  const proof3 = await pricedProof(entities2, provider);
  check5(provider.id === providerId && pending(proof3.order));
  const { data, meta, order } = proof3;
  const existing = await entities2.DeliveryApprovalRequest.filter({ request_number: meta.route_review_request }, void 0, 2);
  check5(Array.isArray(existing) && existing.length <= 1);
  if (!existing.length) {
    check5(noPayment ? provider.status === "open" : ["requires_payment_method", "requires_confirmation", "requires_action"].includes(provider.status));
    await entities2.DeliveryApprovalRequest.create({
      request_number: meta.route_review_request,
      request_type: "one_time_order",
      checkout_revision: ROUTE_REVIEW_REVISION,
      checkout_provider_id: providerId,
      checkout_context_hash: data.checkout_context_hash,
      order_id: order.id,
      ...noPayment ? { stripe_checkout_session_id: providerId } : { stripe_payment_intent_id: providerId },
      customer_email: data.customer_email,
      customer_name: data.customer_name,
      customer_phone: data.contact_phone,
      delivery_address: data.delivery_address,
      address_line1: data.address_line1,
      address_line2: data.address_line2,
      address_city: data.address_city,
      address_state: data.address_state,
      address_postal_code: data.address_postal_code,
      address_country: "US",
      cart_items: data.items,
      cart_subtotal: data.subtotal,
      catalog_qualification_subtotal: data.route_review.qualification_subtotal,
      discount_eligible_subtotal: data.subtotal - data.total_discounts,
      estimated_delivery_fee: data.delivery_fee,
      estimated_total: data.total,
      zone_key: data.route_review.zone_key,
      zone_type: "route_review",
      zone_name: "Route Review Required",
      estimated_distance_miles: data.route_review.distance_miles,
      customer_acknowledged_hold: true,
      status: "pending_authorization",
      requested_delivery_date: data.assigned_delivery_date,
      requested_production_date: data.assigned_production_day,
      requested_delivery_window: data.delivery_window_label,
      review_revision: 0,
      audit_trail: [{
        action: "checkout_prepared",
        performed_by: data.customer_email,
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        note: "Authoritative checkout saved; awaiting customer confirmation. No payment captured."
      }]
    });
  }
  const confirmed = await readRouteReview(entities2, provider);
  check5(["pending_authorization", "pending_review"].includes(confirmed.dar.status) && !confirmed.dar.review_decision);
  return {
    darId: confirmed.dar.id,
    requestNumber: confirmed.dar.request_number,
    routeReview: true,
    paymentIntentId: noPayment ? null : providerId
  };
}
async function updateRouteReview(entities2, dar, patch) {
  check5(typeof entities2.DeliveryApprovalRequest?.updateMany === "function", "route_review_conditional_updates_required");
  check5(Number.isSafeInteger(dar.review_revision) && dar.review_revision >= 0);
  const result = await entities2.DeliveryApprovalRequest.updateMany({
    id: dar.id,
    customer_email: dar.customer_email,
    checkout_provider_id: dar.checkout_provider_id,
    checkout_context_hash: dar.checkout_context_hash,
    request_number: dar.request_number,
    order_id: dar.order_id,
    checkout_revision: dar.checkout_revision,
    review_decision: dar.review_decision === void 0 ? { $exists: false } : dar.review_decision,
    provider_confirmation: dar.provider_confirmation === void 0 ? { $exists: false } : dar.provider_confirmation,
    review_revision: dar.review_revision,
    status: dar.status
  }, { $set: { ...patch, review_revision: dar.review_revision + 1 } });
  check5(result?.success === true && result.has_more === false && [0, 1].includes(result.updated), "route_review_write_unconfirmed");
  const fresh = single(await entities2.DeliveryApprovalRequest.filter({ id: dar.id }, void 0, 2));
  check5(["customer_email", "checkout_context_hash", "checkout_provider_id", "request_number", "order_id", "checkout_revision"].every((key) => same3(fresh[key], dar[key])), "route_review_write_scope_changed");
  if (result.updated === 1) check5(fresh.review_revision === dar.review_revision + 1 && Object.entries(patch).every(([key, value]) => same3(fresh[key], value)), "route_review_write_readback_unconfirmed");
  return { updated: result.updated === 1, dar: fresh };
}
async function noPaymentRouteOutcome(entities2, session) {
  if (!session?.metadata?.route_review_request) return session?.status === "complete" ? "consumed" : session?.status === "expired" ? "released" : "held";
  if (session.status === "expired") return "released";
  if (session.status !== "complete") return "held";
  const { dar, order } = await readRouteReview(entities2, session);
  const decision = dar.review_decision;
  if (!decision) return "held";
  check5(["approve", "deny", "expire", "cancel"].includes(decision.kind) && decision.actor && decision.reason && Number.isFinite(Date.parse(decision.created_at)));
  if (decision.kind === "approve") {
    check5(["pending_review", "captured"].includes(dar.status) && dar.provider_confirmation?.provider_id === session.id);
    return "consumed";
  }
  check5(pending(order) || order.status === "cancelled" && order.payment_captured === false && !order.reward_settlement);
  check5(["pending_review", "pending_authorization", "denied", "expired"].includes(dar.status));
  return "released";
}
async function claimRouteDecision(entities2, provider, { kind, actor, reason, now = Date.now() }) {
  check5(["approve", "deny", "expire", "cancel"].includes(kind) && actor && typeof reason === "string" && reason.trim().length > 0 && reason.length <= 1e3, "route_review_decision_required");
  let proof3 = await readRouteReview(entities2, provider);
  if (!proof3.dar.review_decision) {
    check5(pending(proof3.order) && (kind === "approve" ? proof3.dar.status === "pending_review" : ["pending_review", "pending_authorization"].includes(proof3.dar.status)), "route_review_not_pending");
    if (kind === "approve") check5(proof3.dar.provider_confirmation?.provider_id === provider.id);
    await updateRouteReview(entities2, proof3.dar, { review_decision: {
      kind,
      actor,
      reason: reason.trim(),
      created_at: new Date(now).toISOString(),
      complete: false
    } });
    proof3 = await readRouteReview(entities2, provider);
  }
  check5(proof3.dar.review_decision?.kind === kind, "route_review_competing_decision");
  return proof3;
}
async function finishRouteDecision(entities2, provider, status, now = Date.now()) {
  let proof3 = await readRouteReview(entities2, provider);
  const decision = proof3.dar.review_decision;
  check5(decision && (decision.kind === "approve" ? status === "captured" : ["denied", "expired"].includes(status)));
  if (!decision.complete) {
    await updateRouteReview(entities2, proof3.dar, {
      status,
      communications_pending: decision.kind === "deny" || decision.kind === "expire",
      review_decision: { ...decision, complete: true },
      admin_decision: decision.kind === "approve" ? "approved" : "denied",
      admin_decision_reason: decision.reason,
      ...decision.kind === "approve" ? {
        approved_by: decision.actor,
        approved_at: decision.created_at,
        approved_delivery_fee: proof3.data.delivery_fee,
        approved_total: proof3.data.total,
        amount_captured: proof3.data.total
      } : { denied_by: decision.actor, denied_at: decision.created_at, amount_captured: 0 },
      stripe_authorization_status: proof3.noPayment ? "no_payment_required" : provider.status,
      audit_trail: [...proof3.dar.audit_trail || [], {
        action: `route_${decision.kind}_confirmed`,
        performed_by: decision.actor,
        timestamp: new Date(now).toISOString(),
        note: decision.reason
      }]
    });
    proof3 = await readRouteReview(entities2, provider);
  }
  check5(proof3.dar.status === status && proof3.dar.review_decision.complete === true);
  return proof3;
}
async function cancelRouteOrder(entities2, proof3) {
  const { order, provider, noPayment } = proof3;
  if (pending(order)) {
    const result = await entities2.Order.updateMany(
      {
        id: order.id,
        [noPayment ? "stripe_checkout_session_id" : "stripe_payment_intent_id"]: provider.id,
        customer_email: order.customer_email,
        order_number: order.order_number,
        total: order.total,
        items: order.items,
        ...Object.fromEntries([
          "reward_settlement",
          "amount_refunded",
          "refund_amount",
          "refund_status",
          "refund_review_required",
          "checkout_context_hash"
        ].map((key) => [
          key,
          order[key] === void 0 ? { $exists: false } : order[key]
        ])),
        status: "pending_payment",
        payment_status: "pending",
        financial_status: "pending",
        payment_captured: false
      },
      { $set: {
        status: "cancelled",
        payment_status: "cancelled",
        financial_status: "cancelled",
        do_not_recover: true,
        abandoned_checkout: true
      } }
    );
    check5(result?.success === true && result.has_more === false && [0, 1].includes(result.updated));
  }
  const fresh = single(await entities2.Order.filter({ id: order.id }, void 0, 2));
  check5(
    [
      "customer_email",
      "order_number",
      "total",
      "items",
      "checkout_context_hash",
      "reward_settlement",
      "amount_refunded",
      "refund_amount",
      "refund_status",
      "refund_review_required"
    ].every((key) => same3(fresh[key], order[key])) && fresh[noPayment ? "stripe_checkout_session_id" : "stripe_payment_intent_id"] === provider.id,
    "route_review_order_scope_changed"
  );
  check5(fresh.status === "cancelled" && fresh.payment_status === "cancelled" && fresh.financial_status === "cancelled" && fresh.payment_captured === false && !fresh.reward_settlement && fresh.do_not_recover === true);
}

// joined:base44/shared/checkoutCredit.js
var CHECKOUT_CREDIT_REVISION = "2026-09-08.credit-reservation-v1";
var CheckoutCreditError = class extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
};
var fail3 = (code) => {
  throw new CheckoutCreditError(code);
};
function creditCents(value = 0) {
  const number = Number(value);
  const cents9 = Math.round(number * 100);
  if (value === null || value === "" || typeof value === "boolean" || !Number.isFinite(number) || !Number.isSafeInteger(cents9) || cents9 < 0 || Math.abs(number * 100 - cents9) > 1e-5) fail3("invalid_checkout_credit_amount");
  return cents9;
}
function creditAccountState(row) {
  const balance = creditCents(row.balance === void 0 ? 0 : row.balance);
  const reserved = creditCents(row.reserved_balance === void 0 ? 0 : row.reserved_balance);
  const lifetime = creditCents(row.lifetime_used === void 0 ? 0 : row.lifetime_used);
  const revision = row.credit_ledger_revision === void 0 ? 0 : row.credit_ledger_revision;
  const holds = row.checkout_reservations === void 0 ? [] : row.checkout_reservations;
  const history = row.history === void 0 ? [] : row.history;
  if (!Number.isSafeInteger(revision) || revision < 0 || !Array.isArray(holds) || !Array.isArray(history)) fail3("invalid_credit_account");
  const ids = /* @__PURE__ */ new Set();
  const paymentIds = /* @__PURE__ */ new Set();
  let held = 0;
  for (const hold of holds) {
    const providerId = hold?.checkout_session_id || hold?.payment_intent_id;
    const noPayment = Boolean(hold?.checkout_session_id);
    if (!/^credit:[a-f0-9]{64}$/.test(hold?.reservation_id || "") || ids.has(hold.reservation_id) || paymentIds.has(providerId) || !/^[a-f0-9]{64}$/.test(hold.context_hash || "") || !(noPayment ? /^cs_[a-zA-Z0-9_]+$/ : /^pi_[a-zA-Z0-9_]+$/).test(providerId || "") || noPayment && (hold.payment_intent_id || !/^[A-Za-z0-9_-]{1,120}$/.test(hold.preparation_attempt_id || "")) || !["held", "consumed", "released"].includes(hold.status) || !Number.isSafeInteger(hold.amount_cents) || hold.amount_cents <= 0) fail3("invalid_credit_reservations");
    ids.add(hold.reservation_id);
    paymentIds.add(providerId);
    if (hold.status === "held") held += hold.amount_cents;
  }
  if (!Number.isSafeInteger(held) || held !== reserved || reserved > balance) fail3("invalid_credit_reservations");
  return { balance, reserved, lifetime, revision, holds, history, available: balance - reserved };
}
async function account(entities2, email6) {
  let rows;
  try {
    rows = await entities2.NuViraCredit.filter({ customer_email: email6 }, void 0, 2);
  } catch {
    fail3("checkout_credit_account_unavailable");
  }
  if (!Array.isArray(rows) || rows.length !== 1 || !rows[0]?.id || rows[0].customer_email !== email6) fail3("checkout_credit_account_unavailable");
  creditAccountState(rows[0]);
  return rows[0];
}
async function availableCheckoutCredit(entities2, email6, retryReservationId = null) {
  const state = creditAccountState(await account(entities2, email6));
  const own3 = state.holds.find((hold) => hold.reservation_id === retryReservationId);
  const restored = own3 && ["held", "consumed"].includes(own3.status) ? own3.amount_cents : 0;
  return (state.available + restored) / 100;
}
async function mutate(entities2, email6, derive) {
  if (typeof entities2.NuViraCredit.updateMany !== "function") fail3("conditional_credit_updates_unavailable");
  for (let attempt = 0; attempt < 12; attempt++) {
    const row = await account(entities2, email6);
    const state = creditAccountState(row);
    const result = derive(state);
    if (!result.patch) return { ...result, idempotent: true };
    const revision = state.revision + 1;
    if (!Number.isSafeInteger(revision)) fail3("credit_revision_exhausted");
    const patch = { ...result.patch, credit_ledger_revision: revision };
    creditAccountState({ ...row, ...patch });
    const revisionQuery2 = row.credit_ledger_revision === void 0 ? { $or: [{ credit_ledger_revision: { $exists: false } }, { credit_ledger_revision: 0 }] } : { credit_ledger_revision: state.revision };
    const updated = await entities2.NuViraCredit.updateMany({ id: row.id, customer_email: email6, ...revisionQuery2 }, { $set: patch });
    if (updated?.success !== true || updated.has_more !== false || ![0, 1].includes(updated.updated)) fail3("conditional_credit_update_unconfirmed");
    if (updated.updated === 1) {
      const confirmed = derive(creditAccountState(await account(entities2, email6)));
      if (confirmed.patch) fail3("conditional_credit_readback_unconfirmed");
      return { ...confirmed, idempotent: false };
    }
  }
  fail3("credit_account_busy_retry");
}
function paymentIdentity(payment, email6) {
  const meta = payment?.metadata || {};
  if (!/^pi_[a-zA-Z0-9_]+$/.test(payment?.id || "") || payment.livemode !== true || payment.currency !== "usd" || meta.checkout_version !== "3.0_embedded" || meta.checkout_mode !== "account" || meta.customer_email !== email6 || meta.internal_sandbox_checkout === "true" || meta.is_test_order === "true" || !/^credit:[a-f0-9]{64}$/.test(meta.credit_reservation_id || "") || !/^[a-f0-9]{64}$/.test(meta.checkout_context_hash || "") || !/^[1-9][0-9]*$/.test(meta.credit_reservation_cents || "") || !Number.isSafeInteger(Number(meta.credit_reservation_cents)) || !Number.isSafeInteger(payment.amount) || payment.amount < 50) fail3("checkout_credit_payment_mismatch");
  return {
    reservation_id: meta.credit_reservation_id,
    context_hash: meta.checkout_context_hash,
    payment_intent_id: payment.id,
    amount_cents: Number(meta.credit_reservation_cents)
  };
}
function bound(hold, identity2) {
  if (hold.context_hash !== identity2.context_hash || hold.payment_intent_id !== identity2.payment_intent_id || hold.checkout_session_id !== identity2.checkout_session_id || hold.amount_cents !== identity2.amount_cents) fail3("checkout_credit_context_conflict");
}
async function noPaymentIdentity(stripe2, sessionId, email6) {
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId || "")) fail3("checkout_credit_payment_mismatch");
  const session = await stripe2.checkout.sessions.retrieve(sessionId);
  const amount = verifiedNoPaymentCreditMetadata(session?.metadata);
  if (session.id !== sessionId || session.livemode !== true || session.currency !== "usd" || session.mode !== "payment" || session.amount_total !== 0 || session.payment_intent !== null || session.customer_email !== email6 || session.metadata.customer_email !== email6 || !["open", "complete", "expired"].includes(session.status) || !["unpaid", "no_payment_required"].includes(session.payment_status) || session.status === "complete" && session.payment_status !== "no_payment_required") fail3("checkout_credit_payment_mismatch");
  return { session, identity: {
    reservation_id: session.metadata.credit_reservation_id,
    context_hash: session.metadata.checkout_context_hash,
    checkout_session_id: session.id,
    amount_cents: amount
  } };
}
async function noPaymentContext(entities2, session, email6) {
  const contexts = await entities2.CheckoutSession.filter({ stripe_session_id: session.id }, void 0, 2);
  const orders = await entities2.Order.filter({ stripe_checkout_session_id: session.id }, void 0, 2);
  if (!Array.isArray(contexts) || contexts.length !== 1 || !contexts[0]?.id || !Array.isArray(orders) || orders.length !== 1 || !orders[0]?.id) fail3("checkout_credit_context_unavailable");
  const data = contexts[0].checkout_data;
  const order = orders[0];
  verifiedNoPaymentCreditSnapshot(data, session.metadata);
  if ([contexts[0], order].some((row) => row.customer_email !== email6 || row.order_number !== session.metadata.order_number) || order.total !== 0 || order.payment_captured !== false || order.stripe_payment_intent_id || order.is_test_order === true || order.is_abandoned_checkout === true || order.do_not_recover === true || Number(order.amount_refunded || 0) > 0 || ["cancelled", "canceled", "failed", "refunded"].includes(order.status) || ["refunded", "partially_refunded", "failed"].includes(order.payment_status) || JSON.stringify(order.items) !== JSON.stringify(data.items)) fail3("checkout_credit_context_mismatch");
  return order;
}
async function reserveNoPaymentCheckoutCredit({ entities: entities2, stripe: stripe2, email: email6, sessionId, preparationAttemptId }) {
  const { session, identity: identity2 } = await noPaymentIdentity(stripe2, sessionId, email6);
  if (!/^[A-Za-z0-9_-]{1,120}$/.test(preparationAttemptId || "")) fail3("credit_preparation_identity_required");
  if (session.status === "complete") await noPaymentContext(entities2, session, email6);
  return mutate(entities2, email6, (state) => {
    const hold = state.holds.find((row) => row.reservation_id === identity2.reservation_id);
    if (hold) {
      bound(hold, identity2);
      if (hold.status === "released" || session.status === "expired" || hold.status === "consumed" && session.status !== "complete") fail3("checkout_credit_reservation_conflict");
      return { reservation_status: hold.status, preparation_attempt_id: hold.preparation_attempt_id };
    }
    if (session.status !== "open") fail3("checkout_credit_payment_not_reservable");
    if (state.available < identity2.amount_cents) fail3("insufficient_checkout_credit");
    const next = { ...identity2, status: "held", preparation_attempt_id: preparationAttemptId, created_at: (/* @__PURE__ */ new Date()).toISOString() };
    return {
      reservation_status: "held",
      preparation_attempt_id: preparationAttemptId,
      patch: { reserved_balance: (state.reserved + identity2.amount_cents) / 100, checkout_reservations: [...state.holds, next] }
    };
  });
}
async function settleNoPaymentCheckoutCredit({ entities: entities2, stripe: stripe2, email: email6, sessionId }) {
  const { session, identity: identity2 } = await noPaymentIdentity(stripe2, sessionId, email6);
  if (!["complete", "expired"].includes(session.status)) fail3("checkout_credit_terminal_payment_required");
  const outcome2 = await noPaymentRouteOutcome(entities2, session);
  if (outcome2 === "held") return { success: true, deferred: true, reservation_status: "held" };
  const consumed = outcome2 === "consumed";
  const order = consumed ? await noPaymentContext(entities2, session, email6) : null;
  return mutate(entities2, email6, (state) => {
    const hold = state.holds.find((row) => row.reservation_id === identity2.reservation_id);
    if (!hold) {
      if (consumed) fail3("checkout_credit_reservation_missing");
      return { reservation_status: "released", patch: { checkout_reservations: [...state.holds, {
        ...identity2,
        status: "released",
        preparation_attempt_id: "expired_before_reservation",
        settled_at: (/* @__PURE__ */ new Date()).toISOString()
      }] } };
    }
    bound(hold, identity2);
    const target = consumed ? "consumed" : "released";
    const key = `stripe_checkout:${session.id}:credit`;
    const receipts = state.history.filter((row) => row.idempotency_key === key || order && row.type === "used" && row.order_id === order.id);
    if (hold.status === target) {
      if (consumed && (receipts.length !== 1 || receipts[0].idempotency_key !== key || receipts[0].checkout_session_id !== session.id || receipts[0].payment_intent_id || receipts[0].order_id !== order.id || creditCents(receipts[0].amount) !== hold.amount_cents)) fail3("checkout_credit_receipt_mismatch");
      return { reservation_status: target };
    }
    if (hold.status !== "held" || receipts.length) fail3("checkout_credit_settlement_conflict");
    const next = { ...hold, status: target, settled_at: (/* @__PURE__ */ new Date()).toISOString() };
    return { reservation_status: target, patch: {
      reserved_balance: (state.reserved - hold.amount_cents) / 100,
      checkout_reservations: state.holds.map((row) => row.reservation_id === hold.reservation_id ? next : row),
      ...consumed ? {
        balance: (state.balance - hold.amount_cents) / 100,
        lifetime_used: (state.lifetime + hold.amount_cents) / 100,
        history: [...state.history, {
          type: "used",
          amount: hold.amount_cents / 100,
          description: `Applied to order ${order.order_number}`,
          order_id: order.id,
          checkout_session_id: session.id,
          idempotency_key: key,
          timestamp: next.settled_at
        }]
      } : {}
    } };
  });
}
async function context(entities2, payment, email6) {
  const sessions = await entities2.CheckoutSession.filter({ stripe_session_id: payment.id }, void 0, 2);
  const orders = await entities2.Order.filter({ stripe_payment_intent_id: payment.id }, void 0, 2);
  if (!Array.isArray(sessions) || sessions.length !== 1 || !sessions[0]?.id || !Array.isArray(orders) || orders.length !== 1 || !orders[0]?.id) fail3("checkout_credit_context_unavailable");
  const session = sessions[0];
  const order = orders[0];
  const data = session.checkout_data;
  for (const row of [session, order, data]) {
    if (!row || row.customer_email !== email6 || row.order_number !== payment.metadata.order_number) fail3("checkout_credit_context_mismatch");
  }
  if (data.guest_checkout === true || data.internal_sandbox_checkout === true || order.is_test_order === true || data.checkout_context_hash !== payment.metadata.checkout_context_hash || data.credit_reservation_id !== payment.metadata.credit_reservation_id || data.credit_reservation_revision !== CHECKOUT_CREDIT_REVISION || creditCents(data.total) !== payment.amount || creditCents(order.total) !== payment.amount || ["canceled", "cancelled", "refunded"].includes(order.status) || ["refunded", "partially_refunded"].includes(order.payment_status)) fail3("checkout_credit_context_mismatch");
  const amount = creditCents(data.credits_discount);
  if (!amount || amount !== Number(payment.metadata.credit_reservation_cents)) fail3("checkout_credit_context_mismatch");
  return { amount, order };
}
async function reserveCheckoutCredit({ entities: entities2, stripe: stripe2, email: email6, paymentId }) {
  const payment = await stripe2.paymentIntents.retrieve(paymentId);
  if (payment?.id !== paymentId) fail3("checkout_credit_payment_mismatch");
  const identity2 = paymentIdentity(payment, email6);
  const { amount } = await context(entities2, payment, email6);
  return mutate(entities2, email6, (state) => {
    const existing = state.holds.find((hold2) => hold2.reservation_id === identity2.reservation_id);
    if (existing) {
      bound(existing, identity2);
      if (existing.amount_cents !== amount || existing.status === "released" || existing.status === "consumed" && payment.status !== "succeeded" || !["requires_payment_method", "requires_confirmation", "requires_action", "processing", "succeeded"].includes(payment.status)) fail3("checkout_credit_reservation_conflict");
      return { reservation_status: existing.status };
    }
    if (!["requires_payment_method", "requires_confirmation", "requires_action"].includes(payment.status)) fail3("checkout_credit_payment_not_reservable");
    if (state.available < amount) fail3("insufficient_checkout_credit");
    const hold = { ...identity2, amount_cents: amount, status: "held", created_at: (/* @__PURE__ */ new Date()).toISOString() };
    return { reservation_status: "held", patch: {
      reserved_balance: (state.reserved + amount) / 100,
      checkout_reservations: [...state.holds, hold]
    } };
  });
}
async function settleCheckoutCredit({ entities: entities2, payment, email: email6 }) {
  const identity2 = paymentIdentity(payment, email6);
  if (!["succeeded", "canceled"].includes(payment.status)) fail3("checkout_credit_terminal_payment_required");
  const consumed = payment.status === "succeeded";
  if (consumed && payment.amount_received !== payment.amount) fail3("checkout_credit_payment_not_fully_received");
  const details = consumed ? await context(entities2, payment, email6) : null;
  return mutate(entities2, email6, (state) => {
    const hold = state.holds.find((row) => row.reservation_id === identity2.reservation_id);
    if (!hold) {
      if (!consumed) return { reservation_status: "released", patch: {
        checkout_reservations: [...state.holds, { ...identity2, status: "released", settled_at: (/* @__PURE__ */ new Date()).toISOString() }]
      } };
      fail3("checkout_credit_reservation_missing");
    }
    bound(hold, identity2);
    const target = consumed ? "consumed" : "released";
    if (details && details.amount !== hold.amount_cents) fail3("checkout_credit_context_conflict");
    const key = `stripe_payment:${payment.id}:credit`;
    const receipts = state.history.filter((entry) => entry.idempotency_key === key || details && entry.type === "used" && entry.order_id === details.order.id);
    if (hold.status === target) {
      if (consumed && (receipts.length !== 1 || receipts[0].idempotency_key !== key || receipts[0].payment_intent_id !== payment.id || receipts[0].order_id !== details.order.id || creditCents(receipts[0].amount) !== hold.amount_cents)) fail3("checkout_credit_receipt_mismatch");
      return { reservation_status: target };
    }
    if (hold.status !== "held" || receipts.length) fail3("checkout_credit_settlement_conflict");
    const next = { ...hold, status: target, settled_at: (/* @__PURE__ */ new Date()).toISOString() };
    const patch = {
      reserved_balance: (state.reserved - hold.amount_cents) / 100,
      checkout_reservations: state.holds.map((row) => row.reservation_id === hold.reservation_id ? next : row),
      ...consumed ? {
        balance: (state.balance - hold.amount_cents) / 100,
        lifetime_used: (state.lifetime + hold.amount_cents) / 100,
        history: [...state.history, {
          amount: hold.amount_cents / 100,
          type: "used",
          description: `Applied to order ${details.order.order_number}`,
          order_id: details.order.id,
          payment_intent_id: payment.id,
          idempotency_key: key,
          timestamp: next.settled_at
        }]
      } : {}
    };
    return { reservation_status: target, patch };
  });
}

// joined:base44/shared/noPaymentPoints.js
var NO_PAYMENT_POINTS_REVISION = "2026-09-09.no-payment-points-v1";
var check6 = (value) => {
  if (!value) throw new Error("no_payment_points_context_unconfirmed");
};
var cents4 = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5 ? Math.round(value * 100) : NaN;
function verifiedNoPaymentPointsMetadata(metadata) {
  if (metadata?.birthday_reservation_id) {
    verifiedNoPaymentBirthdayMetadata(metadata);
    check6(metadata.reward_reservation_id.startsWith("points:") && /^[1-9][0-9]*$/.test(metadata.no_payment_points || "") && Number.isSafeInteger(Number(metadata.no_payment_points)));
    return Number(metadata.no_payment_points);
  }
  if (metadata?.credit_reservation_id) {
    verifiedNoPaymentCreditMetadata(metadata);
    check6(/^points:[a-f0-9]{64}$/.test(metadata.reward_reservation_id || "") && /^[1-9][0-9]*$/.test(metadata.no_payment_points || "") && Number.isSafeInteger(Number(metadata.no_payment_points)));
    return Number(metadata.no_payment_points);
  }
  check6(metadata?.checkout_version === "4.0_reward_no_payment" && metadata.checkout_mode === "account" && /^points:[a-f0-9]{64}$/.test(metadata.reward_reservation_id || "") && /^[a-f0-9]{64}$/.test(metadata.checkout_context_hash || "") && /^[1-9][0-9]*$/.test(metadata.no_payment_points || "") && !metadata.credit_reservation_id && !metadata.birthday_reservation_id && metadata.is_test_order !== "true" && metadata.internal_sandbox_checkout !== "true");
  const points = Number(metadata.no_payment_points);
  check6(Number.isSafeInteger(points) && points > 0);
  return points;
}
function verifiedNoPaymentPointsSnapshot(data, metadata) {
  if (metadata?.birthday_reservation_id) return verifiedNoPaymentBirthdaySnapshot(data, metadata).points;
  if (metadata?.credit_reservation_id) return verifiedNoPaymentCreditSnapshot(data, metadata).points;
  const points = verifiedNoPaymentPointsMetadata(metadata);
  check6(data?.no_payment_points_revision === NO_PAYMENT_POINTS_REVISION && data.points_reservation_revision === "2026-09-08.direct-points-v1" && data.customer_email === metadata.customer_email && data.order_number === metadata.order_number && data.checkout_context_hash === metadata.checkout_context_hash && data.reward_reservation_id === metadata.reward_reservation_id && data.points_used === points && data.reward_reservation_points === points && cents4(data.points_discount) === points && data.total === 0 && data.delivery_fee === 0 && data.guest_checkout === false && data.internal_sandbox_checkout === false && !data.active_reward && !data.reward_checkout && !data.birthday_checkout && !data.birthday_reservation_id && !data.credit_reservation_id && cents4(data.credits_discount ?? 0) === 0 && cents4(data.reward_discount ?? 0) === 0 && cents4(data.birthday_discount ?? 0) === 0 && cents4(data.promotion_discount_amount ?? 0) === 0 && cents4(data.referral_discount ?? 0) === 0 && Array.isArray(data.items) && data.items.length > 0 && data.items.length <= 50);
  let subtotal = 0;
  for (const item of data.items) {
    check6(typeof item.product_id === "string" && item.product_id && !item.product_id.startsWith("__") && !item.isFreeReward && !item.reward_id && !item.isBirthdayReward && !item.birthday_product_id && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100 && cents4(item.price) > 0);
    subtotal += cents4(item.price) * item.quantity;
  }
  check6(Number.isSafeInteger(subtotal) && cents4(data.subtotal) === subtotal && cents4(data.subscription_discount ?? 0) + points === subtotal && cents4(data.total_discounts) === subtotal);
  return points;
}
function verifiedNoPaymentTierPointsSnapshot(data, metadata) {
  if (metadata?.credit_reservation_id) return verifiedNoPaymentCreditSnapshot(data, metadata).points;
  const quote = data?.reward_checkout;
  check6(metadata?.checkout_version === "4.0_reward_no_payment" && metadata.checkout_mode === "account" && /^reward:[a-f0-9]{64}$/.test(metadata.reward_reservation_id || "") && /^[a-f0-9]{64}$/.test(metadata.checkout_context_hash || "") && data.customer_email === metadata.customer_email && data.order_number === metadata.order_number && data.checkout_context_hash === metadata.checkout_context_hash && data.reward_reservation_id === metadata.reward_reservation_id && !metadata.credit_reservation_id && !metadata.birthday_reservation_id && !metadata.no_payment_points && metadata.is_test_order !== "true" && metadata.internal_sandbox_checkout !== "true" && data.guest_checkout === false && data.internal_sandbox_checkout === false && data.total === 0 && data.delivery_fee === 0 && !data.credit_reservation_id && !data.birthday_reservation_id && !data.birthday_checkout && cents4(data.credits_discount ?? 0) === 0 && cents4(data.birthday_discount ?? 0) === 0 && cents4(data.promotion_discount_amount ?? 0) === 0 && cents4(data.referral_discount ?? 0) === 0 && quote?.revision === "2026-09-08.reward-checkout-v1" && quote.active_reward?.id && JSON.stringify(quote.active_reward) === JSON.stringify(data.active_reward) && Number.isSafeInteger(quote.points_required) && quote.points_required > 0 && quote.points_required === data.active_reward.points_required && Number.isSafeInteger(data.points_used) && data.points_used > 0 && data.reward_reservation_points === quote.points_required + data.points_used && cents4(data.points_discount) === data.points_used && Array.isArray(data.items) && data.items.length > 0 && data.items.length <= 50 && JSON.stringify(quote.items) === JSON.stringify(data.items));
  let net = 0;
  let earned = 0;
  for (const item of data.items) {
    check6(typeof item.product_id === "string" && item.product_id && !item.product_id.startsWith("__") && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100 && !item.isBirthdayReward && !item.birthday_product_id && Number.isSafeInteger(cents4(item.price)));
    if (item.isFreeReward) {
      check6(item.price === 0 && item.reward_id === data.active_reward.id && cents4(item.catalog_unit_price) > 0 && cents4(item.reward_discount_amount) === cents4(item.catalog_unit_price) * item.quantity);
      earned += cents4(item.reward_discount_amount);
    } else check6(!item.reward_id && cents4(item.price) > 0);
    net += cents4(item.price) * item.quantity;
  }
  check6(Number.isSafeInteger(net) && Number.isSafeInteger(earned) && cents4(data.subtotal) === net && cents4(quote.subtotal) === net && cents4(quote.catalog_subtotal) === net + earned && cents4(quote.reward_item_discount) === earned && cents4(quote.reward_discount) === cents4(data.reward_discount) && cents4(quote.merchandise_total) === net - cents4(data.reward_discount) && cents4(data.reward_discount) + cents4(data.subscription_discount ?? 0) + data.points_used === net && cents4(data.total_discounts) === net);
  return data.reward_reservation_points;
}

// joined:base44/functions/enrollNewCustomerInLoyalty/pointsAccount.js
var PointsAccountError = class extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
};
var fail4 = (code) => {
  throw new PointsAccountError(code);
};
function integer(value, fallback = 0) {
  const n = value === void 0 ? fallback : Number(value);
  if (value === null || value === "" || typeof value === "boolean" || !Number.isSafeInteger(n) || n < 0) {
    fail4("invalid_points_account");
  }
  return n;
}
function list(value) {
  if (value === void 0) return [];
  if (!Array.isArray(value)) fail4("invalid_points_account");
  return value;
}
function balances(row) {
  const total = integer(row.total_points);
  const reserved = integer(row.reserved_points);
  const holds = list(row.reward_reservations);
  const ids = /* @__PURE__ */ new Set();
  const held = holds.reduce((sum, hold) => {
    if (!hold?.reservation_id || ids.has(hold.reservation_id) || !["held", "consumed", "released"].includes(hold.status)) fail4("invalid_points_reservations");
    ids.add(hold.reservation_id);
    const points = integer(hold.points);
    if (!points || !hold.context_hash) fail4("invalid_points_reservations");
    if (hold.payment_intent_id != null && !/^pi_[a-zA-Z0-9_]+$/.test(hold.payment_intent_id) || hold.checkout_session_id != null && !/^cs_[a-zA-Z0-9_]+$/.test(hold.checkout_session_id) || hold.payment_intent_id && hold.checkout_session_id) fail4("invalid_points_reservations");
    if (hold.preparation_attempt_id != null && (!hold.checkout_session_id || !/^[a-zA-Z0-9_-]{16,80}$/.test(hold.preparation_attempt_id))) fail4("invalid_points_reservations");
    return sum + (hold.status === "held" ? points : 0);
  }, 0);
  if (reserved !== held || reserved > total) fail4("invalid_points_reservations");
  return {
    total,
    reserved,
    holds,
    lifetime: integer(row.lifetime_points),
    redeemed: integer(row.redeemed_points),
    revision: integer(row.points_ledger_revision),
    history: list(row.points_history)
  };
}
async function readPointsAccount(entities2, customerEmail, { initialize = false } = {}) {
  let rows = await entities2.UserPoints.filter({ customer_email: customerEmail }, void 0, 2);
  if (!Array.isArray(rows)) fail4("points_account_unavailable");
  if (!rows.length && initialize) {
    await entities2.UserPoints.create({
      customer_email: customerEmail,
      total_points: 0,
      lifetime_points: 0,
      redeemed_points: 0,
      reserved_points: 0,
      points_ledger_revision: 0,
      points_history: [],
      claimed_rewards: [],
      reward_reservations: []
    });
    rows = await entities2.UserPoints.filter({ customer_email: customerEmail }, void 0, 2);
  }
  if (rows.length !== 1 || !rows[0]?.id) fail4(rows.length > 1 ? "duplicate_points_accounts" : "points_account_missing");
  balances(rows[0]);
  return rows[0];
}
function revisionQuery(row) {
  return row.points_ledger_revision === void 0 ? { $or: [{ points_ledger_revision: { $exists: false } }, { points_ledger_revision: 0 }] } : { points_ledger_revision: row.points_ledger_revision };
}
async function mutate2(entities2, customerEmail, derive, options = {}) {
  if (typeof entities2.UserPoints.updateMany !== "function") fail4("conditional_points_updates_unavailable");
  for (let attempt = 0; attempt < 12; attempt++) {
    const row = await readPointsAccount(entities2, customerEmail, options);
    const state = balances(row);
    const operation = derive(row, state);
    if (!operation.patch) return { ...operation, account: row, idempotent: true };
    const nextRevision = state.revision + 1;
    if (!Number.isSafeInteger(nextRevision)) fail4("points_revision_exhausted");
    const patch = { ...operation.patch, points_ledger_revision: nextRevision };
    balances({ ...row, ...patch });
    const result = await entities2.UserPoints.updateMany({
      id: row.id,
      customer_email: customerEmail,
      ...revisionQuery(row)
    }, { $set: patch });
    if (!result || result.success !== true || result.has_more !== false || ![0, 1].includes(result.updated)) fail4("conditional_points_update_unconfirmed");
    if (result.updated === 1) {
      const confirmed = await readPointsAccount(entities2, customerEmail);
      const replay = derive(confirmed, balances(confirmed));
      if (replay.patch) fail4("conditional_points_readback_unconfirmed");
      return { ...replay, account: confirmed, idempotent: false };
    }
  }
  fail4("points_account_busy_retry");
}
async function reserveBirthdayGift(entities2, customerEmail, request, identity2, now = Date.now()) {
  return mutate2(entities2, customerEmail, (row) => {
    const operation = reserveBirthdayOperation(row, request, identity2, now);
    birthdayReservationState({ ...row, ...operation.patch });
    return operation;
  });
}
async function settleBirthdayGift(entities2, customerEmail, request, now = Date.now()) {
  return mutate2(entities2, customerEmail, (row) => {
    const operation = settleBirthdayOperation(row, request, now);
    birthdayReservationState({ ...row, ...operation.patch });
    return operation;
  });
}

// joined:base44/functions/createPaymentIntent/rewardCheckout.js
var REWARD_CHECKOUT_REVISION = "2026-09-08.reward-checkout-v1";
var CATALOG_CHECKOUT_REVISION = "2026-09-08.catalog-checkout-v1";
var TYPES = /* @__PURE__ */ new Set([
  "free_shot",
  "free_bottle",
  "double_points",
  "discount_10pct",
  "bundle_upgrade",
  "vip_box",
  "discount",
  "free_delivery"
]);
var RewardCheckoutError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
};
function fail5(code, message) {
  throw new RewardCheckoutError(code, message);
}
function integer2(value, code, min = 0, max = Number.MAX_SAFE_INTEGER) {
  if (value === null || value === "" || typeof value === "boolean") fail5(code, "Please refresh your reward and try again.");
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < min || number > max) fail5(code, "Please refresh your reward and try again.");
  return number;
}
function cents5(value) {
  if (value === null || value === "" || typeof value === "boolean") fail5("INVALID_CATALOG_PRICE", "A product price could not be confirmed.");
  const number = Number(value);
  const rounded = Math.round(number * 100);
  if (!Number.isFinite(number) || number < 0 || !Number.isSafeInteger(rounded) || Math.abs(number * 100 - rounded) > 1e-5) fail5("INVALID_CATALOG_PRICE", "A product price could not be confirmed.");
  return rounded;
}
var dollars = (value) => value / 100;
var size = (product) => String(product?.size || "").toLowerCase().replace(/\s+/g, "");
var juice = (product) => product?.category === "juice" && /^(?:(?:12oz|12floz)(?:\/355ml)?|355ml)$/.test(size(product));
var shot = (product) => product?.category === "shot" && /^(?:(?:2oz|2floz)(?:\/60ml)?|60ml)$/.test(size(product));
var isEarned = (item) => item?.isFreeReward === true || Boolean(item?.reward_id) || String(item?.product_id || "").startsWith("__free_reward_");
var isBirthday = (item) => item?.isBirthdayReward === true || Boolean(item?.birthday_product_id) || String(item?.product_id || "") === "__birthday_reward__";
function catalogIndex(products) {
  if (!Array.isArray(products) || products.length >= 250) fail5("CATALOG_UNAVAILABLE", "We could not confirm the product catalog. Please try again.");
  const byId = /* @__PURE__ */ new Map();
  for (const product of products) {
    if (typeof product?.id !== "string" || !product.id.trim() || byId.has(product.id)) {
      fail5("CATALOG_UNAVAILABLE", "We could not confirm the product catalog. Please try again.");
    }
    byId.set(product.id, product);
  }
  return byId;
}
function canonicalBundleSnapshot(product, count, products, isProgram, requested) {
  return canonicalCheckoutBundle(product, count, products, isProgram, requested, fail5);
}
function quoteCatalogCheckout({ items, products, resolveProgram, decorateItem }) {
  if (!Array.isArray(items) || !items.length || items.length > 50) fail5("INVALID_ORDER_ITEMS", "Please review your cart.");
  const byId = catalogIndex(products);
  let subtotalCents = 0;
  let physicalUnits = 0;
  let hasBeverages = false;
  const normalized = items.map((item) => {
    if (isBirthday(item)) fail5("BIRTHDAY_REWARD_REQUIRES_VERIFICATION", "Your birthday reward needs verification before payment. Please return to your cart or contact NuVira support.");
    if (isEarned(item)) fail5("REWARD_SELECTION_REQUIRED", "Please select your earned reward again before checkout.");
    const quantity = integer2(item?.quantity, "INVALID_ORDER_ITEMS", 1, 100);
    const id6 = item?.product_id;
    if (typeof id6 !== "string" || !id6.trim() || id6.startsWith("__")) fail5("PRODUCT_PRICE_OR_AVAILABILITY_CHANGED", "A product in your cart is unavailable. Please review your cart.");
    const catalog = byId.get(id6);
    assertCanonicalCatalogRole(catalog, fail5);
    const program = !catalog && typeof resolveProgram === "function" ? resolveProgram(item) : null;
    const product = catalog || program;
    if (!product || !program && product.is_available !== true || typeof product.title !== "string" || !product.title.trim()) {
      fail5("PRODUCT_PRICE_OR_AVAILABILITY_CHANGED", "A product in your cart changed or is unavailable. Please review your cart.");
    }
    const unitCents = cents5(product.price);
    if (cents5(item.price) !== unitCents) {
      fail5("PRODUCT_PRICE_OR_AVAILABILITY_CHANGED", "A product price changed. Please review the current price in your cart before paying.");
    }
    let units = product.category === "juice" ? 1 : product.category === "shot" ? 0.5 : 0;
    if (product.category === "bundle") units = integer2(product.bottles_per_unit ?? product.bottle_count, "BUNDLE_COUNT_UNAVAILABLE", 1, 100);
    physicalUnits += units * quantity;
    hasBeverages ||= units > 0;
    subtotalCents += unitCents * quantity;
    const priced = {
      product_id: product.id || product.product_id,
      title: product.title.trim(),
      price: dollars(unitCents),
      quantity,
      category: product.category,
      size: product.size || null,
      image_url: product.image_url || null,
      shopify_product_id: product.shopify_product_id || null,
      shopify_variant_id: product.shopify_variant_id || null,
      meta_catalog_content_id: product.meta_catalog_content_id || null,
      ...product.category === "bundle" ? { bottles_per_unit: units, ...canonicalBundleSnapshot(product, units, byId, Boolean(program), item) } : {},
      ...program ? {
        is_program: true,
        program_key: program.program_key,
        program_days: program.program_days,
        program_schedule_version: program.program_schedule_version
      } : {}
    };
    return priced;
  });
  const linked = validateCheckoutPairings(normalized, items, fail5);
  if (!Number.isSafeInteger(subtotalCents)) fail5("INVALID_ORDER_TOTAL", "Your total could not be confirmed.");
  if (hasBeverages && physicalUnits < 3) fail5("ORDER_MINIMUM_NOT_MET", "Orders need at least 3 juices, 6 shots, or an equivalent mix.");
  return {
    revision: CATALOG_CHECKOUT_REVISION,
    items: linked,
    subtotal: dollars(subtotalCents),
    catalog_subtotal: dollars(subtotalCents),
    physical_units: physicalUnits
  };
}
async function loadCatalogCheckoutQuote(base44, items, options = {}) {
  let products;
  try {
    products = await base44.asServiceRole.entities.Product.filter({ is_available: true }, "sort_order", 250);
  } catch {
    fail5("CATALOG_UNAVAILABLE", "We could not confirm the product catalog. Please try again.");
  }
  return quoteCatalogCheckout({ items, products, ...options });
}
function canonicalReward(reward, requested, availablePoints) {
  if (!requested?.id || !reward?.id || reward.id !== requested.id || reward.is_active !== true || !TYPES.has(reward.reward_type)) fail5("REWARD_UNAVAILABLE", "This reward is unavailable. Please choose another reward.");
  const cost = integer2(reward.points_required, "INVALID_REWARD_COST", 1);
  const balance = integer2(availablePoints, "INVALID_REWARD_BALANCE");
  if (balance < cost) fail5("INSUFFICIENT_REWARD_POINTS", "You no longer have enough available points for this reward.");
  return {
    id: reward.id,
    title: reward.title,
    reward_type: reward.reward_type,
    points_required: cost,
    description: reward.description || "",
    icon: reward.icon || "\u{1F381}"
  };
}
function quoteRewardCheckout({ items, products, reward, requestedReward, availablePoints, resolveProgram }) {
  const selected = canonicalReward(reward, requestedReward, availablePoints);
  if (!Array.isArray(items) || !items.length || items.length > 50 || !Array.isArray(products)) {
    fail5("INVALID_REWARD_CART", "Please review the items in your cart.");
  }
  const byId = /* @__PURE__ */ new Map();
  for (const product of products) {
    if (!product?.id || byId.has(product.id)) fail5("INVALID_REWARD_CATALOG", "The product catalog needs review. Please try again later.");
    byId.set(product.id, product);
  }
  let physicalUnits = 0;
  let hasBeverages = false;
  let paidBottles = 0;
  let rewardQuantity = 0;
  let grossCents = 0;
  let rewardItemDiscountCents = 0;
  const earnedProductIds = /* @__PURE__ */ new Set();
  const normalized = items.map((item) => {
    if (isBirthday(item)) fail5("BIRTHDAY_REWARD_REQUIRES_VERIFICATION", "Your birthday reward needs verification before payment. Please return to your cart or contact NuVira support.");
    const quantity = integer2(item?.quantity, "INVALID_REWARD_QUANTITY", 1, 100);
    const earned = isEarned(item);
    if (earned && (item.reward_id !== selected.id || typeof item.product_id !== "string" || !item.product_id || item.product_id.startsWith("__") || earnedProductIds.has(item.product_id))) {
      fail5("REWARD_ITEM_MISMATCH", "Please remove the old reward item and select it again.");
    }
    if (earned) earnedProductIds.add(item.product_id);
    const catalog = byId.get(item.product_id);
    assertCanonicalCatalogRole(catalog, fail5);
    const program = !catalog && !earned && typeof resolveProgram === "function" ? resolveProgram(item) : null;
    const product = catalog || program;
    if (!product || !program && product.is_available !== true) fail5("REWARD_PRODUCT_UNAVAILABLE", "A product is unavailable. Please review your cart.");
    const unitCents = cents5(product.price);
    let bottles = 0;
    if (product.category === "juice") bottles = 1;
    else if (product.category === "shot") bottles = 0.5;
    else if (product.category === "bundle") {
      bottles = integer2(product.bottles_per_unit ?? product.bottle_count, "BUNDLE_COUNT_UNAVAILABLE", 1, 100);
    }
    physicalUnits += bottles * quantity;
    hasBeverages ||= bottles > 0;
    if (!earned && (product.category === "juice" || product.category === "bundle")) paidBottles += bottles * quantity;
    const fullLine = unitCents * quantity;
    grossCents += fullLine;
    let discount = 0;
    if (earned) {
      const eligible = selected.reward_type === "free_shot" ? shot(product) : ["free_bottle", "bundle_upgrade", "vip_box"].includes(selected.reward_type) && juice(product);
      if (!eligible) fail5("REWARD_PRODUCT_INELIGIBLE", "Choose an eligible 2oz shot or 12oz juice for this reward.");
      rewardQuantity += quantity;
      discount = selected.reward_type === "bundle_upgrade" ? Math.floor(unitCents / 2) * quantity : fullLine;
      rewardItemDiscountCents += discount;
    }
    const priced = {
      product_id: product.id || product.product_id,
      title: product.title,
      price: dollars(earned ? (fullLine - discount) / quantity : unitCents),
      quantity,
      image_url: product.image_url || null,
      category: product.category,
      size: product.size || null,
      shopify_product_id: product.shopify_product_id || null,
      shopify_variant_id: product.shopify_variant_id || null,
      meta_catalog_content_id: product.meta_catalog_content_id || null,
      ...product.category === "bundle" ? { bottles_per_unit: bottles, ...canonicalBundleSnapshot(product, bottles, byId, Boolean(program), item) } : {},
      ...program ? {
        is_program: true,
        program_key: program.program_key,
        program_days: program.program_days,
        program_schedule_version: program.program_schedule_version
      } : {},
      ...earned ? {
        reward_id: selected.id,
        reward_type: selected.reward_type,
        isFreeReward: selected.reward_type !== "bundle_upgrade",
        catalog_unit_price: dollars(unitCents),
        reward_discount_amount: dollars(discount),
        cart_line_key: `reward:${selected.id}:${product.id}`
      } : {}
    };
    return priced;
  });
  const linked = validateCheckoutPairings(normalized, items, fail5);
  const expectedQuantity = selected.reward_type === "vip_box" ? 6 : selected.reward_type === "bundle_upgrade" ? 3 : ["free_shot", "free_bottle"].includes(selected.reward_type) ? 1 : 0;
  if (rewardQuantity !== expectedQuantity) {
    fail5("REWARD_QUANTITY_MISMATCH", expectedQuantity ? `This reward requires exactly ${expectedQuantity} selected reward item${expectedQuantity === 1 ? "" : "s"}.` : "This reward does not include a free product. Remove the extra reward items.");
  }
  if (selected.reward_type === "bundle_upgrade" && paidBottles < 3) {
    fail5("REWARD_UPGRADE_BASE_REQUIRED", "The bundle upgrade needs three regular bottles plus three half-price reward bottles.");
  }
  if (hasBeverages && physicalUnits < 3) {
    fail5("ORDER_MINIMUM_NOT_MET", "Orders need 3 juices, 6 shots, or an equivalent mix. Your earned items count.");
  }
  const subtotalCents = grossCents - rewardItemDiscountCents;
  const orderDiscountCents = ["discount", "discount_10pct"].includes(selected.reward_type) ? Math.round(subtotalCents / 10) : 0;
  const merchandiseCents = subtotalCents - orderDiscountCents;
  if (![grossCents, subtotalCents, merchandiseCents].every(Number.isSafeInteger)) {
    fail5("INVALID_REWARD_TOTAL", "Your reward total could not be confirmed.");
  }
  return {
    revision: REWARD_CHECKOUT_REVISION,
    items: linked,
    active_reward: selected,
    points_required: selected.points_required,
    physical_units: physicalUnits,
    catalog_subtotal: dollars(grossCents),
    subtotal: dollars(subtotalCents),
    reward_item_discount: dollars(rewardItemDiscountCents),
    reward_discount: dollars(orderDiscountCents),
    merchandise_total: dollars(merchandiseCents),
    free_delivery: selected.reward_type === "free_delivery",
    points_multiplier: selected.reward_type === "double_points" ? 2 : 1
  };
}
async function loadRewardCheckoutQuote(base44, user, body2, resolveProgram, { retryReservationId = null } = {}) {
  const email6 = String(user?.email || "").trim().toLowerCase();
  if (!email6 || body2.customer_email && String(body2.customer_email).trim().toLowerCase() !== email6) {
    fail5("REWARD_AUTH_REQUIRED", "Sign in to your own account to use an earned reward.");
  }
  const id6 = body2.active_reward?.id;
  if (!id6) fail5("REWARD_SELECTION_REQUIRED", "Please select your reward again.");
  const entities2 = base44.asServiceRole.entities;
  const [rewards, balances2, products] = await Promise.all([
    entities2.RewardTier.filter({ id: id6, is_active: true }, void 0, 2),
    entities2.UserPoints.filter({ customer_email: email6 }, void 0, 2),
    entities2.Product.filter({ is_available: true }, "sort_order", 250)
  ]);
  if (!Array.isArray(rewards) || rewards.length !== 1 || !Array.isArray(balances2) || balances2.length !== 1 || !Array.isArray(products) || products.length >= 250) {
    fail5("REWARD_DATA_UNAVAILABLE", "We could not confirm your reward. Please try again later.");
  }
  const total = integer2(balances2[0].total_points, "INVALID_REWARD_BALANCE");
  const reserved = integer2(balances2[0].reserved_points ?? 0, "INVALID_REWARD_BALANCE");
  if (reserved > total) fail5("INVALID_REWARD_BALANCE", "Your points balance could not be confirmed.");
  const reservations = balances2[0].reward_reservations ?? [];
  if (!Array.isArray(reservations) || reservations.some((hold) => !hold || typeof hold !== "object")) {
    fail5("INVALID_REWARD_BALANCE", "Your reward reservation needs review.");
  }
  const matching = retryReservationId ? reservations.filter((hold) => hold.reservation_id === retryReservationId) : [];
  if (matching.length > 1) fail5("INVALID_REWARD_BALANCE", "Your reward reservation needs review.");
  const own3 = matching[0];
  const restored = own3 && ["held", "consumed"].includes(own3.status) ? integer2(own3.points, "INVALID_REWARD_BALANCE", 1) : 0;
  const availablePoints = total - reserved + restored;
  const quote = quoteRewardCheckout({
    items: body2.items,
    products,
    reward: rewards[0],
    requestedReward: body2.active_reward,
    availablePoints,
    resolveProgram
  });
  return { ...quote, available_points_after_reward: availablePoints - quote.points_required };
}
async function priceRewardPayment(base44, email6, quote, body2, subscriptionPercent = 0, creditReservationId = null) {
  const subtotal = cents5(quote.subtotal);
  const rewardDiscount = cents5(quote.reward_discount);
  const percent = Number(subscriptionPercent);
  if (!Number.isFinite(percent) || percent < 0 || percent > 100) fail5("INVALID_SUBSCRIPTION_DISCOUNT", "Your account discount could not be confirmed.");
  const subDiscount = Math.min(subtotal - rewardDiscount, Math.round(subtotal * percent / 100));
  const requestedPoints = integer2(body2.points_used ?? 0, "INVALID_POINTS_SELECTION");
  if (requestedPoints !== cents5(body2.points_discount ?? 0)) fail5("INVALID_POINTS_SELECTION", "Please review your selected points discount.");
  if (requestedPoints > quote.available_points_after_reward) fail5("INSUFFICIENT_REWARD_POINTS", "The selected reward and points discount exceed your available points.");
  const afterSubscription = subtotal - rewardDiscount - subDiscount;
  if (requestedPoints > afterSubscription) fail5("POINTS_EXCEED_ORDER_VALUE", "Reduce the points discount to match the remaining merchandise total.");
  const requestedCredits = cents5(body2.credits_discount ?? 0);
  if (requestedCredits > afterSubscription - requestedPoints) fail5("CREDITS_EXCEED_ORDER_VALUE", "Reduce the credits to match the remaining merchandise total.");
  if (requestedCredits) {
    const available = await availableCheckoutCredit(base44.asServiceRole.entities, email6, creditReservationId);
    if (requestedCredits > cents5(available)) fail5("INSUFFICIENT_CHECKOUT_CREDITS", "Your available credits changed. Please review checkout.");
  }
  return {
    merchandise_total: dollars(afterSubscription - requestedPoints - requestedCredits),
    points_used: requestedPoints,
    points_discount: dollars(requestedPoints),
    credits_discount: dollars(requestedCredits),
    reward_discount: dollars(rewardDiscount),
    subscription_discount: dollars(subDiscount),
    reservation_points: quote.points_required + requestedPoints
  };
}
async function reservePaymentReward(base44, payment, quote, pricing, email6, secret) {
  if (!secret || !payment?.id || !payment.metadata?.reward_reservation_id) {
    fail5("REWARD_RESERVATION_UNAVAILABLE", "We could not secure your reward for this payment.");
  }
  const response = await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
    action: "reserve_reward_checkout",
    customer_email: email6,
    stripe_payment_intent_id: payment.id,
    reward_id: quote?.active_reward?.id || null,
    points: pricing.reservation_points,
    direct_points: pricing.points_used,
    internal_secret: secret
  });
  const data = response?.data || response;
  if (data?.success !== true || !["held", "consumed"].includes(data.reservation_status)) {
    fail5("REWARD_RESERVATION_UNCONFIRMED", "Your reward could not be secured. Payment was not started.");
  }
  return data;
}
async function priceMemberPayment(base44, email6, subtotal, body2, subscriptionPercent = 0, creditReservationId = null, pointsReservationId = null) {
  if (body2.active_reward || cents5(body2.reward_discount ?? 0) !== 0) {
    fail5("REWARD_SELECTION_REQUIRED", "Please select your earned reward again.");
  }
  const points = integer2(body2.points_used ?? 0, "INVALID_POINTS_SELECTION");
  let available = 0;
  if (points) {
    try {
      const account2 = await readPointsAccount(base44.asServiceRole.entities, email6);
      const matching = pointsReservationId ? (account2.reward_reservations || []).filter((row) => row.reservation_id === pointsReservationId) : [];
      if (matching.length > 1) throw new Error("duplicate_points_reservations");
      const own3 = matching[0];
      const restored = own3 && ["held", "consumed"].includes(own3.status) ? own3.points : 0;
      available = account2.total_points - (account2.reserved_points ?? 0) + restored;
    } catch {
      fail5("POINTS_BALANCE_UNAVAILABLE", "Your available points could not be confirmed. Please review checkout.");
    }
  }
  return priceRewardPayment(base44, email6, {
    subtotal,
    reward_discount: 0,
    points_required: 0,
    available_points_after_reward: available
  }, body2, subscriptionPercent, creditReservationId);
}

// joined:base44/functions/createPaymentIntent/birthdayCheckout.js
var fail6 = (code) => {
  throw new BirthdayEntitlementError(code);
};
var assert = (value, code = "birthday_checkout_context_unconfirmed") => {
  if (!value) fail6(code);
};
var marked = (item) => item?.isBirthdayReward === true || Boolean(item?.birthday_product_id) || item?.product_id === "__birthday_reward__";
var hasBirthdayCheckout = (items) => Array.isArray(items) && items.some(marked);
var money = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5 ? Math.round(value * 100) : NaN;
var one = (rows) => {
  assert(Array.isArray(rows) && rows.length === 1 && rows[0]?.id);
  return rows[0];
};
async function birthdayHistoryNeedsReview(entities2, email6, account2) {
  const holds = birthdayReservationState(account2).holds;
  for (const name of ["Order", "CheckoutSession"]) {
    const rows = await entities2[name].filter({ customer_email: email6 }, "-created_date", 250);
    if (!Array.isArray(rows) || rows.length >= 250) return true;
    const ids = /* @__PURE__ */ new Set();
    for (const row of rows) {
      if (!row?.id || row.customer_email !== email6 || ids.has(row.id)) return true;
      ids.add(row.id);
      const data = name === "Order" ? row : row.checkout_data;
      if (row.is_test_order === true || data?.internal_sandbox_checkout === true) continue;
      if (!Array.isArray(data?.items)) return true;
      const gifts = data.items.filter((item) => marked(item) || /birthday|🎂/i.test(String(item?.title || "")));
      if (!gifts.length) continue;
      const providerId = name === "Order" ? row.stripe_payment_intent_id || row.stripe_checkout_session_id : row.stripe_session_id;
      const hold = holds.find((item) => (item.checkout_session_id || item.payment_intent_id) === providerId);
      if (gifts.length !== 1 || !hold || gifts[0].product_id !== hold.product_id || gifts[0].birthday_product_id !== hold.product_id || gifts[0].isBirthdayReward !== true || gifts[0].quantity !== 1 || gifts[0].price !== 0) return true;
      if (name === "CheckoutSession" && (data.birthday_checkout?.revision !== BIRTHDAY_ENTITLEMENT_REVISION || data.birthday_reservation_id !== hold.reservation_id || data.checkout_context_hash !== hold.context_hash)) return true;
      if (name === "Order" && hold.status === "released" && (row.payment_captured === true || [row.payment_status, row.financial_status].some((status) => ["paid", "succeeded", "refunded", "partially_refunded"].includes(status)))) return true;
    }
  }
  return false;
}
async function readBirthdayCheckoutEligibility(entities2, authenticatedUser, now = Date.now()) {
  const email6 = String(authenticatedUser?.email || "").trim().toLowerCase();
  assert(authenticatedUser?.id && email6.includes("@"), "birthday_sign_in_required");
  const profiles = await entities2.UserProfile.filter({ customer_email: email6 }, void 0, 2);
  assert(Array.isArray(profiles) && profiles.length <= 1 && profiles.every((row) => row?.id && row.customer_email === email6), "birthday_profile_read_unconfirmed");
  const identity2 = {
    userId: authenticatedUser.id,
    birthday: profiles[0]?.birthday || authenticatedUser.birthday || null,
    signupDate: authenticatedUser.created_date
  };
  const account2 = await readPointsAccount(entities2, email6);
  assert(account2.customer_email === email6, "birthday_owner_mismatch");
  const eligibility = birthdayAvailability(account2, identity2, now);
  if (eligibility.eligible && await birthdayHistoryNeedsReview(entities2, email6, account2)) {
    return { identity: identity2, eligibility: { ...eligibility, eligible: false, status: "birthday_history_review_required" } };
  }
  return { identity: identity2, eligibility };
}
function quoteBirthdayCatalogCheckout({ items, products, eligibility, resolveProgram, decorateItem }) {
  assert(eligibility?.eligible === true && eligibility.status === "available", "birthday_not_available");
  assertBirthdayWindow(eligibility);
  assert(Array.isArray(items) && items.length <= 50, "birthday_selection_invalid");
  const selected = items.filter(marked);
  assert(selected.length === 1 && selected[0].quantity === 1 && selected[0].price === 0 && typeof selected[0].birthday_product_id === "string" && !selected[0].birthday_product_id.startsWith("__") && ["__birthday_reward__", selected[0].birthday_product_id].includes(selected[0].product_id) && !selected[0].isFreeReward && !selected[0].reward_id, "birthday_selection_invalid");
  assert(!hasProgramAddonFields(selected[0]), "birthday_selection_invalid");
  const gift = selected[0];
  const matches = Array.isArray(products) ? products.filter((product2) => product2.id === gift.birthday_product_id) : [];
  assert(matches.length === 1, "birthday_product_unavailable");
  const product = matches[0];
  assert(product.is_available === true && product.category === "juice" && /^(?:(?:12oz|12floz)(?:\/355ml)?|355ml)$/.test(String(product.size || "").toLowerCase().replace(/\s+/g, "")) && money(product.price) > 0, "birthday_product_ineligible");
  const giftIndex = items.indexOf(gift);
  const catalog = quoteCatalogCheckout({
    products,
    resolveProgram,
    decorateItem,
    items: items.map((item, index) => index === giftIndex ? { product_id: product.id, quantity: 1, price: product.price } : item)
  });
  const retailCents = money(product.price);
  const birthday = {
    revision: BIRTHDAY_ENTITLEMENT_REVISION,
    product_id: product.id,
    retail_value_cents: retailCents,
    cycle_year: eligibility.cycle_year,
    month_day: eligibility.month_day,
    window_start: eligibility.window_start,
    window_end: eligibility.window_end
  };
  return {
    ...catalog,
    subtotal: (money(catalog.subtotal) - retailCents) / 100,
    birthday_discount: retailCents / 100,
    birthday_checkout: birthday,
    items: catalog.items.map((item, index) => index === giftIndex ? {
      ...item,
      price: 0,
      isBirthdayReward: true,
      birthday_product_id: product.id,
      catalog_unit_price: product.price,
      birthday_discount_amount: product.price,
      cart_line_key: `birthday:${product.id}`
    } : item)
  };
}
async function loadBirthdayCheckoutQuote({
  base44,
  stripe: stripe2,
  authenticatedUser,
  body: body2,
  retryReservationId = null,
  catalogOptions = {},
  now = Date.now()
}) {
  assert(!body2.guest_checkout && authenticatedUser?.id && authenticatedUser?.email, "birthday_sign_in_required");
  assert(!body2.active_reward, "birthday_reward_combination_unavailable");
  const entities2 = base44.asServiceRole.entities;
  let { eligibility } = await readBirthdayCheckoutEligibility(entities2, authenticatedUser, now);
  if (!eligibility.eligible && retryReservationId) {
    const email6 = authenticatedUser.email.trim().toLowerCase();
    const account2 = await readPointsAccount(entities2, email6);
    const hold = birthdayReservationState(account2).holds.find((row) => row.reservation_id === retryReservationId);
    if (hold && ["held", "consumed"].includes(hold.status)) {
      const verified = await readVerifiedBirthdayPayment({
        entities: entities2,
        stripe: stripe2,
        customerEmail: email6,
        paymentIntentId: hold.checkout_session_id || hold.payment_intent_id
      });
      assert(
        hold.customer_app_user_id === authenticatedUser.id && Object.entries(birthdayReservationBinding(verified.request)).every(([key, value]) => hold[key] === value) && (hold.checkout_session_id ? ["open", "complete"] : ["requires_payment_method", "requires_confirmation", "requires_action", "succeeded"]).includes(verified.payment.status),
        "birthday_retry_unconfirmed"
      );
      eligibility = { ...hold, eligible: true, status: "available" };
    }
  }
  const products = await entities2.Product.filter({ is_available: true }, "sort_order", 250);
  assert(Array.isArray(products) && products.length < 250, "birthday_catalog_read_unconfirmed");
  return quoteBirthdayCatalogCheckout({ items: body2.items, products, eligibility, ...catalogOptions });
}
async function readVerifiedBirthdayPayment({ entities: entities2, stripe: stripe2, customerEmail, paymentIntentId }) {
  if (/^cs_[A-Za-z0-9_]+$/.test(paymentIntentId || "")) return readVerifiedNoPaymentBirthday({
    entities: entities2,
    stripe: stripe2,
    customerEmail,
    sessionId: paymentIntentId
  });
  assert(typeof customerEmail === "string" && customerEmail === customerEmail.trim().toLowerCase() && customerEmail.includes("@") && /^pi_[A-Za-z0-9_]+$/.test(paymentIntentId || ""));
  const payment = await stripe2.paymentIntents.retrieve(paymentIntentId);
  const meta = payment?.metadata || {};
  assert(payment?.id === paymentIntentId && payment.livemode === true && payment.currency === "usd" && meta.checkout_mode === "account" && meta.checkout_version === "3.0_embedded" && meta.customer_email === customerEmail && meta.internal_sandbox_checkout !== "true" && meta.is_test_order !== "true" && /^[a-f0-9]{64}$/.test(meta.checkout_context_hash || "") && Number.isSafeInteger(payment.amount) && payment.amount >= 50 && ["requires_payment_method", "requires_confirmation", "requires_action", "processing", "requires_capture", "succeeded", "canceled"].includes(payment.status));
  const session = one(await entities2.CheckoutSession.filter({ stripe_session_id: payment.id }, void 0, 2));
  const order = one(await entities2.Order.filter({ stripe_payment_intent_id: payment.id }, void 0, 2));
  const data = session.checkout_data;
  for (const row of [session, order, data]) assert(row?.customer_email === customerEmail && row.order_number === meta.order_number);
  assert(typeof meta.order_number === "string" && /^NV-[A-F0-9]{24}$/.test(meta.order_number) && one(await entities2.Order.filter({ order_number: meta.order_number }, void 0, 2)).id === order.id && one(await entities2.CheckoutSession.filter({ order_number: meta.order_number }, void 0, 2)).id === session.id);
  assert(data.guest_checkout === false && data.internal_sandbox_checkout !== true && !data.sandbox_test_id && order.is_test_order !== true && order.internal_sandbox_checkout !== true && order.status !== "refunded" && !["refunded", "partially_refunded"].includes(order.payment_status) && data.checkout_context_hash === meta.checkout_context_hash && money(data.total) === payment.amount && money(order.total) === payment.amount && typeof data.customer_app_user_id === "string" && data.customer_app_user_id);
  if (payment.status === "succeeded") assert(payment.amount_received === payment.amount && !["canceled", "cancelled"].includes(order.status));
  else if (payment.status !== "canceled") assert(order.status === "pending_payment" && order.payment_status === "pending" && order.payment_captured === false);
  else assert(order.payment_captured === false && ["pending_payment", "cancelled", "canceled"].includes(order.status) && ["pending", "cancelled", "canceled"].includes(order.payment_status));
  const snapshot3 = data.birthday_checkout;
  assert(snapshot3?.revision === BIRTHDAY_ENTITLEMENT_REVISION && /^birthday:[a-f0-9]{64}$/.test(data.birthday_reservation_id || "") && Number.isSafeInteger(snapshot3.retail_value_cents) && snapshot3.retail_value_cents > 0 && money(data.birthday_discount) === snapshot3.retail_value_cents);
  assert(meta.birthday_reservation_id === data.birthday_reservation_id);
  for (const items of [data.items, order.items]) {
    assert(Array.isArray(items) && items.length > 0 && items.length <= 50);
    const gifts = items.filter(marked);
    assert(gifts.length === 1);
    const gift = gifts[0];
    assert(gift.product_id === snapshot3.product_id && gift.birthday_product_id === snapshot3.product_id && gift.isBirthdayReward === true && gift.quantity === 1 && gift.price === 0 && gift.category === "juice" && typeof gift.title === "string" && gift.title.trim() && /^(?:(?:12oz|12floz)(?:\/355ml)?|355ml)$/.test(String(gift.size || "").toLowerCase().replace(/\s+/g, "")) && money(gift.catalog_unit_price) === snapshot3.retail_value_cents && money(gift.birthday_discount_amount) === snapshot3.retail_value_cents && !gift.isFreeReward && !gift.reward_id);
  }
  const request = {
    reservation_id: data.birthday_reservation_id,
    context_hash: meta.checkout_context_hash,
    customer_app_user_id: data.customer_app_user_id,
    product_id: snapshot3.product_id,
    retail_value_cents: snapshot3.retail_value_cents,
    cycle_year: snapshot3.cycle_year,
    month_day: snapshot3.month_day,
    window_start: snapshot3.window_start,
    window_end: snapshot3.window_end,
    payment_intent_id: payment.id,
    provider_status: payment.status
  };
  birthdayReservationBinding(request);
  return { payment, request };
}
async function reserveVerifiedBirthdayCheckout({ entities: entities2, stripe: stripe2, authenticatedUser, paymentIntentId, now = Date.now() }) {
  const customerEmail = String(authenticatedUser?.email || "").trim().toLowerCase();
  assert(authenticatedUser?.id && customerEmail.includes("@"), "birthday_sign_in_required");
  const verified = await readVerifiedBirthdayPayment({ entities: entities2, stripe: stripe2, customerEmail, paymentIntentId });
  assert(verified.request.customer_app_user_id === authenticatedUser.id, "birthday_owner_mismatch");
  const read2 = await readBirthdayCheckoutEligibility(entities2, authenticatedUser, now);
  if (read2.eligibility.status === "birthday_history_review_required") {
    const account2 = await readPointsAccount(entities2, customerEmail);
    const expected = { ...verified.request, status: "held", created_at: new Date(now).toISOString() };
    const withExpectedHold = { ...account2, birthday_reservations: [...birthdayReservationState(account2).holds, expected] };
    if (await birthdayHistoryNeedsReview(entities2, customerEmail, withExpectedHold)) fail6("birthday_history_review_required");
  }
  const result = await reserveBirthdayGift(entities2, customerEmail, verified.request, read2.identity, now);
  return {
    success: true,
    revision: BIRTHDAY_ENTITLEMENT_REVISION,
    reservation_status: result.reservation.status,
    idempotent: result.idempotent
  };
}
async function settleVerifiedBirthdayCheckout({ entities: entities2, stripe: stripe2, customerEmail, paymentIntentId, now = Date.now() }) {
  const verified = await readVerifiedBirthdayPayment({ entities: entities2, stripe: stripe2, customerEmail, paymentIntentId });
  if (!["succeeded", "canceled"].includes(verified.payment.status)) {
    return {
      success: true,
      deferred: true,
      revision: BIRTHDAY_ENTITLEMENT_REVISION,
      reason: "payment_still_retryable",
      writes_performed: false
    };
  }
  const result = await settleBirthdayGift(entities2, customerEmail, verified.request, now);
  return {
    success: true,
    revision: BIRTHDAY_ENTITLEMENT_REVISION,
    reservation_status: result.reservation.status,
    idempotent: result.idempotent
  };
}
async function verifyBirthdayCheckoutHold(options) {
  const verified = await readVerifiedBirthdayPayment(options);
  const account2 = await readPointsAccount(options.entities, options.customerEmail);
  const hold = birthdayReservationState(account2).holds.find((row) => row.reservation_id === verified.request.reservation_id);
  assert(hold?.status === "held" && Object.entries(birthdayReservationBinding(verified.request)).every(([key, value]) => hold[key] === value), "birthday_hold_unconfirmed");
}
async function readVerifiedNoPaymentBirthday({ entities: entities2, stripe: stripe2, customerEmail, sessionId }) {
  assert(/^cs_[A-Za-z0-9_]+$/.test(sessionId || "") && customerEmail === customerEmail?.trim().toLowerCase());
  const payment = await stripe2.checkout.sessions.retrieve(sessionId);
  const meta = payment?.metadata || {};
  const binding = verifiedNoPaymentBirthdayMetadata(meta, sessionId);
  assert(payment.id === sessionId && payment.livemode === true && payment.currency === "usd" && payment.mode === "payment" && payment.amount_total === 0 && payment.payment_intent === null && payment.customer_email === customerEmail && meta.customer_email === customerEmail && ["open", "complete", "expired"].includes(payment.status) && ["unpaid", "no_payment_required"].includes(payment.payment_status) && (payment.status !== "complete" || payment.payment_status === "no_payment_required"));
  if (payment.status !== "expired" && await noPaymentRouteOutcome(entities2, payment) !== "released") {
    const context2 = one(await entities2.CheckoutSession.filter({ stripe_session_id: sessionId }, void 0, 2));
    const order = one(await entities2.Order.filter({ stripe_checkout_session_id: sessionId }, void 0, 2));
    const data = context2.checkout_data;
    verifiedNoPaymentBirthdaySnapshot(data, meta);
    assert([context2, order].every((row) => row.customer_email === customerEmail && row.order_number === meta.order_number) && order.total === 0 && order.payment_captured === false && !order.stripe_payment_intent_id && order.is_test_order !== true && order.is_abandoned_checkout !== true && order.do_not_recover !== true && !["cancelled", "canceled", "failed", "refunded"].includes(order.status) && !(Number(order.amount_refunded || 0) > 0) && JSON.stringify(order.items) === JSON.stringify(data.items));
  }
  return { payment, request: { ...binding, provider_status: payment.status } };
}
async function reserveNoPaymentBirthdayCheckout({ entities: entities2, stripe: stripe2, authenticatedUser, sessionId, now = Date.now() }) {
  const customerEmail = String(authenticatedUser?.email || "").trim().toLowerCase();
  assert(authenticatedUser?.id && customerEmail.includes("@"), "birthday_sign_in_required");
  const verified = await readVerifiedNoPaymentBirthday({ entities: entities2, stripe: stripe2, customerEmail, sessionId });
  assert(verified.request.customer_app_user_id === authenticatedUser.id, "birthday_owner_mismatch");
  const read2 = await readBirthdayCheckoutEligibility(entities2, authenticatedUser, now);
  if (read2.eligibility.status === "birthday_history_review_required") {
    const account2 = await readPointsAccount(entities2, customerEmail);
    const expected = { ...verified.request, status: "held", created_at: new Date(now).toISOString() };
    if (await birthdayHistoryNeedsReview(entities2, customerEmail, {
      ...account2,
      birthday_reservations: [...birthdayReservationState(account2).holds, expected]
    })) fail6("birthday_history_review_required");
  }
  const result = await reserveBirthdayGift(entities2, customerEmail, verified.request, read2.identity, now);
  return { success: true, reservation_status: result.reservation.status, idempotent: result.idempotent };
}
async function settleNoPaymentBirthdayCheckout({ entities: entities2, stripe: stripe2, customerEmail, sessionId, now = Date.now() }) {
  const verified = await readVerifiedNoPaymentBirthday({ entities: entities2, stripe: stripe2, customerEmail, sessionId });
  assert(["complete", "expired"].includes(verified.payment.status), "birthday_provider_outcome_required");
  const outcome2 = await noPaymentRouteOutcome(entities2, verified.payment);
  if (outcome2 === "held") return { success: true, deferred: true, reservation_status: "held" };
  const result = await settleBirthdayGift(entities2, customerEmail, { ...verified.request, route_review_outcome: outcome2 }, now);
  return { success: true, reservation_status: result.reservation.status, idempotent: result.idempotent };
}

// joined:base44/functions/createPaymentIntent/routeTerminalReceipt.js
var ROUTE_TERMINAL_REVISION = "2026-10-19.route-terminal-receipt-v1";
var operational = /* @__PURE__ */ new Set([
  "order_received",
  "scheduled_for_juicing",
  "in_production",
  "bottled_packed",
  "out_for_delivery",
  "arriving_soon",
  "delivered",
  "ready_for_pickup",
  "picked_up"
]);
var absent = (value) => value === void 0 || value === null || value === "";
var noFlag = (value) => value === void 0 || value === null || value === false;
var zero = (value) => value === void 0 || value === null || value === 0;
var cents6 = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5 ? Math.round(value * 100) : NaN;
var stamp = (value) => typeof value === "string" && value.length <= 40 && Number.isFinite(Date.parse(value));
var text = (value, max) => typeof value === "string" && value.trim().length > 0 && value.length <= max && !/[\u0000-\u001f\u007f]/.test(value);
var id3 = (value) => typeof value === "string" ? value : value?.id;
var same4 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function providerSnapshot(payment) {
  return {
    id: payment?.id,
    livemode: payment?.livemode,
    currency: payment?.currency,
    capture_method: payment?.capture_method,
    status: payment?.status,
    amount: payment?.amount,
    amount_received: payment?.amount_received,
    amount_capturable: payment?.amount_capturable,
    latest_charge: id3(payment?.latest_charge),
    invoice: id3(payment?.invoice),
    metadata: payment?.metadata
  };
}
function snapshot2(proof3) {
  return {
    provider: providerSnapshot(proof3.provider),
    noPayment: proof3.noPayment,
    order: proof3.order,
    context: proof3.context,
    data: proof3.data,
    dar: proof3.dar
  };
}
function common(ctx, proof3) {
  const { order, context: context2, data, dar, provider: payment, noPayment } = proof3;
  const meta = payment.metadata ?? {};
  const decision = dar.review_decision;
  if (ctx.guest !== false || noPayment !== false || payment.livemode !== true || payment.currency !== "usd" || payment.capture_method !== "manual" || !/^pi_[A-Za-z0-9_]+$/.test(payment.id ?? "") || !Number.isSafeInteger(payment.amount) || payment.amount < 50 || payment.amount_capturable !== 0 || !absent(payment.invoice) || !text(data.customer_app_user_id, 200) || !/^NV-[A-F0-9]{24}$/.test(ctx.orderNumber ?? "") || ctx.orderNumber !== order.order_number || ctx.orderNumber !== context2.order_number || ctx.orderNumber !== meta.order_number || data.order_number !== ctx.orderNumber || ctx.email !== order.customer_email || ctx.email !== context2.customer_email || ctx.email !== data.customer_email || ctx.email !== meta.customer_email || context2.stripe_session_id !== payment.id || order.stripe_payment_intent_id !== payment.id || dar.checkout_provider_id !== payment.id || dar.stripe_payment_intent_id !== payment.id || data.guest_checkout !== false || !same4(ctx.data, data) || !same4(ctx.order, order) || !same4(ctx.session, context2) || !same4(providerSnapshot(ctx.payment), providerSnapshot(payment)) || dar.request_number !== "DAR-" + ctx.orderNumber.slice(3) || dar.request_number !== meta.route_review_request || !/^[a-f0-9]{24}$/.test(dar.id ?? "") || !/^[a-f0-9]{64}$/.test(data.checkout_context_hash ?? "") || dar.checkout_context_hash !== data.checkout_context_hash || meta.checkout_context_hash !== data.checkout_context_hash || cents6(order.total) !== payment.amount || cents6(data.total) !== payment.amount || cents6(dar.estimated_total) !== payment.amount || !same4(order.items, data.items) || dar.requested_delivery_date !== data.assigned_delivery_date || dar.requested_production_date !== data.assigned_production_day || dar.requested_delivery_window !== data.delivery_window_label || !decision || decision.complete !== true || !text(decision.actor, 200) || !text(decision.reason, 1e3) || !stamp(decision.created_at)) return false;
  if (["reward_reservation_id", "credit_reservation_id", "birthday_reservation_id"].some((key) => !absent(data[key]) || !absent(meta[key])) || ![
    data.active_reward,
    data.reward_checkout,
    data.birthday_checkout,
    order.reward_settlement,
    order.stripe_subscription_id,
    data.stripe_subscription_id,
    data.sandbox_test_id,
    data.native_sandbox_attempt_key,
    data.native_sandbox_state
  ].every(absent) || ![
    data.reward_discount,
    data.credits_discount,
    data.birthday_discount,
    order.amount_refunded,
    order.refund_amount,
    order.refund_processing_revision
  ].every(zero) || ![
    order.is_test_order,
    order.internal_sandbox_checkout,
    order.refund_review_required,
    data.is_test_order,
    data.internal_sandbox_checkout
  ].every(noFlag) || ![
    order.deleted_at,
    order.stripe_refund_id,
    order.refunded_at,
    order.refund_event_id,
    order.refund_type,
    order.refund_processing
  ].every(absent) || !(absent(order.refund_status) || order.refund_status === "none") || !(absent(order.refund_review_status) || order.refund_review_status === "none")) return false;
  return true;
}
function outcome(proof3) {
  const { provider: payment, dar, order, data } = proof3;
  const decision = dar.review_decision;
  if (dar.status === "captured") {
    const confirmation = dar.provider_confirmation;
    if (decision.kind !== "approve" || payment.status !== "succeeded" || payment.amount_received !== payment.amount || order.payment_captured !== true || order.payment_status !== "paid" || order.financial_status !== "paid" || !operational.has(order.status) || dar.stripe_authorization_status !== "succeeded" || dar.admin_decision !== "approved" || dar.approved_by !== decision.actor || dar.approved_at !== decision.created_at || cents6(dar.approved_total) !== payment.amount || cents6(dar.approved_delivery_fee) !== cents6(data.delivery_fee) || cents6(dar.amount_captured) !== payment.amount || ![order.is_abandoned_checkout, order.abandoned_checkout, order.do_not_recover].every(noFlag) || !absent(order.canceled_at) || !/^ch_[A-Za-z0-9_]+$/.test(id3(payment.latest_charge) ?? "") || confirmation?.provider_id !== payment.id || !/^evt_[A-Za-z0-9_]+$/.test(confirmation.event_id ?? "") || confirmation.event_type !== "payment_intent.amount_capturable_updated" || !Number.isSafeInteger(confirmation.created) || confirmation.created <= 0 || confirmation.created * 1e3 > Date.parse(decision.created_at)) return null;
    return "paid";
  }
  if (!["denied", "expired"].includes(dar.status) || payment.status !== "canceled" || payment.amount_received !== 0 || order.payment_captured !== false || order.status !== "cancelled" || order.payment_status !== "cancelled" || order.financial_status !== "cancelled" || order.do_not_recover !== true || order.abandoned_checkout !== true || dar.stripe_authorization_status !== "canceled" || dar.admin_decision !== "denied" || dar.denied_by !== decision.actor || dar.denied_at !== decision.created_at || dar.amount_captured !== 0 || !(dar.status === "expired" ? decision.kind === "expire" : ["deny", "cancel"].includes(decision.kind))) return null;
  return "cancelled";
}
async function readRouteTerminalReceipt(ctx, readRouteReview2, hasBirthdayCheckout2) {
  try {
    if (!ctx?.route || !["captured", "denied", "expired"].includes(ctx.route.dar?.status) || typeof readRouteReview2 !== "function" || typeof hasBirthdayCheckout2 !== "function" || hasBirthdayCheckout2(ctx.data?.items)) return null;
    const payment = await ctx.stripe.paymentIntents.retrieve(ctx.payment.id);
    const first = await readRouteReview2(ctx.entities, payment);
    if (!same4(snapshot2(ctx.route), snapshot2(first)) || !common(ctx, first)) return null;
    const result = outcome(first);
    if (!result) return null;
    if (result === "paid") {
      const chargeID = id3(payment.latest_charge);
      const charge = await ctx.stripe.charges.retrieve(chargeID);
      if (charge?.id !== chargeID || id3(charge.payment_intent) !== payment.id || charge.livemode !== true || charge.currency !== "usd" || charge.paid !== true || charge.captured !== true || charge.status !== "succeeded" || charge.amount !== payment.amount || charge.amount_refunded !== 0 || charge.refunded !== false || charge.disputed !== false) return null;
      const refunds = await ctx.stripe.refunds.list({ charge: chargeID, limit: 1 });
      if (!Array.isArray(refunds?.data) || refunds.data.length !== 0 || refunds.has_more !== false) return null;
    }
    const finalPayment = await ctx.stripe.paymentIntents.retrieve(payment.id);
    const final = await readRouteReview2(ctx.entities, finalPayment);
    if (!same4(snapshot2(first), snapshot2(final)) || !common(ctx, final) || outcome(final) !== result) return null;
    return {
      revision: ROUTE_TERMINAL_REVISION,
      outcome: result,
      order_number: ctx.orderNumber,
      request_number: final.dar.request_number,
      approval_id: final.dar.id,
      total_minor_units: payment.amount,
      currency: "usd",
      route_decision: final.dar.review_decision.kind,
      delivery_approved: result === "paid",
      provider_authorization_cancelled: result === "cancelled"
    };
  } catch {
    return null;
  }
}

// joined:base44/shared/canceledCheckout.js
var assert2 = (value) => {
  if (!value) throw new Error("paid_checkout_recovery_unconfirmed");
};
var one2 = (rows) => {
  assert2(Array.isArray(rows) && rows.length === 1 && rows[0]?.id);
  return rows[0];
};
var zero2 = (value) => value == null || Number.isFinite(Number(value)) && Number(value) === 0;
function canFinalizeCanceledCheckout(order) {
  return ["pending_payment", "cancelled"].includes(order?.status) && (order.payment_status === "pending" && order.financial_status === "pending" || order.status === "cancelled" && order.payment_status === "cancelled" && order.financial_status === "cancelled") && order.payment_captured === false && zero2(order.amount_refunded) && zero2(order.refund_amount) && !order.stripe_refund_id && !order.refunded_at && (!order.refund_status || order.refund_status === "none");
}
var complete = (order) => canFinalizeCanceledCheckout(order) && order.status === "cancelled" && order.payment_status === "cancelled" && order.financial_status === "cancelled" && order.do_not_recover === true && order.abandoned_checkout === true;
async function finalizeCanceledCheckout({ entities: entities2, payment, now = Date.now() }) {
  const meta = payment?.metadata || {};
  assert2(/^pi_[A-Za-z0-9_]+$/.test(payment?.id || "") && payment.status === "canceled" && payment.livemode === true && payment.currency === "usd" && payment.amount_received === 0 && Number.isSafeInteger(payment.amount) && payment.amount >= 50 && meta.checkout_version === "3.0_embedded" && ["guest", "account"].includes(meta.checkout_mode) && /^NV-[A-F0-9]{24}$/.test(meta.order_number || "") && typeof meta.customer_email === "string" && meta.customer_email.length > 0 && meta.customer_email === meta.customer_email.trim().toLowerCase() && /^[a-f0-9]{64}$/.test(meta.checkout_context_hash || "") && meta.internal_sandbox_checkout !== "true" && meta.is_test_order !== "true");
  const session = one2(await entities2.CheckoutSession.filter({ stripe_session_id: payment.id }, void 0, 2));
  const data = session.checkout_data;
  assert2(session.order_number === meta.order_number && session.customer_email === meta.customer_email && data?.order_number === meta.order_number && data.customer_email === meta.customer_email && data.checkout_context_hash === meta.checkout_context_hash && data.guest_checkout === (meta.checkout_mode === "guest") && data.internal_sandbox_checkout !== true && !data.sandbox_test_id && creditCents(data.total) === payment.amount);
  assert2(one2(await entities2.CheckoutSession.filter({ order_number: meta.order_number }, void 0, 2)).id === session.id);
  let order = one2(await entities2.Order.filter({ stripe_payment_intent_id: payment.id }, void 0, 2));
  const orderId = order.id;
  const identity2 = (current) => {
    assert2(current.id === orderId && current.order_number === meta.order_number && current.customer_email === meta.customer_email && current.stripe_payment_intent_id === payment.id && current.is_test_order !== true && current.internal_sandbox_checkout !== true && creditCents(current.total) === payment.amount && canFinalizeCanceledCheckout(current));
  };
  assert2(one2(await entities2.Order.filter({ order_number: meta.order_number }, void 0, 2)).id === order.id);
  identity2(order);
  assert2(typeof entities2.Order.updateMany === "function");
  for (let attempt = 0; attempt < 2; attempt++) {
    if (complete(order)) return { order, updated: false };
    const filter = {
      id: order.id,
      order_number: order.order_number,
      customer_email: order.customer_email,
      stripe_payment_intent_id: payment.id,
      total: order.total,
      status: order.status,
      payment_status: order.payment_status,
      financial_status: order.financial_status,
      payment_captured: false
    };
    if (order.updated_date !== void 0) filter.updated_date = order.updated_date;
    for (const field of ["amount_refunded", "refund_amount", "stripe_refund_id", "refunded_at", "refund_status"]) {
      filter[field] = order[field] === void 0 ? { $exists: false } : order[field];
    }
    const result = await entities2.Order.updateMany(filter, { $set: {
      status: "cancelled",
      payment_status: "cancelled",
      financial_status: "cancelled",
      do_not_recover: true,
      abandoned_checkout: true,
      ...order.status !== "cancelled" ? { status_history: [...order.status_history || [], {
        status: "cancelled",
        timestamp: new Date(now).toISOString(),
        message: "Payment cancelled before capture; checkout cancellation verified."
      }] } : {}
    } });
    assert2(result?.success === true && result.has_more === false && [0, 1].includes(result.updated));
    const confirmed = one2(await entities2.Order.filter({ id: order.id }, void 0, 2));
    identity2(confirmed);
    if (complete(confirmed)) return { order: confirmed, updated: result.updated === 1 };
    order = confirmed;
  }
  assert2(false);
}

// joined:base44/functions/createPaymentIntent/paidCheckoutRecovery.js
var PAID_RECOVERY_REVISION = "2026-09-08.paid-checkout-recovery-v1";
var keyPattern = /^[A-Za-z0-9_-]{20,200}$/;
var orderPattern = /^NV-[A-F0-9]{24}$/;
var resumable = /* @__PURE__ */ new Set(["requires_payment_method", "requires_confirmation", "requires_action"]);
var assert3 = (value) => {
  if (!value) throw new Error("paid_checkout_recovery_unconfirmed");
};
var hash = async (value) => [...new Uint8Array(await crypto.subtle.digest(
  "SHA-256",
  new TextEncoder().encode(value)
))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
var equal = (left, right) => {
  if (typeof left !== "string" || typeof right !== "string" || left.length !== right.length) return false;
  let difference = 0;
  for (let i = 0; i < left.length; i++) difference |= left.charCodeAt(i) ^ right.charCodeAt(i);
  return difference === 0;
};
var one3 = (rows) => {
  assert3(Array.isArray(rows) && rows.length === 1 && rows[0]?.id);
  return rows[0];
};
var pending2 = (order) => order.status === "pending_payment" && order.payment_status === "pending" && order.financial_status === "pending" && order.payment_captured === false;
async function proof({ base44, stripe: stripe2, user, body: body2, now = Date.now() }) {
  const entities2 = base44.asServiceRole.entities;
  assert3(keyPattern.test(body2.checkout_idempotency_key || ""));
  const guest = body2.guest_checkout === true;
  let email6 = String(user?.email || "").trim().toLowerCase();
  let orderNumber;
  if (guest) {
    assert3(keyPattern.test(body2.guest_order_token || "") && orderPattern.test(body2.order_number || ""));
    orderNumber = body2.order_number;
  } else {
    assert3(user?.id && email6 && !body2.guest_order_token);
    orderNumber = `NV-${(await hash(`${email6}:${body2.checkout_idempotency_key}`)).slice(0, 24).toUpperCase()}`;
  }
  const session = one3(await entities2.CheckoutSession.filter({ order_number: orderNumber }, void 0, 2));
  const data = session.checkout_data;
  assert3(data && data.order_number === orderNumber && data.checkout_idempotency_key === body2.checkout_idempotency_key && data.guest_checkout === guest && data.internal_sandbox_checkout !== true && !data.sandbox_test_id && data.paid_recovery_revision === PAID_RECOVERY_REVISION && /^[a-f0-9]{64}$/.test(data.checkout_context_hash || ""));
  if (guest) {
    assert3(Date.parse(session.expires_at) > now && equal(data.guest_order_token_hash, await hash(body2.guest_order_token)));
    email6 = data.customer_email;
    assert3(typeof email6 === "string" && email6 === email6.trim().toLowerCase());
    assert3(orderNumber === `NV-${(await hash(`${email6}:${body2.checkout_idempotency_key}`)).slice(0, 24).toUpperCase()}`);
  } else assert3(data.customer_app_user_id === user.id);
  assert3(session.customer_email === email6 && data.customer_email === email6);
  assert3(/^pi_[A-Za-z0-9_]+$/.test(session.stripe_session_id || ""));
  const order = one3(await entities2.Order.filter({ order_number: orderNumber }, void 0, 2));
  assert3(order.customer_email === email6 && order.stripe_payment_intent_id === session.stripe_session_id && order.is_test_order !== true && order.internal_sandbox_checkout !== true && !["refunded", "partially_refunded"].includes(order.payment_status) && order.status !== "refunded");
  assert3(one3(await entities2.Order.filter({ stripe_payment_intent_id: session.stripe_session_id }, void 0, 2)).id === order.id);
  assert3(one3(await entities2.CheckoutSession.filter({ stripe_session_id: session.stripe_session_id }, void 0, 2)).id === session.id);
  const payment = await stripe2.paymentIntents.retrieve(session.stripe_session_id);
  const meta = payment?.metadata || {};
  assert3(payment?.id === session.stripe_session_id && payment.livemode === true && payment.currency === "usd" && meta.checkout_version === "3.0_embedded" && meta.checkout_mode === (guest ? "guest" : "account") && meta.customer_email === email6 && meta.order_number === orderNumber && meta.checkout_context_hash === data.checkout_context_hash && meta.internal_sandbox_checkout !== "true" && meta.is_test_order !== "true" && Number.isSafeInteger(payment.amount) && payment.amount >= 50 && creditCents(data.total) === payment.amount && creditCents(order.total) === payment.amount && ["requires_payment_method", "requires_confirmation", "requires_action", "processing", "requires_capture", "succeeded", "canceled"].includes(payment.status));
  if (payment.status === "succeeded") assert3(payment.amount_received === payment.amount);
  if (resumable.has(payment.status)) assert3(pending2(order) && canFinalizeCanceledCheckout(order));
  if (payment.status === "canceled") assert3(payment.amount_received === 0 && canFinalizeCanceledCheckout(order));
  assert3(Array.isArray(data.items) && data.items.length > 0 && data.items.length <= 50 && data.items.every((item) => typeof item.title === "string" && item.title.trim() && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100 && Number.isFinite(item.price) && item.price >= 0));
  if (Object.hasOwn(body2, "native_route_origin")) {
    assert3(body2.native_route_origin === NATIVE_ROUTE_ORIGIN);
    assertNativeRouteOrigin({ provider: payment, order, context: session, data });
  }
  const routeRows = payment.metadata.route_review_request ? await entities2.DeliveryApprovalRequest.filter({ request_number: payment.metadata.route_review_request }, void 0, 2) : [];
  assert3(Array.isArray(routeRows) && routeRows.length <= 1);
  const route = routeRows.length ? await readRouteReview(entities2, payment) : null;
  if (payment.metadata.route_review_request && !route) assert3(resumable.has(payment.status) || payment.status === "canceled");
  return { entities: entities2, stripe: stripe2, session, data, order, payment, email: email6, guest, orderNumber, now, route };
}
async function verifyPaidCheckoutHolds(ctx) {
  const { entities: entities2, payment, data, email: email6, guest } = ctx;
  const meta = payment.metadata;
  for (const field of ["reward_reservation_id", "credit_reservation_id", "birthday_reservation_id"]) assert3((meta[field] || null) === (data[field] || null));
  if (guest) assert3(!meta.reward_reservation_id && !meta.credit_reservation_id && !meta.birthday_reservation_id && !hasBirthdayCheckout(data.items));
  if (meta.birthday_reservation_id || hasBirthdayCheckout(data.items)) {
    assert3(meta.birthday_reservation_id);
    await verifyBirthdayCheckoutHold({ entities: entities2, stripe: ctx.stripe, customerEmail: email6, paymentIntentId: payment.id });
  }
  if (meta.reward_reservation_id) {
    const account2 = await readPointsAccount(entities2, email6);
    const hold = account2.reward_reservations.find((row) => row.reservation_id === meta.reward_reservation_id);
    assert3(hold?.status === "held" && hold.payment_intent_id === payment.id && hold.context_hash === data.checkout_context_hash && hold.points === data.reward_reservation_points);
  }
  if (meta.credit_reservation_id) {
    const account2 = one3(await entities2.NuViraCredit.filter({ customer_email: email6 }, void 0, 2));
    const hold = creditAccountState(account2).holds.find((row) => row.reservation_id === meta.credit_reservation_id);
    assert3(hold?.status === "held" && hold.payment_intent_id === payment.id && hold.context_hash === data.checkout_context_hash && hold.amount_cents === creditCents(data.credits_discount) && hold.amount_cents === Number(meta.credit_reservation_cents));
  }
}
function ownedOrdinaryOrderFinalized(ctx) {
  const { order, session, data, payment, email: email6, orderNumber, guest, route } = ctx;
  const unsetOrFalse = (value) => value === void 0 || value === null || value === false;
  const absent2 = (value) => value === void 0 || value === null || value === "";
  const zeroOrUnset = (value) => value === void 0 || value === null || value === 0;
  const operational2 = /* @__PURE__ */ new Set([
    "order_received",
    "scheduled_for_juicing",
    "in_production",
    "bottled_packed",
    "out_for_delivery",
    "arriving_soon",
    "delivered",
    "ready_for_pickup",
    "picked_up"
  ]);
  if (guest || route || !absent2(payment.metadata.route_review_request) || payment.status !== "succeeded" || payment.livemode !== true || payment.currency !== "usd" || payment.amount_received !== payment.amount || order.order_number !== orderNumber || session.order_number !== orderNumber || order.customer_email !== email6 || session.customer_email !== email6 || data.customer_email !== email6 || order.stripe_payment_intent_id !== payment.id || session.stripe_session_id !== payment.id || typeof order.total !== "number" || typeof data.total !== "number" || creditCents(order.total) !== payment.amount || creditCents(data.total) !== payment.amount || order.payment_captured !== true || order.payment_status !== "paid" || order.financial_status !== "paid" || !operational2.has(order.status)) return false;
  if (![
    order.is_test_order,
    order.internal_sandbox_checkout,
    order.is_abandoned_checkout,
    order.abandoned_checkout,
    order.do_not_recover,
    order.refund_review_required,
    data.internal_sandbox_checkout
  ].every(unsetOrFalse) || ![
    order.canceled_at,
    order.deleted_at,
    order.stripe_refund_id,
    order.refunded_at,
    order.refund_event_id,
    order.refund_type,
    order.refund_processing,
    data.sandbox_test_id,
    data.native_sandbox_attempt_key,
    data.native_sandbox_state
  ].every(absent2) || ![order.amount_refunded, order.refund_amount, order.refund_processing_revision].every(zeroOrUnset) || !(absent2(order.refund_status) || order.refund_status === "none") || !(absent2(order.refund_review_status) || order.refund_review_status === "none")) return false;
  if (["reward_reservation_id", "credit_reservation_id", "birthday_reservation_id"].some((key) => !absent2(data[key]) || !absent2(payment.metadata[key])) || !absent2(data.active_reward) || !absent2(data.reward_checkout) || !absent2(data.birthday_checkout) || ![data.reward_discount, data.credits_discount, data.birthday_discount].every(zeroOrUnset) || hasBirthdayCheckout(data.items)) return false;
  return true;
}
async function ownedRewardPaymentReceipt(ctx) {
  try {
    const { entities: entities2, stripe: stripe2, order, session, data, payment, email: email6, orderNumber, guest, route } = ctx;
    const absent2 = (value) => value === void 0 || value === null || value === "";
    const unsetOrFalse = (value) => value === void 0 || value === null || value === false;
    const zeroOrUnset = (value) => value === void 0 || value === null || value === 0;
    const integer3 = (value) => Number.isSafeInteger(value) && value >= 0;
    const text3 = (value, maximum) => typeof value === "string" && value.trim().length > 0 && value.length <= maximum && !/[\u0000-\u001f\u007f]/.test(value);
    const cents9 = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0 && Number.isSafeInteger(Math.round(value * 100)) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5 ? Math.round(value * 100) : NaN;
    const same8 = (left, right) => JSON.stringify(left) === JSON.stringify(right);
    const stamp2 = (value) => typeof value === "string" && value.length <= 40 && Number.isFinite(Date.parse(value));
    const objectID = (value) => typeof value === "string" ? value : value?.id;
    const meta = payment.metadata;
    if (guest || route || !absent2(meta.route_review_request) || !absent2(data.route_review) || payment.status !== "succeeded" || payment.livemode !== true || payment.currency !== "usd" || payment.amount_received !== payment.amount || !absent2(payment.invoice) || order.order_number !== orderNumber || session.order_number !== orderNumber || order.customer_email !== email6 || session.customer_email !== email6 || data.customer_email !== email6 || order.stripe_payment_intent_id !== payment.id || session.stripe_session_id !== payment.id || cents9(order.total) !== payment.amount || cents9(data.total) !== payment.amount || order.payment_captured !== true || order.payment_status !== "paid" || order.financial_status !== "paid" || ![
      "order_received",
      "scheduled_for_juicing",
      "in_production",
      "bottled_packed",
      "out_for_delivery",
      "arriving_soon",
      "delivered",
      "ready_for_pickup",
      "picked_up"
    ].includes(order.status)) return null;
    if (![
      order.is_test_order,
      order.internal_sandbox_checkout,
      order.is_abandoned_checkout,
      order.abandoned_checkout,
      order.do_not_recover,
      order.refund_review_required,
      data.internal_sandbox_checkout
    ].every(unsetOrFalse) || ![
      order.canceled_at,
      order.deleted_at,
      order.stripe_refund_id,
      order.refunded_at,
      order.refund_event_id,
      order.refund_type,
      order.refund_processing,
      data.sandbox_test_id,
      data.native_sandbox_attempt_key,
      data.native_sandbox_state
    ].every(absent2) || ![order.amount_refunded, order.refund_amount, order.refund_processing_revision].every(zeroOrUnset) || !(absent2(order.refund_status) || order.refund_status === "none") || !(absent2(order.refund_review_status) || order.refund_review_status === "none")) return null;
    if (["credit_reservation_id", "birthday_reservation_id"].some((key2) => !absent2(data[key2]) || !absent2(meta[key2])) || !absent2(data.birthday_checkout) || !absent2(order.reward_settlement) || ![data.points_used, data.points_discount, data.reward_discount, data.credits_discount, data.birthday_discount].every(zeroOrUnset) || hasBirthdayCheckout(data.items)) return null;
    const reward = data.active_reward, quote = data.reward_checkout, points = data.reward_reservation_points;
    if (!reward || !/^[a-f0-9]{24}$/.test(reward.id || "") || !["free_shot", "free_bottle", "bundle_upgrade", "vip_box"].includes(reward.reward_type) || !integer3(points) || points < 1 || points > 1e9 || reward.points_required !== points || !quote || quote.revision !== "2026-09-08.reward-checkout-v1" || !same8(quote.active_reward, reward) || quote.points_required !== points || quote.free_delivery !== false || quote.points_multiplier !== 1 || quote.reward_discount !== 0 || !same8(quote.items, data.items) || !same8(order.items, data.items) || data.reward_reservation_id !== "reward:" + await hash(email6 + ":" + data.checkout_idempotency_key) || meta.reward_reservation_id !== data.reward_reservation_id) return null;
    let gross = 0, discount = 0, earnedQuantity = 0, paidBottles = 0, halfUnits = 0;
    const seen = /* @__PURE__ */ new Set();
    const baseKeys = [
      "product_id",
      "title",
      "price",
      "quantity",
      "image_url",
      "category",
      "size",
      "shopify_product_id",
      "shopify_variant_id",
      "meta_catalog_content_id"
    ];
    const rewardKeys = ["reward_id", "reward_type", "isFreeReward", "catalog_unit_price", "reward_discount_amount", "cart_line_key"];
    for (const item of data.items) {
      const earned = Object.hasOwn(item, "reward_id");
      const lineID = earned ? "reward:" + reward.id + ":" + item.product_id : item.product_id;
      const allowed = earned ? [...baseKeys, ...rewardKeys] : baseKeys;
      const net = cents9(item.price), retail = earned ? cents9(item.catalog_unit_price) : net;
      if (!/^[a-f0-9]{24}$/.test(item.product_id || "") || seen.has(lineID) || Object.keys(item).some((key2) => !allowed.includes(key2)) || !text3(item.title, 180) || !(item.size === null || text3(item.size, 100)) || !["juice", "shot", "seasonal", "apparel", "merch"].includes(item.category) || !integer3(item.quantity) || item.quantity < 1 || item.quantity > 100 || !integer3(net) || !integer3(retail) || retail > 1e7) return null;
      seen.add(lineID);
      let lineDiscount = 0;
      if (earned) {
        const half = reward.reward_type === "bundle_upgrade", shot2 = reward.reward_type === "free_shot";
        const size2 = String(item.size || "").toLowerCase().replace(/\s+/g, "");
        const eligible = shot2 ? /^(?:(?:2oz|2floz)(?:\/60ml)?|60ml)$/.test(size2) : /^(?:(?:12oz|12floz)(?:\/355ml)?|355ml)$/.test(size2);
        lineDiscount = (half ? Math.floor(retail / 2) : retail) * item.quantity;
        if (!eligible || item.category !== (shot2 ? "shot" : "juice") || item.reward_id !== reward.id || item.reward_type !== reward.reward_type || item.isFreeReward !== !half || item.cart_line_key !== lineID || net !== retail - (half ? Math.floor(retail / 2) : retail) || cents9(item.reward_discount_amount) !== lineDiscount) return null;
        earnedQuantity += item.quantity;
      } else if (item.category === "juice") paidBottles += item.quantity;
      gross += retail * item.quantity;
      discount += lineDiscount;
      halfUnits += (item.category === "juice" ? 2 : item.category === "shot" ? 1 : 0) * item.quantity;
    }
    const expectedQuantity = reward.reward_type === "vip_box" ? 6 : reward.reward_type === "bundle_upgrade" ? 3 : 1;
    if (earnedQuantity !== expectedQuantity || reward.reward_type === "bundle_upgrade" && paidBottles < 3 || halfUnits < 6 || quote.physical_units !== halfUnits / 2 || !integer3(gross) || !integer3(discount) || cents9(quote.catalog_subtotal) !== gross || cents9(quote.reward_item_discount) !== discount || cents9(quote.subtotal) !== gross - discount || cents9(quote.merchandise_total) !== gross - discount || cents9(data.subtotal) !== gross - discount) return null;
    const account2 = await readPointsAccount(entities2, email6);
    if (account2.customer_email !== email6 || !Array.isArray(account2.points_history)) return null;
    const holds = account2.reward_reservations.filter((row) => row.reservation_id === data.reward_reservation_id);
    const hold = holds[0];
    if (holds.length !== 1 || hold.status !== "consumed" || hold.payment_intent_id !== payment.id || !absent2(hold.checkout_session_id) || hold.context_hash !== data.checkout_context_hash || hold.points !== points || !stamp2(hold.settled_at)) return null;
    const key = "stripe_payment:" + payment.id + ":redeemed";
    const history = account2.points_history.filter((row) => row?.idempotency_key === key);
    const receipt = history[0];
    if (history.length !== 1 || !receipt || !text3(receipt.transaction_id, 180) || receipt.transaction_type !== "redeemed" || receipt.type !== "redeemed" || receipt.amount !== -points || receipt.event_key !== payment.id || !stamp2(receipt.timestamp)) return null;
    const projections = [
      ["balanceBefore", "balance_before"],
      ["balanceAfter", "balance_after"],
      ["lifetimeBefore", "lifetime_before"],
      ["lifetimeAfter", "lifetime_after"],
      ["redeemedBefore", "redeemed_before"],
      ["redeemedAfter", "redeemed_after"]
    ];
    if (projections.some(([field]) => !integer3(receipt[field])) || receipt.balanceBefore - points !== receipt.balanceAfter || receipt.redeemedAfter - receipt.redeemedBefore !== points || receipt.lifetimeAfter !== receipt.lifetimeBefore) return null;
    const reviews = account2.refund_review_holds ?? [];
    if (!Array.isArray(reviews) || reviews.some((row) => row?.payment_intent_id === payment.id || row?.review_key === "stripe_payment:" + payment.id + ":full_refund_reversal") || account2.points_history.some((row) => row?.idempotency_key === "stripe_payment:" + payment.id + ":full_refund_reversal" || typeof row?.idempotency_key === "string" && row.idempotency_key.startsWith("stripe_refund_event:") && row.idempotency_key.endsWith(":order:" + order.id))) return null;
    const transactions = await entities2.LoyaltyTransaction.filter({ idempotency_key: key }, "-created_date", 20);
    if (!Array.isArray(transactions) || !transactions.length || transactions.length >= 20 || new Set(transactions.map((row) => row?.id)).size !== transactions.length || transactions.some((row) => !row?.id || row.idempotency_key !== key)) return null;
    const active = transactions.filter((row) => row.status !== "voided");
    const transaction = active[0];
    if (active.length !== 1 || transaction.id !== receipt.transaction_id || transaction.status !== "posted" || transaction.customer_email !== email6 || transaction.amount !== -points || transaction.transaction_type !== "redeemed" || transaction.source_type !== "stripe_redemption" || transaction.source_id !== payment.id || transaction.order_number !== orderNumber || transaction.metadata?.reservation_id !== hold.reservation_id || transaction.metadata?.checkout_context_hash !== data.checkout_context_hash || !stamp2(transaction.posted_at) || transaction.occurred_at !== receipt.timestamp || projections.some(([historic, ledger]) => transaction[ledger] !== receipt[historic])) return null;
    if (transactions.some((row) => row.customer_email !== email6 || row.amount !== -points || row.transaction_type !== "redeemed" || row.source_type !== "stripe_redemption" || row.source_id !== payment.id || row.order_number !== orderNumber || row.metadata?.reservation_id !== hold.reservation_id || row.metadata?.checkout_context_hash !== data.checkout_context_hash)) return null;
    const chargeID = objectID(payment.latest_charge);
    if (!/^ch_[A-Za-z0-9_]+$/.test(chargeID || "")) return null;
    const charge = await stripe2.charges.retrieve(chargeID);
    if (charge?.id !== chargeID || objectID(charge.payment_intent) !== payment.id || charge.livemode !== true || charge.currency !== "usd" || charge.paid !== true || charge.captured !== true || charge.amount !== payment.amount || charge.amount_refunded !== 0 || charge.refunded !== false || charge.disputed !== false) return null;
    const refunds = await stripe2.refunds.list({ charge: chargeID, limit: 1 });
    if (!Array.isArray(refunds?.data) || refunds.data.length !== 0 || refunds.has_more !== false) return null;
    return { revision: "2026-10-07.reward-paid-receipt-v1", points_redeemed: points };
  } catch {
    return null;
  }
}
function summary(ctx) {
  return {
    revision: PAID_RECOVERY_REVISION,
    order_number: ctx.orderNumber,
    state: ctx.payment.status,
    ...ctx.route ? { routeReview: {
      requestNumber: ctx.route.dar.request_number,
      darId: ctx.route.dar.id,
      status: ctx.route.dar.status,
      total: ctx.payment.amount / 100
    } } : {},
    total: ctx.payment.amount / 100,
    currency: "usd",
    guest_checkout: ctx.guest,
    delivery_date: ctx.data.assigned_delivery_date,
    delivery_window: ctx.data.delivery_window_label,
    items: ctx.data.items.map((item) => ({ title: item.title, quantity: item.quantity, price: item.price })),
    writes_performed: false,
    payment_confirmation_attempted: false,
    payment_intent_created: false,
    order_created: false,
    ok: true
  };
}
async function recoverPaidCheckout(options) {
  const ctx = await proof(options);
  const result = summary(ctx);
  if (options.body.mode === "read_paid_checkout_recovery") {
    const rewardReceipt = await ownedRewardPaymentReceipt(ctx);
    const routeReceipt = options.body.native_route_origin === NATIVE_ROUTE_ORIGIN && ctx.route && ctx.data.route_review?.native_origin === NATIVE_ROUTE_ORIGIN ? await readRouteTerminalReceipt({ ...ctx, order: ctx.route.order, session: ctx.route.context, data: ctx.route.data }, readRouteReview, hasBirthdayCheckout) : null;
    return {
      ...result,
      owned_order_finalized: ownedOrdinaryOrderFinalized(ctx),
      ...rewardReceipt ? { reward_payment_receipt: rewardReceipt } : {},
      ...routeReceipt ? { route_terminal_receipt: routeReceipt } : {}
    };
  }
  assert3(options.body.mode === "resume_paid_checkout");
  if (ctx.payment.metadata.route_review_request) assert3(ctx.route && !ctx.route.dar.review_decision);
  assert3(resumable.has(ctx.payment.status) && Date.parse(ctx.session.expires_at) > ctx.now && Date.parse(`${ctx.data.assigned_delivery_date}T00:00:00Z`) > ctx.now);
  await verifyPaidCheckoutHolds(ctx);
  assert3(typeof ctx.payment.client_secret === "string" && ctx.payment.client_secret.startsWith(`${ctx.payment.id}_secret_`) && /^pk_live_[A-Za-z0-9]+$/.test(options.publishableKey || ""));
  return {
    ...result,
    clientSecret: ctx.payment.client_secret,
    publishableKey: options.publishableKey,
    customerName: ctx.data.customer_name,
    customerEmail: ctx.email,
    customerPhone: ctx.data.contact_phone
  };
}
async function cancelPaidCheckout(options) {
  let ctx = await proof(options);
  assert3(resumable.has(ctx.payment.status) || ctx.payment.status === "canceled" || ctx.route && ctx.payment.status === "requires_capture");
  assert3(typeof ctx.entities.Order.updateMany === "function");
  if (ctx.payment.metadata.reward_reservation_id) assert3(options.secret);
  if (ctx.route) await claimRouteDecision(ctx.entities, ctx.payment, {
    kind: "cancel",
    actor: ctx.email,
    reason: "Customer canceled this route-review checkout.",
    now: ctx.now
  });
  if (resumable.has(ctx.payment.status) || ctx.route && ctx.payment.status === "requires_capture") await options.stripe.paymentIntents.cancel(ctx.payment.id);
  ctx = await proof(options);
  assert3(ctx.payment.status === "canceled");
  if (ctx.payment.metadata.birthday_reservation_id || hasBirthdayCheckout(ctx.data.items)) {
    assert3(ctx.payment.metadata.birthday_reservation_id);
    const result = await settleVerifiedBirthdayCheckout({
      entities: ctx.entities,
      stripe: options.stripe,
      customerEmail: ctx.email,
      paymentIntentId: ctx.payment.id,
      now: ctx.now
    });
    assert3(result.reservation_status === "released");
  }
  if (ctx.payment.metadata.reward_reservation_id) {
    const response = await options.base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
      action: "settle_reward_checkout",
      customer_email: ctx.email,
      stripe_payment_intent_id: ctx.payment.id,
      internal_secret: options.secret
    });
    assert3((response?.data || response)?.reservation_status === "released");
  }
  if (ctx.payment.metadata.credit_reservation_id) {
    const result = await settleCheckoutCredit({ entities: ctx.entities, payment: ctx.payment, email: ctx.email });
    assert3(result.reservation_status === "released");
  }
  await finalizeCanceledCheckout({ entities: ctx.entities, payment: ctx.payment, now: ctx.now });
  if (ctx.route) await finishRouteDecision(ctx.entities, ctx.payment, "denied", ctx.now);
  return {
    ok: true,
    revision: PAID_RECOVERY_REVISION,
    order_number: ctx.orderNumber,
    payment_attempt_canceled: true,
    benefit_reservations_released: true,
    order_cancelled: true,
    payment_confirmation_attempted: false
  };
}

// joined:base44/functions/stripeWebhook/rewardSettlement.js
var REWARD_SETTLEMENT_REVISION = "2026-09-08.reward-settlement-v1";
function isVerifiedNoPaymentOrder(order) {
  const receipt = order?.reward_settlement;
  return Boolean(order?.id && order?.customer_email && order?.order_number && order.total === 0 && order.payment_captured === false && order.payment_status === "paid" && order.financial_status === "paid" && order.is_test_order !== true && order.is_abandoned_checkout !== true && order.do_not_recover !== true && !["pending_payment", "cancelled", "canceled", "failed", "refunded"].includes(order.status) && !order.stripe_payment_intent_id && !(Number(order.amount_refunded || 0) > 0) && (receipt?.revision === "2026-09-08.reward-settlement-v1" || receipt?.revision === "2026-09-09.credit-settlement-v2" && /^credit:[a-f0-9]{64}$/.test(receipt.credit_reservation_id || "") && Number.isSafeInteger(receipt.credit_redeemed_cents) && receipt.credit_redeemed_cents > 0 && (receipt.points_redeemed === 0 ? receipt.reservation_id === receipt.credit_reservation_id : /^(points|reward):[a-f0-9]{64}$/.test(receipt.reservation_id || ""))) && /^cs_[A-Za-z0-9_]+$/.test(order.stripe_checkout_session_id || "") && receipt.checkout_session_id === order.stripe_checkout_session_id && /^[a-f0-9]{64}$/.test(receipt.context_hash || "") && typeof receipt.reservation_id === "string" && receipt.reservation_id.length > 0 && (() => {
    const gifts = (Array.isArray(order.items) ? order.items : []).filter((item) => item.isBirthdayReward || item.birthday_product_id);
    if (!gifts.length) return !receipt.birthday_reservation_id && !receipt.birthday_product_id && !receipt.birthday_retail_cents;
    const gift = gifts[0];
    return gifts.length === 1 && /^birthday:[a-f0-9]{64}$/.test(receipt.birthday_reservation_id || "") && gift.isBirthdayReward === true && gift.quantity === 1 && gift.price === 0 && gift.product_id === receipt.birthday_product_id && gift.birthday_product_id === receipt.birthday_product_id && Number.isSafeInteger(receipt.birthday_retail_cents) && receipt.birthday_retail_cents > 0 && Math.round(gift.catalog_unit_price * 100) === receipt.birthday_retail_cents && Math.round(gift.birthday_discount_amount * 100) === receipt.birthday_retail_cents;
  })() && Number.isSafeInteger(receipt.points_redeemed) && receipt.points_redeemed >= (receipt.revision === "2026-09-09.credit-settlement-v2" ? 0 : 1) && /^evt_[A-Za-z0-9_]+$/.test(receipt.provider_event_id || "") && typeof receipt.settled_at === "string" && Number.isFinite(Date.parse(receipt.settled_at)));
}
var noPaymentVersion = "4.0_reward_no_payment";
var normalizedEmail2 = (value) => typeof value === "string" ? value.trim().toLowerCase() : "";
var same5 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function requireExact(condition, code) {
  if (!condition) throw new Error(code);
}
function terminal(order) {
  return ["cancelled", "canceled", "refunded", "failed"].includes(order?.status) || ["refunded", "failed"].includes(order?.payment_status) || ["refunded", "failed"].includes(order?.financial_status) || order?.is_abandoned_checkout === true || order?.do_not_recover === true || Number(order?.amount_refunded || 0) > 0;
}
async function finalizeNoPaymentRewardOrder({ entities: entities2, stripe: stripe2, event, settleReservation, verifySchedule }) {
  requireExact(
    event?.type === "checkout.session.completed" && event.livemode === true && /^evt_[A-Za-z0-9_]+$/.test(event.id || "") && Number.isSafeInteger(event.created) && event.created > 0,
    "reward_completion_event_invalid"
  );
  const eventSession = event.data?.object;
  requireExact(/^cs_[A-Za-z0-9_]+$/.test(eventSession?.id || "") && eventSession?.metadata?.checkout_version === noPaymentVersion, "reward_completion_session_invalid");
  requireExact(typeof entities2.Order?.updateMany === "function", "conditional_order_updates_unavailable");
  const session = await stripe2.checkout.sessions.retrieve(eventSession.id);
  const metadata = session?.metadata || {};
  requireExact(await noPaymentRouteOutcome(entities2, session) === "consumed", "route_review_approval_required");
  requireExact(session?.id === eventSession.id && session.livemode === true && session.currency === "usd" && session.mode === "payment" && session.status === "complete" && session.payment_status === "no_payment_required" && session.amount_total === 0 && session.payment_intent === null && metadata.checkout_version === noPaymentVersion && metadata.checkout_mode === "account" && metadata.internal_sandbox_checkout !== "true" && metadata.is_test_order !== "true", "reward_provider_completion_unconfirmed");
  const email6 = normalizedEmail2(metadata.customer_email);
  requireExact(email6 && normalizedEmail2(session.customer_email) === email6 && (!session.customer_details?.email || normalizedEmail2(session.customer_details.email) === email6) && /^[a-f0-9]{64}$/.test(metadata.checkout_context_hash || "") && metadata.reward_reservation_id && metadata.order_number, "reward_provider_identity_invalid");
  for (const key of ["checkout_version", "checkout_context_hash", "reward_reservation_id", "order_number", "customer_email", "no_payment_points", "credit_reservation_id", "credit_reservation_cents", "birthday_reservation_id", "no_payment_birthday"]) {
    requireExact(eventSession.metadata[key] === metadata[key], "reward_event_context_mismatch");
  }
  const orders = await entities2.Order.filter({ stripe_checkout_session_id: session.id }, "-created_date", 2);
  const contexts = await entities2.CheckoutSession.filter({ stripe_session_id: session.id }, "-created_date", 2);
  requireExact(Array.isArray(orders) && orders.length === 1 && orders[0]?.id, "reward_order_not_unique");
  requireExact(Array.isArray(contexts) && contexts.length === 1 && contexts[0]?.id, "reward_checkout_context_not_unique");
  let order = orders[0];
  const context2 = contexts[0];
  const data = context2.checkout_data;
  const directOnly = /^points:[a-f0-9]{64}$/.test(metadata.reward_reservation_id || "");
  const creditCovered = Boolean(metadata.credit_reservation_id);
  const benefits = creditCovered ? verifiedNoPaymentCreditSnapshot(data, metadata) : null;
  const birthday = metadata.birthday_reservation_id ? verifiedNoPaymentBirthdaySnapshot(data, metadata).birthday : null;
  if (creditCovered) {
  } else if (directOnly) verifiedNoPaymentPointsSnapshot(data, metadata);
  else if (data?.points_used > 0) verifiedNoPaymentTierPointsSnapshot(data, metadata);
  requireExact(data && normalizedEmail2(order.customer_email) === email6 && normalizedEmail2(context2.customer_email) === email6 && normalizedEmail2(data.customer_email) === email6 && order.order_number === metadata.order_number && context2.order_number === order.order_number && data.order_number === order.order_number && data.checkout_context_hash === metadata.checkout_context_hash && data.reward_reservation_id === metadata.reward_reservation_id && (creditCovered || directOnly || data.reward_checkout?.revision === "2026-09-08.reward-checkout-v1" && data.reward_checkout.active_reward?.id === data.active_reward?.id) && Number.isSafeInteger(data.reward_reservation_points) && data.reward_reservation_points >= (creditCovered ? 0 : 1) && data.reward_reservation_points === Number(data.active_reward?.points_required || 0) + Number(data.points_used || 0) && data.total === 0 && order.total === 0 && order.payment_captured === false && !order.stripe_payment_intent_id && (data.bag_return_request_id || null) === (order.bag_return_request_id || null) && (data.bag_return_request_id || null) === (metadata.bag_return_request_id || null) && data.guest_checkout !== true && data.internal_sandbox_checkout !== true && order.is_test_order !== true && Array.isArray(data.items) && data.items.length > 0 && same5(data.items, order.items), "reward_checkout_snapshot_mismatch");
  requireExact(creditCovered || Number(data.credits_discount || 0) === 0, "reward_credit_reservation_required");
  requireExact(!terminal(order), "reward_order_terminal");
  const schedule2 = verifySchedule(data, metadata);
  requireExact(schedule2 && schedule2.assigned_delivery_date === order.assigned_delivery_date && schedule2.assigned_production_day === order.assigned_production_day && schedule2.assigned_delivery_window_start === order.assigned_delivery_window_start && schedule2.assigned_delivery_window_end === order.assigned_delivery_window_end && schedule2.delivery_window_label === order.delivery_window_label, "reward_schedule_snapshot_mismatch");
  if (order.reward_settlement) {
    requireExact(isVerifiedNoPaymentOrder(order) && order.reward_settlement.context_hash === metadata.checkout_context_hash && order.reward_settlement.reservation_id === metadata.reward_reservation_id && order.reward_settlement.points_redeemed === data.reward_reservation_points && (!birthday || order.reward_settlement.birthday_reservation_id === birthday.reservation_id && order.reward_settlement.birthday_product_id === birthday.product_id && order.reward_settlement.birthday_retail_cents === birthday.retail_value_cents) && (!creditCovered || order.reward_settlement.credit_redeemed_cents === benefits.credit_cents && order.reward_settlement.credit_reservation_id === metadata.credit_reservation_id), "reward_settlement_receipt_conflict");
  } else {
    requireExact(order.status === "pending_payment" && order.payment_status === "pending" && order.financial_status === "pending", "reward_order_not_pending");
  }
  const settled = data.reward_reservation_points > 0 ? await settleReservation({ customer_email: email6, stripe_checkout_session_id: session.id }) : { success: true, reservation_status: "consumed" };
  requireExact(settled?.success === true && settled.reservation_status === "consumed", "reward_reservation_not_consumed");
  if (creditCovered) {
    const credit = await settleNoPaymentCheckoutCredit({ entities: entities2, stripe: stripe2, email: email6, sessionId: session.id });
    requireExact(credit.reservation_status === "consumed", "checkout_credit_not_consumed");
  }
  if (birthday) {
    const result2 = await settleNoPaymentBirthdayCheckout({ entities: entities2, stripe: stripe2, customerEmail: email6, sessionId: session.id });
    requireExact(result2.reservation_status === "consumed", "checkout_birthday_not_consumed");
  }
  if (order.reward_settlement) return { order, checkoutData: data, idempotent: true };
  const receipt = {
    revision: creditCovered ? "2026-09-09.credit-settlement-v2" : REWARD_SETTLEMENT_REVISION,
    ...birthday ? {
      birthday_reservation_id: birthday.reservation_id,
      birthday_product_id: birthday.product_id,
      birthday_retail_cents: birthday.retail_value_cents
    } : {},
    ...creditCovered ? { credit_redeemed_cents: benefits.credit_cents, credit_reservation_id: metadata.credit_reservation_id } : {},
    checkout_session_id: session.id,
    context_hash: metadata.checkout_context_hash,
    reservation_id: metadata.reward_reservation_id,
    points_redeemed: data.reward_reservation_points,
    provider_event_id: event.id,
    settled_at: new Date(event.created * 1e3).toISOString()
  };
  const patch = {
    status: "scheduled_for_juicing",
    payment_status: "paid",
    financial_status: "paid",
    payment_captured: false,
    reward_settlement: receipt,
    reward_handoff_status: "pending",
    status_history: [...Array.isArray(order.status_history) ? order.status_history : [], {
      status: "scheduled_for_juicing",
      timestamp: receipt.settled_at,
      message: "Reward redeemed \u2014 no payment required. Your order is scheduled for juicing.",
      request_id: `reward_settlement:${session.id}`
    }]
  };
  const query = {
    id: order.id,
    customer_email: order.customer_email,
    stripe_checkout_session_id: session.id,
    payment_captured: false,
    status: "pending_payment",
    payment_status: "pending",
    financial_status: "pending",
    is_abandoned_checkout: { $ne: true },
    do_not_recover: { $ne: true },
    ...order.updated_date ? { updated_date: order.updated_date } : {}
  };
  const result = await entities2.Order.updateMany(query, { $set: patch });
  requireExact(
    result?.success === true && result.has_more === false && [0, 1].includes(result.updated),
    "reward_order_settlement_write_unconfirmed"
  );
  const readback = await entities2.Order.filter({ id: order.id }, void 0, 2);
  order = readback?.length === 1 ? readback[0] : null;
  requireExact(isVerifiedNoPaymentOrder(order) && same5(order.reward_settlement, receipt), "reward_order_settlement_readback_unconfirmed");
  return { order, checkoutData: data, idempotent: result.updated === 0 };
}

// joined:base44/functions/stripeWebhook/rewardHandoff.js
var REWARD_HANDOFF_REVISION = "2026-09-08.reward-handoff-v1";
var REWARD_HANDOFF_STAGES = Object.freeze([
  "native_operations",
  "bag_return",
  "shopify_mirror",
  "confirmation_email",
  "customer_in_app",
  "customer_push",
  "operations_email",
  "operations_push",
  "sms"
]);
var skipReasons = {
  bag_return: ["not_requested"],
  customer_push: ["no_eligible_device", "preference_opt_out", "channel_disabled"],
  operations_push: ["no_eligible_device", "channel_disabled"],
  sms: ["no_phone", "preference_opt_out", "channel_disabled"]
};
function assert4(value, code) {
  if (!value) throw new Error(code);
}
function receiptFor(stage, result) {
  const evidence = result?.evidence_id;
  assert4(typeof evidence === "string" && /^[A-Za-z0-9._:/-]{1,180}$/.test(evidence), "handoff_evidence_required");
  assert4(result.outcome === "completed" || result.outcome === "skipped" && skipReasons[stage]?.includes(result.reason), "handoff_outcome_unconfirmed");
  return {
    outcome: result.outcome,
    evidence_id: evidence,
    ...result.outcome === "skipped" ? { reason: result.reason } : {}
  };
}
async function runRewardHandoff({
  entities: entities2,
  orderId,
  adapters,
  now = () => (/* @__PURE__ */ new Date()).toISOString(),
  attemptId = () => crypto.randomUUID()
}) {
  assert4(typeof entities2.Order?.updateMany === "function", "conditional_order_updates_unavailable");
  assert4(REWARD_HANDOFF_STAGES.every((stage) => typeof adapters?.[stage]?.perform === "function" && typeof adapters[stage].reconcile === "function"), "reward_handoff_adapters_incomplete");
  const load = async () => {
    const rows = await entities2.Order.filter({ id: orderId }, void 0, 2);
    const row2 = rows?.length === 1 ? rows[0] : null;
    assert4(isVerifiedNoPaymentOrder(row2), "reward_handoff_order_unconfirmed");
    const progress = row2.reward_handoff;
    assert4(!progress || progress.revision === REWARD_HANDOFF_REVISION && progress.checkout_session_id === row2.stripe_checkout_session_id && progress.context_hash === row2.reward_settlement.context_hash && progress.steps && typeof progress.steps === "object" && !Array.isArray(progress.steps), "reward_handoff_revision_unconfirmed");
    assert4(row2.reward_handoff_revision === void 0 || Number.isSafeInteger(row2.reward_handoff_revision) && row2.reward_handoff_revision >= 0, "reward_handoff_counter_invalid");
    if (progress) {
      for (const [stage, step] of Object.entries(progress.steps)) {
        assert4(REWARD_HANDOFF_STAGES.includes(stage), "reward_handoff_unknown_stage");
        assert4(["dispatching", "complete"].includes(step?.state), "reward_handoff_step_invalid");
        assert4(typeof step.attempt_id === "string" && typeof step.started_at === "string" && Number.isFinite(Date.parse(step.started_at)), "reward_handoff_attempt_invalid");
        if (step.state === "complete") receiptFor(stage, step.receipt);
      }
    }
    return row2;
  };
  const save = async (row2, steps, status) => {
    const nextRevision = (row2.reward_handoff_revision ?? 0) + 1;
    const query = {
      id: row2.id,
      customer_email: row2.customer_email,
      stripe_checkout_session_id: row2.stripe_checkout_session_id,
      status: row2.status,
      payment_status: "paid",
      financial_status: "paid",
      payment_captured: false,
      do_not_recover: { $ne: true },
      is_abandoned_checkout: { $ne: true },
      reward_handoff_revision: row2.reward_handoff_revision === void 0 ? { $exists: false } : row2.reward_handoff_revision,
      ...row2.updated_date ? { updated_date: row2.updated_date } : {}
    };
    const result = await entities2.Order.updateMany(query, { $set: {
      reward_handoff_revision: nextRevision,
      reward_handoff: {
        revision: REWARD_HANDOFF_REVISION,
        checkout_session_id: row2.stripe_checkout_session_id,
        context_hash: row2.reward_settlement.context_hash,
        steps
      },
      reward_handoff_status: status
    } });
    assert4(result?.success === true && result.has_more === false && [0, 1].includes(result.updated), "reward_handoff_write_unconfirmed");
    const current = await load();
    assert4(result.updated === 1 && current.reward_handoff_revision === nextRevision && JSON.stringify(current.reward_handoff?.steps) === JSON.stringify(steps), "reward_handoff_write_raced");
    return current;
  };
  let row = await load();
  for (const stage of REWARD_HANDOFF_STAGES) {
    row = await load();
    let steps = { ...row.reward_handoff?.steps || {} };
    let step = steps[stage];
    if (step?.state === "complete") continue;
    const idempotencyKey = `reward_handoff:${row.id}:${stage}`;
    if (step?.state === "dispatching") {
      let proof3 = null;
      try {
        proof3 = receiptFor(stage, await adapters[stage].reconcile({ order: row, idempotencyKey, startedAt: step.started_at }));
      } catch {
      }
      if (!proof3) {
        await save(row, steps, "review_required");
        return { complete: false, review_required: true, stage };
      }
      steps[stage] = { ...step, state: "complete", completed_at: now(), receipt: proof3 };
      row = await save(row, steps, "pending");
      continue;
    }
    if (typeof adapters[stage].preflight === "function") {
      try {
        await adapters[stage].preflight({ order: row, idempotencyKey });
      } catch {
        return { complete: false, preflight_failed: true, stage };
      }
    }
    step = { state: "dispatching", attempt_id: attemptId(), started_at: now() };
    steps[stage] = step;
    row = await save(row, steps, "pending");
    let receipt;
    try {
      receipt = receiptFor(stage, await adapters[stage].perform({ order: row, idempotencyKey }));
    } catch {
      const current2 = await load();
      if (current2.reward_handoff?.steps?.[stage]?.state === "complete") continue;
      assert4(current2.reward_handoff?.steps?.[stage]?.attempt_id === step.attempt_id, "reward_handoff_claim_changed");
      await save(current2, current2.reward_handoff.steps, "review_required");
      return { complete: false, review_required: true, stage };
    }
    const current = await load();
    const currentStep = current.reward_handoff?.steps?.[stage];
    if (currentStep?.state === "complete") continue;
    assert4(currentStep?.attempt_id === step.attempt_id, "reward_handoff_claim_changed");
    steps = {
      ...current.reward_handoff.steps,
      [stage]: { ...currentStep, state: "complete", completed_at: now(), receipt }
    };
    row = await save(current, steps, "pending");
  }
  row = await load();
  assert4(
    REWARD_HANDOFF_STAGES.every((stage) => row.reward_handoff?.steps?.[stage]?.state === "complete"),
    "reward_handoff_not_complete"
  );
  if (row.reward_handoff_status !== "complete") row = await save(row, row.reward_handoff.steps, "complete");
  return { complete: true, revision: REWARD_HANDOFF_REVISION };
}

// joined:base44/functions/stripeWebhook/rewardCustomerHandoff.js
var email3 = (value) => String(value || "").trim().toLowerCase();
var opaque = (value) => typeof value === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(value);
var requireProof = (condition, code) => {
  if (!condition) throw new Error(code);
};
var completed = (evidence) => ({ outcome: "completed", evidence_id: evidence });
var clean = (value) => String(value ?? "").trim().replace(/\s+/g, " ").slice(0, 4e3);
var escaped = (value) => clean(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
async function readCurrentRewardHandoffOrder(entities2, snapshot3, stage, idempotencyKey, requireClaim = false) {
  requireProof(
    opaque(snapshot3?.id) && idempotencyKey === `reward_handoff:${snapshot3.id}:${stage}`,
    "reward_customer_handoff_identity_invalid"
  );
  const rows = await entities2.Order.filter({ id: snapshot3.id }, void 0, 2);
  requireProof(Array.isArray(rows) && rows.length === 1, "reward_customer_order_not_unique");
  const order = rows[0];
  requireProof(isVerifiedNoPaymentOrder(order) && isVerifiedNoPaymentOrder(snapshot3) && order.stripe_checkout_session_id === snapshot3.stripe_checkout_session_id && order.reward_settlement.context_hash === snapshot3.reward_settlement.context_hash && email3(order.customer_email) === email3(snapshot3.customer_email) && order.order_number === snapshot3.order_number && [
    "items",
    "customer_name",
    "contact_phone",
    "delivery_address",
    "assigned_delivery_date",
    "delivery_window_label",
    "bag_return_request_id"
  ].every((key) => JSON.stringify(order[key]) === JSON.stringify(snapshot3[key])), "reward_customer_order_changed");
  if (requireClaim) {
    const claim = snapshot3.reward_handoff?.steps?.[stage];
    const actual = order.reward_handoff?.steps?.[stage];
    requireProof(
      claim?.state === "dispatching" && typeof claim.attempt_id === "string" && actual?.state === "dispatching" && actual.attempt_id === claim.attempt_id,
      "reward_customer_dispatch_claim_required"
    );
  }
  return order;
}
function createRewardCustomerHandoffAdapters({ base44, fetchEmail, resendApiKey }) {
  const entities2 = base44.asServiceRole.entities;
  const currentOrder = (...args) => readCurrentRewardHandoffOrder(entities2, ...args);
  async function bagProof(order) {
    if (!order.bag_return_request_id) return {
      outcome: "skipped",
      reason: "not_requested",
      evidence_id: `order:${order.id}:no_bag_return`
    };
    requireProof(opaque(order.bag_return_request_id), "reward_bag_id_invalid");
    const rows = await entities2.BagReturn.filter({ id: order.bag_return_request_id }, void 0, 2);
    requireProof(
      Array.isArray(rows) && rows.length === 1 && rows[0]?.id === order.bag_return_request_id,
      "reward_bag_record_not_unique"
    );
    const bag = rows[0];
    requireProof(email3(bag.customer_email) === email3(order.customer_email), "reward_bag_owner_mismatch");
    if (bag.order_id === order.id) return completed(`bag_return:${bag.id}`);
    requireProof(
      bag.order_id === "pending" && bag.verification_status === "requested",
      "reward_bag_already_assigned_or_verified"
    );
    return null;
  }
  const bag_return = {
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentOrder(snapshot3, "bag_return", idempotencyKey);
      const proof3 = await bagProof(order);
      await currentOrder(snapshot3, "bag_return", idempotencyKey);
      return proof3;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      let order = await currentOrder(snapshot3, "bag_return", idempotencyKey, true);
      const existing = await bagProof(order);
      if (existing) {
        await currentOrder(snapshot3, "bag_return", idempotencyKey, true);
        return existing;
      }
      requireProof(typeof entities2.BagReturn.updateMany === "function", "reward_bag_conditional_updates_required");
      order = await currentOrder(snapshot3, "bag_return", idempotencyKey, true);
      const bags = await entities2.BagReturn.filter({ id: order.bag_return_request_id }, void 0, 2);
      requireProof(Array.isArray(bags) && bags.length === 1 && email3(bags[0].customer_email) === email3(order.customer_email), "reward_bag_record_changed");
      const bag = bags[0];
      const result = await entities2.BagReturn.updateMany({
        id: order.bag_return_request_id,
        customer_email: bag.customer_email,
        order_id: "pending",
        verification_status: "requested",
        ...bag.updated_date ? { updated_date: bag.updated_date } : {}
      }, { $set: { order_id: order.id } });
      requireProof(
        result?.success === true && result.has_more === false && [0, 1].includes(result.updated),
        "reward_bag_write_unconfirmed"
      );
      await currentOrder(snapshot3, "bag_return", idempotencyKey, true);
      const proof3 = await bagProof(order);
      requireProof(proof3?.outcome === "completed", "reward_bag_link_unconfirmed");
      await currentOrder(snapshot3, "bag_return", idempotencyKey, true);
      return proof3;
    }
  };
  function emailPayload(order) {
    requireProof(
      opaque(order.order_number) && email3(order.customer_email).includes("@") && typeof order.customer_name === "string" && clean(order.customer_name).length > 0 && order.customer_name.length <= 160 && typeof order.delivery_address === "string" && clean(order.delivery_address).length > 0 && /^\d{4}-\d{2}-\d{2}$/.test(order.assigned_delivery_date || "") && Number.isFinite(Date.parse(`${order.assigned_delivery_date}T12:00:00Z`)) && (/* @__PURE__ */ new Date(`${order.assigned_delivery_date}T12:00:00Z`)).toISOString().slice(0, 10) === order.assigned_delivery_date && typeof order.delivery_window_label === "string" && clean(order.delivery_window_label).length > 0 && order.delivery_window_label.length <= 120,
      "reward_email_details_incomplete"
    );
    requireProof(Array.isArray(order.items) && order.items.length > 0 && order.items.length <= 50 && order.items.every((item) => opaque(item?.product_id) && typeof item.title === "string" && clean(item.title).length > 0 && item.title.length <= 160 && Number.isSafeInteger(item.quantity) && item.quantity > 0 && Number.isFinite(item.price) && item.price >= 0), "reward_email_items_invalid");
    const payload = {
      order_id: order.id,
      customer_email: order.customer_email,
      customer_name: order.customer_name,
      order_number: order.order_number,
      items: order.items,
      total: order.total,
      delivery_address: order.delivery_address,
      assigned_delivery_date: order.assigned_delivery_date,
      delivery_window_label: order.delivery_window_label,
      guest_checkout: false
    };
    const displayedText = [
      order.customer_name,
      order.order_number,
      order.delivery_address,
      order.delivery_window_label,
      ...order.items.map((item) => item.title)
    ].join("\n");
    requireProof(
      !/\b(?:undefined|null|NaN)\b|\[object Object\]/i.test(displayedText),
      "reward_email_placeholder_detected"
    );
    return payload;
  }
  async function emailRows(order) {
    const rows = await entities2.CustomerMessageDeliveryLog.filter({
      idempotency_key: `order_confirmation_email_${order.id}`
    }, "-created_date", 20);
    requireProof(Array.isArray(rows) && rows.length < 20, "reward_email_log_read_unconfirmed");
    return rows;
  }
  async function emailProof(order, rows) {
    const payload = emailPayload(order);
    if (rows.length === 0) return null;
    requireProof(rows.every((row) => row.channel === "email" && row.provider === "resend" && row.message_type === "order_confirmation" && row.order_id === order.id && row.order_number === order.order_number && email3(row.customer_email) === email3(order.customer_email) && ["sent", "delivered"].includes(row.status) && /^[a-f0-9-]{36}$/i.test(row.provider_message_id || "")), "reward_email_log_evidence_invalid");
    const ids = new Set(rows.map((row) => row.provider_message_id));
    requireProof(ids.size === 1, "reward_email_multiple_provider_messages");
    requireProof(typeof resendApiKey === "string" && resendApiKey.length > 0 && typeof fetchEmail === "function", "reward_email_readback_unavailable");
    const providerId = [...ids][0];
    const response = await fetchEmail(`https://api.resend.com/emails/${providerId}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${resendApiKey}` },
      signal: AbortSignal.timeout(1e4)
    });
    requireProof(response.ok, "reward_email_provider_read_failed");
    const message = await response.json();
    requireProof(
      message?.id === providerId && Array.isArray(message.to) && message.to.length === 1 && email3(message.to[0]) === email3(order.customer_email) && Array.isArray(message.cc) && message.cc.length === 0 && Array.isArray(message.bcc) && message.bcc.length === 0 && ["sent", "delivered", "opened", "clicked"].includes(message.last_event) && !message.scheduled_at && message.subject === `Your Order #${order.order_number} is Confirmed!`,
      "reward_email_provider_identity_or_status_mismatch"
    );
    const html = message.html;
    requireProof(typeof html === "string" && html.length > 0 && !/\b(?:undefined|null|NaN)\b|\[object Object\]/i.test(html), "reward_email_provider_content_invalid");
    const expectedDate = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }).format(/* @__PURE__ */ new Date(`${payload.assigned_delivery_date}T12:00:00Z`));
    const windowLabel = clean(payload.delivery_window_label).replace(/^(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\s+/i, "");
    const tracking = `https://www.nuvirajuice.com/native-login?return_to=${encodeURIComponent(`/order-tracker/${encodeURIComponent(order.order_number)}`)}`;
    requireProof(html.includes(`Order #${escaped(order.order_number)}`) && html.includes(`${expectedDate}, ${windowLabel} Central Time`) && html.includes(escaped(payload.delivery_address)) && html.includes(escaped(tracking)) && html.includes(`Hi ${escaped(clean(order.customer_name).split(/\s+/)[0])},`) && /Total:\s*\$0\.00\b/.test(html), "reward_email_order_content_mismatch");
    const expectedRows = payload.items.map((item) => `<tr><td style="padding: 8px;">${escaped(item.title)}</td><td style="padding: 8px;">x${item.quantity}</td><td style="padding: 8px;">$${(item.price * item.quantity).toFixed(2)}</td></tr>`).join("");
    const tables = [...html.matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)];
    requireProof(tables.length === 1 && tables[0][1].trim() === expectedRows, "reward_email_item_content_mismatch");
    return completed(`resend:${providerId}`);
  }
  const confirmation_email = {
    preflight: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentOrder(snapshot3, "confirmation_email", idempotencyKey);
      emailPayload(order);
      requireProof(typeof resendApiKey === "string" && resendApiKey.length > 0 && typeof fetchEmail === "function", "reward_email_readback_unavailable");
    },
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentOrder(snapshot3, "confirmation_email", idempotencyKey);
      const proof3 = await emailProof(order, await emailRows(order));
      await currentOrder(snapshot3, "confirmation_email", idempotencyKey);
      return proof3;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      let order = await currentOrder(snapshot3, "confirmation_email", idempotencyKey, true);
      const payload = emailPayload(order);
      requireProof(typeof resendApiKey === "string" && resendApiKey.length > 0 && typeof fetchEmail === "function", "reward_email_readback_unavailable");
      const existing = await emailProof(order, await emailRows(order));
      if (existing) {
        await currentOrder(snapshot3, "confirmation_email", idempotencyKey, true);
        return existing;
      }
      order = await currentOrder(snapshot3, "confirmation_email", idempotencyKey, true);
      await base44.asServiceRole.functions.invoke("sendOrderReceivedNotification", payload);
      await currentOrder(snapshot3, "confirmation_email", idempotencyKey, true);
      const proof3 = await emailProof(order, await emailRows(order));
      requireProof(proof3, "reward_email_delivery_unconfirmed");
      await currentOrder(snapshot3, "confirmation_email", idempotencyKey, true);
      return proof3;
    }
  };
  function notificationPayload(order) {
    emailPayload(order);
    return {
      customer_email: email3(order.customer_email),
      type: "order_update",
      notification_subtype: "order_confirmation",
      order_id: order.id,
      title: "Your NuVira reward order is confirmed",
      message: `Order #${order.order_number} is confirmed. Your earned reward is applied, with no payment required. View your delivery details and follow its progress.`,
      deep_link: `/order-tracker/${encodeURIComponent(order.order_number)}`,
      idempotency_key: `order_confirmation_${order.id}`,
      source: "stripe_webhook",
      suppress_push: true
    };
  }
  async function notificationProof(order) {
    const payload = notificationPayload(order);
    const rows = await entities2.Notification.filter({ idempotency_key: payload.idempotency_key }, void 0, 2);
    requireProof(Array.isArray(rows) && rows.length < 2, "reward_notification_not_unique");
    if (!rows.length) return null;
    const row = rows[0];
    requireProof(opaque(row.id) && email3(row.customer_email) === payload.customer_email && ["title", "message", "type", "notification_subtype", "order_id", "deep_link"].every((key) => row[key] === payload[key]), "reward_notification_content_mismatch");
    return row;
  }
  const customer_in_app = {
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentOrder(snapshot3, "customer_in_app", idempotencyKey);
      const row = await notificationProof(order);
      await currentOrder(snapshot3, "customer_in_app", idempotencyKey);
      return row ? completed(`notification:${row.id}`) : null;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentOrder(snapshot3, "customer_in_app", idempotencyKey, true);
      let row = await notificationProof(order);
      if (!row) {
        await currentOrder(snapshot3, "customer_in_app", idempotencyKey, true);
        await base44.asServiceRole.functions.invoke("sendCustomerNotification", notificationPayload(order));
        await currentOrder(snapshot3, "customer_in_app", idempotencyKey, true);
        row = await notificationProof(order);
      }
      requireProof(row, "reward_notification_creation_unconfirmed");
      await currentOrder(snapshot3, "customer_in_app", idempotencyKey, true);
      return completed(`notification:${row.id}`);
    }
  };
  const pushRevision = "2026-09-08.reward-push-acceptance-v1";
  async function pushProof(order, notification, idempotencyKey) {
    const rows = await entities2.CustomerMessageDeliveryLog.filter({ idempotency_key: idempotencyKey }, void 0, 2);
    requireProof(Array.isArray(rows) && rows.length < 2, "reward_push_receipt_not_unique");
    if (!rows.length) return null;
    const row = rows[0];
    const proof3 = row.metadata;
    requireProof(opaque(row.id) && row.channel === "push" && row.provider === "internal" && row.message_type === "order_confirmation" && row.order_id === order.id && row.order_number === order.order_number && email3(row.customer_email) === email3(order.customer_email) && proof3?.revision === pushRevision && proof3.notification_id === notification.id && proof3.checkout_session_id === order.stripe_checkout_session_id && proof3.context_hash === order.reward_settlement.context_hash, "reward_push_receipt_identity_mismatch");
    if (row.status === "sent") {
      requireProof(proof3.outcome === "provider_accepted" && Number.isSafeInteger(proof3.token_count) && proof3.token_count > 0 && proof3.sent_count === proof3.token_count && proof3.failed_count === 0 && proof3.revoked_count === 0, "reward_push_acceptance_incomplete");
      return completed(`push_acceptance:${row.id}`);
    }
    requireProof(row.status === "skipped" && proof3.outcome === "skipped" && ["no_eligible_device", "channel_disabled"].includes(proof3.reason) && proof3.token_count === 0 && proof3.sent_count === 0 && proof3.failed_count === 0 && proof3.revoked_count === 0, "reward_push_skip_unconfirmed");
    return { outcome: "skipped", reason: proof3.reason, evidence_id: `push_skip:${row.id}` };
  }
  const customer_push = {
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentOrder(snapshot3, "customer_push", idempotencyKey);
      const notification = await notificationProof(order);
      requireProof(notification, "reward_push_notification_required");
      const proof3 = await pushProof(order, notification, idempotencyKey);
      await currentOrder(snapshot3, "customer_push", idempotencyKey);
      return proof3;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentOrder(snapshot3, "customer_push", idempotencyKey, true);
      const notification = await notificationProof(order);
      requireProof(notification, "reward_push_notification_required");
      const existing = await pushProof(order, notification, idempotencyKey);
      if (existing) {
        await currentOrder(snapshot3, "customer_push", idempotencyKey, true);
        return existing;
      }
      await currentOrder(snapshot3, "customer_push", idempotencyKey, true);
      const result = await base44.asServiceRole.functions.invoke("sendCustomerPushNotification", {
        ...notificationPayload(order),
        notification_id: notification.id,
        idempotency_key: idempotencyKey,
        require_complete_readback: true
      });
      const data = result?.data || result;
      requireProof(data?.success === true && data.complete_readback === true, "reward_push_runtime_unconfirmed");
      let reason;
      if (data.push_attempted === false && data.push_sent === false && data.token_count === 0) {
        if (data.push_skipped_reason === "no_active_push_subscription") reason = "no_eligible_device";
        if (["customer_push_disabled", "order_confirmation_push_disabled"].includes(data.push_skipped_reason)) reason = "channel_disabled";
      }
      if (!reason) requireProof(data.push_attempted === true && data.push_sent === true && Number.isSafeInteger(data.token_count) && data.token_count > 0 && data.sent_count === data.token_count && data.failed_count === 0 && data.revoked_count === 0 && !data.push_skipped_reason, "reward_push_acceptance_incomplete");
      await currentOrder(snapshot3, "customer_push", idempotencyKey, true);
      await entities2.CustomerMessageDeliveryLog.create({
        idempotency_key: idempotencyKey,
        channel: "push",
        message_type: "order_confirmation",
        provider: "internal",
        order_id: order.id,
        order_number: order.order_number,
        customer_email: email3(order.customer_email),
        status: reason ? "skipped" : "sent",
        sent_at: (/* @__PURE__ */ new Date()).toISOString(),
        metadata: {
          revision: pushRevision,
          notification_id: notification.id,
          checkout_session_id: order.stripe_checkout_session_id,
          context_hash: order.reward_settlement.context_hash,
          outcome: reason ? "skipped" : "provider_accepted",
          ...reason ? { reason } : {},
          token_count: reason ? 0 : data.token_count,
          sent_count: reason ? 0 : data.sent_count,
          failed_count: 0,
          revoked_count: 0
        }
      });
      const proof3 = await pushProof(order, notification, idempotencyKey);
      requireProof(proof3, "reward_push_receipt_not_persisted");
      await currentOrder(snapshot3, "customer_push", idempotencyKey, true);
      return proof3;
    }
  };
  return { bag_return, confirmation_email, customer_in_app, customer_push };
}

// joined:base44/functions/syncOrderToHub/nativeItemSnapshot.js
function nativeItemSnapshot(item, strict = false) {
  const result = {};
  const strings = {
    product_id: 120,
    image_url: 2048,
    category: 40,
    size: 40,
    cart_line_key: 250,
    reward_id: 120,
    reward_type: 60,
    birthday_product_id: 120,
    shopify_product_id: 120,
    shopify_variant_id: 120,
    meta_catalog_content_id: 120,
    program_key: 40,
    program_schedule_version: 120,
    program_addon_for: 40,
    program_addon_schedule_version: 120
  };
  const accept = (condition, field) => {
    if (!condition && strict) throw new Error(`native_item_snapshot_invalid:${field}`);
    return condition;
  };
  for (const [key, max] of Object.entries(strings)) {
    const value = item?.[key];
    if (value === void 0 || value === null || value === "") continue;
    if (accept(typeof value === "string" && value.trim() === value && value.length <= max && !/[\u0000-\u001f]/.test(value), key)) result[key] = value;
  }
  for (const key of ["isFreeReward", "is_program", "isBirthdayReward"]) {
    if (item?.[key] === void 0 || item?.[key] === null) continue;
    if (accept(typeof item[key] === "boolean", key)) result[key] = item[key];
  }
  for (const key of ["catalog_unit_price", "reward_discount_amount", "birthday_discount_amount"]) {
    if (item?.[key] === void 0 || item?.[key] === null) continue;
    if (accept(Number.isFinite(item[key]) && item[key] >= 0, key)) result[key] = item[key];
  }
  for (const key of ["bottles_per_unit", "program_days", "program_addon_days"]) {
    if (item?.[key] === void 0 || item?.[key] === null) continue;
    if (accept(Number.isSafeInteger(item[key]) && item[key] > 0 && item[key] <= 100, key)) result[key] = item[key];
  }
  if (item?.bundle_composition !== void 0 && item?.bundle_composition !== null) {
    const parts = item.bundle_composition;
    if (accept(Array.isArray(parts) && parts.length <= 100 && parts.every((part) => part && typeof part.product_id === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(part.product_id) && typeof part.product_name === "string" && part.product_name.trim() === part.product_name && part.product_name.length > 0 && part.product_name.length <= 160 && Number.isSafeInteger(part.quantity) && part.quantity > 0 && part.quantity <= 100), "bundle_composition")) {
      result.bundle_composition = parts.map((part) => ({
        product_id: part.product_id,
        product_name: part.product_name,
        quantity: part.quantity
      }));
    }
  }
  if (strict) {
    accept(typeof result.product_id === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(result.product_id), "product_id");
    accept(typeof item?.title === "string" && item.title.trim() === item.title && item.title.length > 0 && item.title.length <= 160, "title");
    accept(Number.isSafeInteger(item?.quantity) && item.quantity > 0 && item.quantity <= 100, "quantity");
    accept(Number.isFinite(item?.price) && item.price >= 0, "price");
    accept(typeof result.category === "string" && typeof result.size === "string", "bottle_metadata");
  }
  return result;
}

// joined:base44/functions/syncOrderToHub/rewardNativeGuard.js
var REWARD_NATIVE_REVISION = "2026-09-08.reward-native-handoff-v1";
var check7 = (value, code) => {
  if (!value) throw new Error(code);
};
var day2 = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || "") && Number.isFinite(Date.parse(`${value}T12:00:00Z`)) && (/* @__PURE__ */ new Date(`${value}T12:00:00Z`)).toISOString().slice(0, 10) === value;
async function readRewardNativeOrder(entities2, body2) {
  const claim = body2?.reward_native_handoff;
  const id6 = body2?.order_id || body2?.order?.id || body2?.data?.id;
  check7(
    typeof id6 === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(id6) && claim?.revision === REWARD_NATIVE_REVISION && claim.idempotency_key === `reward_handoff:${id6}:native_operations` && typeof claim.attempt_id === "string" && claim.attempt_id.length > 0,
    "reward_native_claim_invalid"
  );
  const rows = await entities2.Order.filter({ id: id6 }, void 0, 2);
  check7(Array.isArray(rows) && rows.length === 1, "reward_native_order_not_unique");
  const order = rows[0];
  const receipt = order.reward_settlement;
  check7(order.total === 0 && order.payment_captured === false && order.payment_status === "paid" && order.financial_status === "paid" && order.status === "scheduled_for_juicing" && !order.stripe_payment_intent_id && order.is_test_order !== true && order.is_abandoned_checkout !== true && order.do_not_recover !== true && !(Number(order.amount_refunded || 0) > 0) && (receipt?.revision === "2026-09-08.reward-settlement-v1" || receipt?.revision === "2026-09-09.credit-settlement-v2" && /^credit:[a-f0-9]{64}$/.test(receipt.credit_reservation_id || "") && Number.isSafeInteger(receipt.credit_redeemed_cents) && receipt.credit_redeemed_cents > 0 && (receipt.points_redeemed === 0 ? receipt.reservation_id === receipt.credit_reservation_id : /^(points|reward):[a-f0-9]{64}$/.test(receipt.reservation_id || ""))) && /^cs_[A-Za-z0-9_]+$/.test(order.stripe_checkout_session_id || "") && receipt.checkout_session_id === order.stripe_checkout_session_id && claim.checkout_session_id === order.stripe_checkout_session_id && /^[a-f0-9]{64}$/.test(receipt.context_hash || "") && claim.context_hash === receipt.context_hash && receipt.reservation_id && (() => {
    const gifts = (Array.isArray(order.items) ? order.items : []).filter((item) => item.isBirthdayReward || item.birthday_product_id);
    if (!gifts.length) return !receipt.birthday_reservation_id && !receipt.birthday_product_id && !receipt.birthday_retail_cents;
    const gift = gifts[0];
    return gifts.length === 1 && /^birthday:[a-f0-9]{64}$/.test(receipt.birthday_reservation_id || "") && gift.isBirthdayReward === true && gift.quantity === 1 && gift.price === 0 && gift.product_id === receipt.birthday_product_id && gift.birthday_product_id === receipt.birthday_product_id && Number.isSafeInteger(receipt.birthday_retail_cents) && receipt.birthday_retail_cents > 0 && Math.round(gift.catalog_unit_price * 100) === receipt.birthday_retail_cents && Math.round(gift.birthday_discount_amount * 100) === receipt.birthday_retail_cents;
  })() && Number.isSafeInteger(receipt.points_redeemed) && receipt.points_redeemed >= (receipt.revision === "2026-09-09.credit-settlement-v2" ? 0 : 1) && /^evt_[A-Za-z0-9_]+$/.test(receipt.provider_event_id || "") && Number.isFinite(Date.parse(receipt.settled_at || "")), "reward_native_order_unsettled");
  const progress = order.reward_handoff;
  const step = progress?.steps?.native_operations;
  check7(progress?.revision === "2026-09-08.reward-handoff-v1" && progress.checkout_session_id === order.stripe_checkout_session_id && progress.context_hash === receipt.context_hash && step?.state === "dispatching" && step.attempt_id === claim.attempt_id, "reward_native_claim_not_current");
  check7(
    typeof order.customer_email === "string" && order.customer_email.trim() && typeof order.customer_name === "string" && order.customer_name.trim() && typeof order.order_number === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(order.order_number) && day2(order.assigned_production_day) && day2(order.assigned_delivery_date) && order.assigned_production_day <= order.assigned_delivery_date && typeof order.delivery_window_label === "string" && order.delivery_window_label.trim() && ["address_line1", "address_city", "address_state", "address_postal_code", "delivery_address"].every((key) => typeof order[key] === "string" && order[key].trim()) && !["subscription", "pos"].includes(order.order_type) && !order.stripe_subscription_id && (!order.fulfillment_method || order.fulfillment_method === "delivery") && Array.isArray(order.items) && order.items.length > 0 && order.items.length <= 50,
    "reward_native_order_details_incomplete"
  );
  order.items.forEach((item) => nativeItemSnapshot(item, true));
  const contexts = await entities2.CheckoutSession.filter({ stripe_session_id: order.stripe_checkout_session_id }, void 0, 2);
  const context2 = Array.isArray(contexts) && contexts.length === 1 ? contexts[0] : null;
  const data = context2?.checkout_data;
  check7(
    context2?.customer_email === order.customer_email && context2?.order_number === order.order_number && data?.checkout_context_hash === receipt.context_hash && data?.reward_reservation_id === receipt.reservation_id && data?.total === 0 && JSON.stringify(data?.items) === JSON.stringify(order.items),
    "reward_native_checkout_snapshot_changed"
  );
  const supplied = body2.order || body2.data;
  if (supplied) check7(
    supplied.id === order.id && JSON.stringify(supplied.items) === JSON.stringify(order.items) && supplied.order_number === order.order_number && supplied.customer_email === order.customer_email && supplied.assigned_delivery_date === order.assigned_delivery_date && supplied.assigned_production_day === order.assigned_production_day && [
      "address_line1",
      "address_line2",
      "address_city",
      "address_state",
      "address_postal_code",
      "delivery_address",
      "delivery_window_label",
      "customer_name",
      "contact_phone"
    ].every((key) => JSON.stringify(supplied[key]) === JSON.stringify(order[key])),
    "reward_native_supplied_order_changed"
  );
  return order;
}

// joined:base44/functions/stripeWebhook/rewardNativeHandoff.js
var check8 = (value, code) => {
  if (!value) throw new Error(code);
};
var keyOf = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
var id4 = (value) => typeof value === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(value);
var itemProof = (item) => ({ ...nativeItemSnapshot(item, true), title: item.title, quantity: item.quantity, price: item.price });
var sameItems = (left, right) => Array.isArray(left) && left.length === right.length && JSON.stringify(left.map(itemProof)) === JSON.stringify(right.map(itemProof));
function createRewardNativeHandoffAdapter({ base44, internalSecret }) {
  const entities2 = base44.asServiceRole.entities;
  const current = async (snapshot3, key, claim = false) => {
    const order = await readCurrentRewardHandoffOrder(entities2, snapshot3, "native_operations", key, claim);
    check8(["assigned_production_day", "address_line1", "address_line2", "address_city", "address_state", "address_postal_code"].every((field) => JSON.stringify(order[field]) === JSON.stringify(snapshot3[field])), "reward_native_address_or_schedule_changed");
    return order;
  };
  const claimFor = (order, key) => ({
    revision: REWARD_NATIVE_REVISION,
    idempotency_key: key,
    checkout_session_id: order.stripe_checkout_session_id,
    context_hash: order.reward_settlement.context_hash,
    attempt_id: order.reward_handoff?.steps?.native_operations?.attempt_id
  });
  async function uniqueAcross(entity, filters, code) {
    const found = /* @__PURE__ */ new Map();
    for (const filter of filters) {
      const rows = await entity.filter(filter, void 0, 3);
      check8(Array.isArray(rows) && rows.length < 3, `${code}_read_incomplete`);
      for (const row of rows) {
        check8(id4(row.id), `${code}_id_invalid`);
        found.set(row.id, row);
      }
    }
    check8(found.size <= 1, `${code}_not_unique`);
    return [...found.values()][0] || null;
  }
  async function proof3(order) {
    check8(
      Array.isArray(order.items) && order.items.length > 0 && order.items.length <= 50,
      "reward_native_items_invalid"
    );
    const mirror = await uniqueAcross(entities2.ShopifyOrder, [
      { base44_order_id: order.id },
      { shopify_order_number: order.order_number },
      { shopify_order_id: `customer_app:${order.id}` }
    ], "reward_native_mirror");
    const task = await uniqueAcross(entities2.FulfillmentTask, [
      { base44_order_id: order.id },
      { order_number: order.order_number },
      { shopify_order_number: order.order_number },
      ...mirror ? [{ order_id: mirror.id }] : []
    ], "reward_native_task");
    const batches = await entities2.ProductionBatch.filter({ production_date: order.assigned_production_day }, void 0, 501);
    check8(Array.isArray(batches) && batches.length < 501, "reward_native_batch_read_incomplete");
    const expected = /* @__PURE__ */ new Map();
    for (const item of order.items) {
      itemProof(item);
      const parts = item.category === "bundle" ? item.bundle_composition : null;
      if (item.category === "bundle") check8(
        Array.isArray(parts) && parts.length > 0 && parts.reduce((sum, part) => sum + part.quantity, 0) === item.bottles_per_unit,
        "reward_native_bundle_snapshot_incomplete"
      );
      const rows = parts || (["juice", "shot"].includes(item.category) ? [{ product_name: item.title, quantity: 1 }] : []);
      for (const part of rows) {
        const key = `${keyOf(part.product_name)}:${keyOf(item.title)}`;
        expected.set(key, (expected.get(key) || 0) + item.quantity * part.quantity);
      }
    }
    check8(expected.size > 0, "reward_native_production_demand_missing");
    const actual = /* @__PURE__ */ new Map();
    const batchIds = /* @__PURE__ */ new Set();
    for (const batch of batches) {
      const sources = Array.isArray(batch.order_sources) ? batch.order_sources : [];
      const matched = sources.filter((source) => source.order_number === order.order_number || source.order_id === order.id || source.customer_app_order_id === order.id || mirror && source.order_id === mirror.id);
      if (!matched.length) continue;
      check8(id4(batch.id) && !batchIds.has(batch.id) && batch.is_test_batch !== true && ["customer_app_native", "customer_app_native_mixed_demand"].includes(batch.source_system) && ["native_owned_order_demand", "native_owned_mixed_demand"].includes(batch.native_owner_status) && !["archived", "cancelled", "canceled"].includes(batch.status), "reward_native_batch_invalid");
      batchIds.add(batch.id);
      check8(
        Number.isSafeInteger(batch.planned_units) && batch.planned_units > 0 && sources.every((source) => Number.isSafeInteger(source.quantity) && source.quantity > 0) && sources.reduce((sum, source) => sum + source.quantity, 0) === batch.planned_units,
        "reward_native_batch_source_totals_mismatch"
      );
      for (const source of matched) {
        check8(source.order_number === order.order_number && source.customer_email === order.customer_email && [order.id, mirror?.id].includes(source.order_id) && ["direct", "bundle"].includes(source.source_type), "reward_native_batch_source_mismatch");
        const key = `${keyOf(batch.product_name)}:${keyOf(source.source_item)}`;
        actual.set(key, (actual.get(key) || 0) + source.quantity);
      }
    }
    if (!mirror && !task && actual.size === 0) return null;
    check8(mirror && task && actual.size === expected.size && [...expected].every(([key, quantity]) => actual.get(key) === quantity), "reward_native_projection_partial");
    const commonFields = {
      customer_email: order.customer_email,
      customer_name: order.customer_name,
      assigned_delivery_date: order.assigned_delivery_date,
      production_date: order.assigned_production_day,
      address_line1: order.address_line1,
      address_city: order.address_city,
      address_state: order.address_state,
      address_postal_code: order.address_postal_code,
      delivery_window_label: order.delivery_window_label
    };
    check8(
      Object.entries(commonFields).every(([key, value]) => mirror[key] === value && task[key] === value) && (mirror.address_line2 || "") === (order.address_line2 || "") && (task.address_line2 || "") === (order.address_line2 || ""),
      "reward_native_contact_or_schedule_mismatch"
    );
    check8(
      mirror.base44_order_id === order.id && mirror.shopify_order_number === order.order_number && mirror.stripe_checkout_session_id === order.stripe_checkout_session_id && mirror.total_price === 0 && mirror.payment_status === "paid" && mirror.fulfillment_method === "delivery" && mirror.source_type === "customer_app_one_time" && sameItems(mirror.line_items, order.items),
      "reward_native_mirror_mismatch"
    );
    check8(task.base44_order_id === order.id && task.order_id === mirror.id && task.native_shopify_order_id === mirror.id && task.shopify_order_id === mirror.id && task.order_number === order.order_number && task.shopify_order_number === order.order_number && task.fulfillment_number === 1 && task.fulfillment_type === "delivery" && task.total_price === 0 && task.payment_status === "paid" && task.delivery_date === order.assigned_delivery_date && task.scheduled_date === order.assigned_delivery_date && task.task_source === "syncOrderToHub" && task.created_from_native_ops === true && task.address === order.delivery_address && sameItems(task.items, order.items), "reward_native_task_mismatch");
    return { outcome: "completed", evidence_id: `native_order:${mirror.id}:task:${task.id}` };
  }
  return { native_operations: {
    preflight: async ({ order: snapshot3, idempotencyKey }) => {
      await current(snapshot3, idempotencyKey);
      check8(
        typeof internalSecret === "string" && internalSecret && typeof base44.asServiceRole.functions.fetch === "function",
        "reward_native_transport_unavailable"
      );
    },
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey);
      const result = await proof3(order);
      await current(snapshot3, idempotencyKey);
      return result;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey, true);
      const body2 = {
        order_id: order.id,
        data: order,
        native_only: true,
        native_source: "customer_app_one_time",
        event_type: "order.created",
        idempotency_key: idempotencyKey,
        request_id: idempotencyKey,
        reward_native_handoff: claimFor(order, idempotencyKey)
      };
      await readRewardNativeOrder(entities2, body2);
      const previous = await proof3(order);
      if (previous) {
        await current(snapshot3, idempotencyKey, true);
        return previous;
      }
      check8(
        typeof internalSecret === "string" && internalSecret && typeof base44.asServiceRole.functions.fetch === "function",
        "reward_native_transport_unavailable"
      );
      await current(snapshot3, idempotencyKey, true);
      const response = await base44.asServiceRole.functions.fetch("/syncOrderToHub", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-internal-secret": internalSecret },
        body: JSON.stringify(body2),
        signal: AbortSignal.timeout(6e4)
      });
      check8(response.ok, "reward_native_runtime_unconfirmed");
      const data = await response.json();
      check8(data?.success === true && data.native_only === true && data.hub_sync_skipped === true && data.production_batch_materialization?.success === true && data.production_batch_materialization.skipped === false, "reward_native_runtime_incomplete");
      await current(snapshot3, idempotencyKey, true);
      const result = await proof3(order);
      check8(result, "reward_native_persisted_projection_missing");
      await current(snapshot3, idempotencyKey, true);
      return result;
    }
  } };
}

// joined:base44/functions/stripeWebhook/rewardShopifyHandoff.js
var REWARD_SHOPIFY_REVISION = "2026-09-08.reward-shopify-mirror-v1";
var check9 = (ok, code) => {
  if (!ok) throw new Error(code);
};
var same6 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var moneyIsZero = (money2) => money2?.currencyCode === "USD" && /^0(?:\.0+)?$/.test(String(money2.amount));
var opaque2 = (value) => typeof value === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(value);
var attributes = (values) => Object.entries(values).map(([key, value]) => ({ key, value: String(value) }));
var orderFields = `id email sourceIdentifier tags cancelledAt test displayFinancialStatus displayFulfillmentStatus
  currencyCode totalPriceSet { shopMoney { amount currencyCode } }
  totalTaxSet { shopMoney { amount currencyCode } } totalShippingPriceSet { shopMoney { amount currencyCode } }
  customAttributes { key value }
  shippingAddress { address1 address2 city provinceCode zip countryCodeV2 }
  lineItems(first: 51) { pageInfo { hasNextPage } nodes { title quantity requiresShipping
    originalUnitPriceSet { shopMoney { amount currencyCode } }
    variant { id } customAttributes { key value } } }`;
var searchQuery = `query RewardMirror($query: String!) { orders(first: 2, query: $query) {
  pageInfo { hasNextPage } nodes { ${orderFields} } } }`;
var readQuery = `query RewardMirrorById($id: ID!) { order(id: $id) { ${orderFields} } }`;
var createMutation = `mutation RewardMirrorCreate($order: OrderCreateOrderInput!, $options: OrderCreateOptionsInput) {
  orderCreate(order: $order, options: $options) { userErrors { field message } order { id } } }`;
function createRewardShopifyHandoffAdapter({ base44, fetchShopify, shopifyStoreUrl, shopifyApiToken }) {
  const entities2 = base44.asServiceRole.entities;
  async function current(snapshot3, key, claim = false) {
    const order = await readCurrentRewardHandoffOrder(entities2, snapshot3, "shopify_mirror", key, claim);
    check9(opaque2(order.id) && [
      "assigned_production_day",
      "address_line1",
      "address_line2",
      "address_city",
      "address_state",
      "address_postal_code"
    ].every((field) => same6(order[field], snapshot3[field])), "reward_shopify_order_changed");
    check9(order.reward_handoff?.steps?.native_operations?.state === "complete", "reward_shopify_native_handoff_required");
    const contexts = await entities2.CheckoutSession.filter({ stripe_session_id: order.stripe_checkout_session_id }, void 0, 2);
    const context2 = contexts?.length === 1 ? contexts[0] : null;
    const data = context2?.checkout_data;
    check9(data && context2.customer_email === order.customer_email && context2.order_number === order.order_number && data.checkout_context_hash === order.reward_settlement.context_hash && data.reward_reservation_id === order.reward_settlement.reservation_id && data.total === 0 && same6(data.items, order.items), "reward_shopify_checkout_context_mismatch");
    const directOnly = /^points:[a-f0-9]{64}$/.test(order.reward_settlement.reservation_id);
    const creditCovered = order.reward_settlement.revision === "2026-09-09.credit-settlement-v2";
    const mixedPoints = !directOnly && data.points_used > 0;
    if (directOnly || mixedPoints || creditCovered) {
      const verify = creditCovered ? verifiedNoPaymentCreditSnapshot : directOnly ? verifiedNoPaymentPointsSnapshot : verifiedNoPaymentTierPointsSnapshot;
      const redeemed = verify(data, {
        checkout_version: "4.0_reward_no_payment",
        checkout_mode: "account",
        customer_email: order.customer_email,
        order_number: order.order_number,
        checkout_context_hash: order.reward_settlement.context_hash,
        reward_reservation_id: order.reward_settlement.reservation_id,
        ...data.birthday_reservation_id ? {
          birthday_reservation_id: data.birthday_reservation_id,
          no_payment_birthday: noPaymentBirthdayMetadata(data)
        } : {},
        ...directOnly ? { no_payment_points: String(data.points_used) } : {},
        ...creditCovered ? {
          credit_reservation_id: order.reward_settlement.credit_reservation_id,
          credit_reservation_cents: String(order.reward_settlement.credit_redeemed_cents)
        } : {}
      });
      check9(
        (creditCovered ? redeemed.points : redeemed) === order.reward_settlement.points_redeemed && (!creditCovered || redeemed.credit_cents === order.reward_settlement.credit_redeemed_cents) && order.subtotal === data.subtotal && order.total_discounts === data.total_discounts,
        "reward_shopify_checkout_context_mismatch"
      );
    }
    check9([
      "delivery_fee",
      "tax",
      "tax_amount",
      "promotion_discount_amount",
      ...!creditCovered ? ["credits_discount"] : [],
      ...!directOnly && !mixedPoints && !creditCovered ? ["points_discount"] : []
    ].every((field) => Number(data[field] || 0) === 0 && Number(order[field] || 0) === 0), "reward_shopify_nonzero_adjustment_unhandled");
    check9(Array.isArray(order.items) && order.items.length > 0 && order.items.length <= 50 && (directOnly || mixedPoints || creditCovered || order.items.every((item) => item.price === 0)), "reward_shopify_net_zero_lines_required");
    for (const item of order.items) nativeItemSnapshot(item, true);
    check9(
      [
        "address_line1",
        "address_city",
        "address_state",
        "address_postal_code",
        "assigned_delivery_date",
        "delivery_window_label"
      ].every((field) => typeof order[field] === "string" && order[field].trim()),
      "reward_shopify_delivery_details_required"
    );
    return order;
  }
  function endpoint() {
    check9(
      typeof fetchShopify === "function" && typeof shopifyApiToken === "string" && shopifyApiToken,
      "reward_shopify_credentials_unavailable"
    );
    const host = String(shopifyStoreUrl || "").replace(/^https:\/\//, "").replace(/\/$/, "");
    check9(/^[a-z0-9][a-z0-9-]*\.myshopify\.com$/.test(host), "reward_shopify_host_invalid");
    return `https://${host}/admin/api/2026-07/graphql.json`;
  }
  async function graphql(query, variables) {
    const response = await fetchShopify(endpoint(), { method: "POST", headers: {
      "Content-Type": "application/json",
      "X-Shopify-Access-Token": shopifyApiToken
    }, body: JSON.stringify({ query, variables }), signal: AbortSignal.timeout(3e4), redirect: "error" });
    check9(response.ok, "reward_shopify_http_unconfirmed");
    const body2 = await response.json();
    check9(body2 && !body2.errors?.length && body2.data, "reward_shopify_graphql_unconfirmed");
    return body2.data;
  }
  const tag = (order) => `nuvira-reward-${order.id}`;
  const orderAttributes = (order) => ({
    nuvira_mirror_revision: REWARD_SHOPIFY_REVISION,
    base44_order_id: order.id,
    nuvira_order_number: order.order_number,
    nuvira_checkout_session: order.stripe_checkout_session_id,
    nuvira_checkout_context: order.reward_settlement.context_hash,
    nuvira_reward_reservation: order.reward_settlement.reservation_id,
    nuvira_production_date: order.assigned_production_day,
    nuvira_delivery_date: order.assigned_delivery_date,
    nuvira_delivery_window: order.delivery_window_label,
    nuvira_payment_method: "earned_reward_no_payment_required"
  });
  const lineAttributes = (item, index) => ({
    nuvira_line_index: String(index),
    nuvira_product_id: item.product_id,
    nuvira_title: item.title,
    nuvira_size: item.size,
    nuvira_checkout_item: JSON.stringify({
      ...nativeItemSnapshot(item, true),
      title: item.title,
      quantity: item.quantity,
      price: item.price
    })
  });
  function verifyAttributes(actual, expected) {
    check9(
      Array.isArray(actual) && actual.length === Object.keys(expected).length && new Set(actual.map((row) => row.key)).size === actual.length && actual.every((row) => expected[row.key] !== void 0 && row.value === String(expected[row.key])),
      "reward_shopify_attributes_mismatch"
    );
  }
  function proof3(order, remote, initial = false) {
    if (!remote) return null;
    check9(
      /^gid:\/\/shopify\/Order\/[0-9]+$/.test(remote.id || "") && remote.email === order.customer_email && remote.sourceIdentifier === order.id && remote.test === false && !remote.cancelledAt && remote.displayFinancialStatus === "PAID" && remote.currencyCode === "USD" && Array.isArray(remote.tags) && remote.tags.includes("base44-app") && remote.tags.includes(tag(order)),
      "reward_shopify_identity_or_status_mismatch"
    );
    if (initial) check9(remote.displayFulfillmentStatus === "UNFULFILLED", "reward_shopify_unexpected_fulfillment");
    check9([remote.totalPriceSet, remote.totalTaxSet, remote.totalShippingPriceSet].every((value) => moneyIsZero(value?.shopMoney)), "reward_shopify_total_mismatch");
    verifyAttributes(remote.customAttributes, orderAttributes(order));
    const address = remote.shippingAddress;
    check9(address?.address1 === order.address_line1 && (address.address2 || "") === (order.address_line2 || "") && address.city === order.address_city && address.provinceCode === order.address_state && address.zip === order.address_postal_code && address.countryCodeV2 === "US", "reward_shopify_address_mismatch");
    const connection = remote.lineItems;
    check9(connection?.pageInfo?.hasNextPage === false && Array.isArray(connection.nodes) && connection.nodes.length === order.items.length, "reward_shopify_line_read_incomplete");
    const seen = /* @__PURE__ */ new Set();
    for (const line of connection.nodes) {
      const index = line.customAttributes?.find((row) => row.key === "nuvira_line_index")?.value;
      check9(/^(0|[1-9][0-9]?)$/.test(index || "") && !seen.has(index), "reward_shopify_line_identity_invalid");
      seen.add(index);
      const item = order.items[Number(index)];
      check9(item, "reward_shopify_extra_line");
      verifyAttributes(line.customAttributes, lineAttributes(item, Number(index)));
      check9(line.title === item.title && line.quantity === item.quantity && line.requiresShipping === true && moneyIsZero(line.originalUnitPriceSet?.shopMoney), "reward_shopify_line_amount_mismatch");
      const variant = item.shopify_variant_id;
      check9(variant ? String(variant).match(/^[0-9]+$/) && line.variant?.id === `gid://shopify/ProductVariant/${variant}` : !line.variant, "reward_shopify_variant_mismatch");
    }
    return { outcome: "completed", evidence_id: `shopify_order:${remote.id.split("/").at(-1)}` };
  }
  async function search(order) {
    const data = await graphql(searchQuery, { query: `tag:${tag(order)}` });
    const result = data.orders;
    check9(
      result?.pageInfo?.hasNextPage === false && Array.isArray(result.nodes) && result.nodes.length <= 1,
      "reward_shopify_mirror_not_unique"
    );
    return result.nodes[0] || null;
  }
  return { shopify_mirror: {
    preflight: async ({ order: snapshot3, idempotencyKey }) => {
      await current(snapshot3, idempotencyKey);
      endpoint();
    },
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey);
      const result = proof3(order, await search(order));
      await current(snapshot3, idempotencyKey);
      return result;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey, true);
      const existing = proof3(order, await search(order));
      if (existing) {
        await current(snapshot3, idempotencyKey, true);
        return existing;
      }
      check9(order.status === "scheduled_for_juicing", "reward_shopify_lifecycle_advanced");
      const lineItems = order.items.map((item, index) => {
        if (item.shopify_variant_id) check9(/^[0-9]+$/.test(String(item.shopify_variant_id)), "reward_shopify_variant_invalid");
        const properties = Object.entries(lineAttributes(item, index)).map(([name, value]) => ({ name, value }));
        check9(properties.every((row) => row.value.length <= 4e3), "reward_shopify_line_metadata_too_large");
        return {
          title: item.title,
          quantity: item.quantity,
          requiresShipping: true,
          priceSet: { shopMoney: { amount: "0.00", currencyCode: "USD" } },
          properties,
          ...item.shopify_variant_id ? { variantId: `gid://shopify/ProductVariant/${item.shopify_variant_id}` } : {}
        };
      });
      await current(snapshot3, idempotencyKey, true);
      const result = await graphql(createMutation, { order: {
        email: order.customer_email,
        currency: "USD",
        sourceIdentifier: order.id,
        tags: ["base44-app", tag(order)],
        note: `Base44 Order #${order.order_number}; earned reward, no payment required.`,
        customAttributes: attributes(orderAttributes(order)),
        financialStatus: "PAID",
        lineItems,
        shippingAddress: {
          address1: order.address_line1,
          address2: order.address_line2 || "",
          city: order.address_city,
          provinceCode: order.address_state,
          zip: order.address_postal_code,
          countryCode: "US"
        }
        // No transaction, customer upsert, marketing consent, discount replay,
        // fulfillment or shipping fee is fabricated for this zero-cash mirror.
      }, options: { inventoryBehaviour: "BYPASS", sendReceipt: false, sendFulfillmentReceipt: false } });
      check9(result.orderCreate && Array.isArray(result.orderCreate.userErrors) && result.orderCreate.userErrors.length === 0 && /^gid:\/\/shopify\/Order\/[0-9]+$/.test(result.orderCreate.order?.id || ""), "reward_shopify_creation_unconfirmed");
      await current(snapshot3, idempotencyKey, true);
      const remoteId = result.orderCreate.order.id;
      const readback = await graphql(readQuery, { id: remoteId });
      check9(readback.order?.id === remoteId, "reward_shopify_readback_missing");
      const receipt = proof3(order, readback.order, true);
      const unique = await search(order);
      check9(unique?.id === remoteId, "reward_shopify_search_not_settled");
      proof3(order, unique, true);
      await current(snapshot3, idempotencyKey, true);
      return receipt;
    }
  } };
}

// joined:base44/functions/stripeWebhook/rewardOperationsHandoff.js
var check10 = (value, code) => {
  if (!value) throw new Error(code);
};
var clean2 = (value) => String(value ?? "").trim().replace(/\s+/g, " ");
var escape = (value) => clean2(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
var recipient = "operations@nuvirajuice.com";
function createRewardOperationsHandoffAdapters({ base44, fetchEmail, resendApiKey }) {
  const entities2 = base44.asServiceRole.entities;
  const current = (snapshot3, key, claim = false) => readCurrentRewardHandoffOrder(entities2, snapshot3, "operations_email", key, claim);
  function payload(order) {
    check10(/^[A-Za-z0-9._:-]{1,120}$/.test(order.order_number) && typeof order.delivery_address === "string" && clean2(order.delivery_address) && /^\d{4}-\d{2}-\d{2}$/.test(order.assigned_delivery_date || "") && Number.isFinite(Date.parse(`${order.assigned_delivery_date}T12:00:00Z`)) && (/* @__PURE__ */ new Date(`${order.assigned_delivery_date}T12:00:00Z`)).toISOString().slice(0, 10) === order.assigned_delivery_date && typeof order.delivery_window_label === "string" && clean2(order.delivery_window_label) && Array.isArray(order.items) && order.items.length > 0 && order.items.length <= 50 && order.items.every((item) => typeof item.title === "string" && clean2(item.title) && item.title.length <= 160 && Number.isSafeInteger(item.quantity) && item.quantity > 0 && Number.isFinite(item.price) && item.price >= 0), "reward_operations_details_incomplete");
    check10(
      !/\b(?:undefined|null|NaN)\b|\[object Object\]/i.test([
        order.order_number,
        order.customer_email,
        order.delivery_address,
        order.delivery_window_label,
        ...order.items.map((item) => item.title)
      ].join("\n")),
      "reward_operations_placeholder_detected"
    );
    return {
      order_id: order.id,
      order_number: order.order_number,
      customer_email: order.customer_email,
      items: order.items,
      total: 0,
      delivery_address: order.delivery_address,
      reward_checkout_session_id: order.stripe_checkout_session_id,
      suppress_push: true
    };
  }
  async function proof3(order) {
    payload(order);
    const rows = await entities2.CustomerMessageDeliveryLog.filter({
      idempotency_key: `internal_order_processed_${order.id}`
    }, "-created_date", 20);
    check10(Array.isArray(rows) && rows.length < 20, "reward_operations_email_log_incomplete");
    if (!rows.length) return null;
    check10(
      rows.every((row) => row.channel === "email" && row.provider === "resend" && row.message_type === "transactional_order" && row.order_id === order.id && row.order_number === order.order_number && row.customer_email === recipient && row.metadata?.recipient_scope === "internal_operations" && ["sent", "delivered"].includes(row.status) && /^[a-f0-9-]{36}$/i.test(row.provider_message_id || "")),
      "reward_operations_email_log_invalid"
    );
    const ids = new Set(rows.map((row) => row.provider_message_id));
    check10(ids.size === 1, "reward_operations_email_duplicate_provider_messages");
    check10(
      typeof fetchEmail === "function" && typeof resendApiKey === "string" && resendApiKey,
      "reward_operations_email_readback_unavailable"
    );
    const providerId = [...ids][0];
    const response = await fetchEmail(`https://api.resend.com/emails/${providerId}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${resendApiKey}` },
      signal: AbortSignal.timeout(1e4)
    });
    check10(response.ok, "reward_operations_email_provider_read_failed");
    const message = await response.json();
    check10(message?.id === providerId && Array.isArray(message.to) && message.to.length === 1 && message.to[0] === recipient && Array.isArray(message.cc) && message.cc.length === 0 && Array.isArray(message.bcc) && message.bcc.length === 0 && !message.scheduled_at && ["sent", "delivered", "opened", "clicked"].includes(message.last_event) && message.subject === `Order #${order.order_number} Processed`, "reward_operations_email_provider_mismatch");
    const html = message.html;
    check10(typeof html === "string" && !/\b(?:undefined|null|NaN)\b|\[object Object\]|Payment received|app\.base44\.com/i.test(html) && html.includes(`Order #${escape(order.order_number)} Processed`) && html.includes(escape(order.customer_email)) && html.includes(escape(order.delivery_address)) && html.includes(`${escape(order.assigned_delivery_date)} \xB7 ${escape(order.delivery_window_label)} Central Time`) && html.includes("Reward redeemed \u2014 no payment required; scheduled for juicing") && html.includes(`https://nuvirajuice.com/admin/orders?order=${encodeURIComponent(order.order_number)}`) && /Total:\s*\$0\.00\b/.test(html), "reward_operations_email_content_mismatch");
    const expected = order.items.map((item) => `<tr><td style="padding: 8px;">${escape(item.title)}</td><td style="padding: 8px;">x${item.quantity}</td><td style="padding: 8px;">$${(item.price * item.quantity).toFixed(2)}</td></tr>`).join("");
    const tables = [...html.matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)];
    check10(tables.length === 1 && tables[0][1].trim() === expected, "reward_operations_email_items_mismatch");
    return { outcome: "completed", evidence_id: `resend:${providerId}` };
  }
  const operations_email = {
    preflight: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey);
      payload(order);
      check10(
        typeof fetchEmail === "function" && typeof resendApiKey === "string" && resendApiKey,
        "reward_operations_email_readback_unavailable"
      );
    },
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey);
      const result = await proof3(order);
      await current(snapshot3, idempotencyKey);
      return result;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey, true);
      check10(
        typeof fetchEmail === "function" && typeof resendApiKey === "string" && resendApiKey,
        "reward_operations_email_readback_unavailable"
      );
      let result = await proof3(order);
      if (!result) {
        await current(snapshot3, idempotencyKey, true);
        await base44.asServiceRole.functions.invoke("getAdminOperationsDashboardSummary", {
          gateway_action: "notifyOrderProcessed",
          payload: payload(order)
        });
        await current(snapshot3, idempotencyKey, true);
        result = await proof3(order);
      }
      check10(result, "reward_operations_email_unconfirmed");
      await current(snapshot3, idempotencyKey, true);
      return result;
    }
  };
  const pushRevision = "2026-09-08.reward-operations-push-v1";
  const currentPush = (snapshot3, key, claim = false) => readCurrentRewardHandoffOrder(entities2, snapshot3, "operations_push", key, claim);
  async function checkRecipients(order, receipts) {
    check10(
      Array.isArray(receipts) && receipts.length > 0 && receipts.length <= 250 && new Set(receipts.map((row) => row.notification_id)).size === receipts.length,
      "reward_operations_push_recipients_incomplete"
    );
    let accepted = 0;
    for (const receipt of receipts) {
      check10(/^[A-Za-z0-9._:-]{1,120}$/.test(receipt.notification_id || ""), "reward_operations_notification_id_invalid");
      const rows = await entities2.Notification.filter({ id: receipt.notification_id }, void 0, 2);
      const notification = rows?.length === 1 ? rows[0] : null;
      check10(notification && notification.idempotency_key === `admin_order_processed_${order.id}_${notification.customer_email}` && notification.order_id === order.id && notification.title === "New NuVira Order" && notification.message === `Reward order #${order.order_number} is confirmed and ready for operations. No payment required.` && notification.deep_link === "/admin/orders" && notification.type === "order_update" && notification.notification_subtype === "admin_order_processed", "reward_operations_notification_mismatch");
      if (receipt.reason === "no_eligible_device") {
        check10(receipt.token_count === 0 && receipt.sent_count === 0, "reward_operations_skip_invalid");
      } else {
        check10(!receipt.reason && Number.isSafeInteger(receipt.token_count) && receipt.token_count > 0 && receipt.sent_count === receipt.token_count, "reward_operations_push_acceptance_incomplete");
        accepted += receipt.sent_count;
      }
    }
    return accepted;
  }
  async function pushProof(order, key) {
    const rows = await entities2.CustomerMessageDeliveryLog.filter({ idempotency_key: key }, void 0, 2);
    check10(Array.isArray(rows) && rows.length < 2, "reward_operations_push_receipt_not_unique");
    if (!rows.length) return null;
    const row = rows[0];
    const data = row.metadata;
    check10(/^[A-Za-z0-9._:-]{1,120}$/.test(row.id || "") && row.channel === "push" && row.provider === "internal" && row.message_type === "internal_operations" && row.order_id === order.id && row.order_number === order.order_number && data?.revision === pushRevision && data.checkout_session_id === order.stripe_checkout_session_id && data.context_hash === order.reward_settlement.context_hash, "reward_operations_push_receipt_mismatch");
    if (data.reason === "channel_disabled") {
      check10(
        row.status === "skipped" && Array.isArray(data.recipients) && data.recipients.length === 0,
        "reward_operations_push_disabled_receipt_invalid"
      );
      return { outcome: "skipped", reason: "channel_disabled", evidence_id: `operations_push_skip:${row.id}` };
    }
    const accepted = await checkRecipients(order, data.recipients);
    check10(accepted > 0 ? row.status === "sent" && !data.reason : row.status === "skipped" && data.reason === "no_eligible_device", "reward_operations_push_status_mismatch");
    return accepted > 0 ? { outcome: "completed", evidence_id: `operations_push_acceptance:${row.id}` } : { outcome: "skipped", reason: "no_eligible_device", evidence_id: `operations_push_skip:${row.id}` };
  }
  const operations_push = {
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentPush(snapshot3, idempotencyKey);
      const result = await pushProof(order, idempotencyKey);
      await currentPush(snapshot3, idempotencyKey);
      return result;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await currentPush(snapshot3, idempotencyKey, true);
      payload(order);
      const previous = await pushProof(order, idempotencyKey);
      if (previous) {
        await currentPush(snapshot3, idempotencyKey, true);
        return previous;
      }
      await currentPush(snapshot3, idempotencyKey, true);
      const result = await base44.asServiceRole.functions.invoke("sendAdminOrderProcessedNotification", {
        order_id: order.id,
        order_number: order.order_number,
        customer_email: order.customer_email,
        reward_checkout_session_id: order.stripe_checkout_session_id,
        require_complete_readback: true
      });
      const data = result?.data || result;
      check10(data?.success === true && data.complete_readback === true, "reward_operations_push_runtime_unconfirmed");
      let reason;
      let receipts = [];
      if (data.reason === "admin_order_processed_push_disabled" && data.push_attempted === false && data.push_sent === false && data.push_token_count === 0) reason = "channel_disabled";
      else {
        check10(
          data.order_id === order.id && data.order_number === order.order_number && Array.isArray(data.recipient_results) && data.recipient_results.length === data.recipient_count && data.duplicate_count === 0 && data.notification_created_count === data.recipient_count,
          "reward_operations_push_recipients_unconfirmed"
        );
        receipts = data.recipient_results.map((item) => {
          check10(
            item.complete_readback === true && item.failed_count === 0 && item.revoked_count === 0,
            "reward_operations_recipient_push_unconfirmed"
          );
          const noDevice = item.push_attempted === false && item.push_sent === false && item.token_count === 0 && item.sent_count === 0 && item.push_skipped_reason === "no_active_push_subscription";
          check10(
            noDevice || item.push_attempted === true && item.push_sent === true && !item.push_skipped_reason && Number.isSafeInteger(item.token_count) && item.token_count > 0 && item.sent_count === item.token_count,
            "reward_operations_recipient_push_incomplete"
          );
          return {
            notification_id: item.notification_id,
            token_count: item.token_count,
            sent_count: item.sent_count,
            ...noDevice ? { reason: "no_eligible_device" } : {}
          };
        });
        if (await checkRecipients(order, receipts) === 0) reason = "no_eligible_device";
      }
      await currentPush(snapshot3, idempotencyKey, true);
      await entities2.CustomerMessageDeliveryLog.create({
        idempotency_key: idempotencyKey,
        channel: "push",
        message_type: "internal_operations",
        provider: "internal",
        order_id: order.id,
        order_number: order.order_number,
        status: reason ? "skipped" : "sent",
        sent_at: (/* @__PURE__ */ new Date()).toISOString(),
        metadata: {
          revision: pushRevision,
          checkout_session_id: order.stripe_checkout_session_id,
          context_hash: order.reward_settlement.context_hash,
          recipients: receipts,
          ...reason ? { reason } : {}
        }
      });
      const saved = await pushProof(order, idempotencyKey);
      check10(saved, "reward_operations_push_receipt_not_saved");
      await currentPush(snapshot3, idempotencyKey, true);
      return saved;
    }
  };
  return { operations_email, operations_push };
}

// joined:base44/functions/stripeWebhook/rewardSmsHandoff.js
var check11 = (value, code) => {
  if (!value) throw new Error(code);
};
var opaque3 = (value) => typeof value === "string" && /^[A-Za-z0-9._:-]{1,160}$/.test(value);
var phone = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  return digits.length === 10 ? `+1${digits}` : digits.length >= 8 && digits.length <= 15 ? `+${digits}` : "";
};
function createRewardSmsHandoffAdapter({ base44, fetchStatus, apiKey, apiSecret, senderPhone }) {
  const entities2 = base44.asServiceRole.entities;
  const current = (snapshot3, key, claim = false) => readCurrentRewardHandoffOrder(entities2, snapshot3, "sms", key, claim);
  async function eligibility(order) {
    if (!String(order.contact_phone || "").trim()) return {
      outcome: "skipped",
      reason: "no_phone",
      evidence_id: `sms_no_phone:${order.id}`
    };
    check11(phone(order.contact_phone), "reward_sms_phone_invalid");
    const rows = await entities2.UserProfile.filter({ customer_email: order.customer_email }, void 0, 2);
    check11(Array.isArray(rows) && rows.length < 2, "reward_sms_profile_not_unique");
    const profile = rows[0];
    if (profile) check11(opaque3(profile.id) && profile.customer_email === order.customer_email, "reward_sms_profile_mismatch");
    if (!profile || profile.sms_consent !== true || phone(profile.phone) !== phone(order.contact_phone) || !Number.isFinite(Date.parse(profile.sms_consent_date || "")) || Date.parse(profile.sms_consent_date) > Date.now()) {
      return { outcome: "skipped", reason: "preference_opt_out", evidence_id: `sms_preference:${profile?.id || order.id}` };
    }
    return null;
  }
  function payload(order) {
    check11(opaque3(order.order_number) && Array.isArray(order.items) && order.items.length > 0 && order.items.length <= 50 && order.items.every((item) => typeof item.title === "string" && item.title.trim() && item.title.length <= 160 && Number.isSafeInteger(item.quantity) && item.quantity > 0) && /^\d{4}-\d{2}-\d{2}$/.test(order.assigned_delivery_date || "") && Number.isFinite(Date.parse(`${order.assigned_delivery_date}T12:00:00Z`)) && (/* @__PURE__ */ new Date(`${order.assigned_delivery_date}T12:00:00Z`)).toISOString().slice(0, 10) === order.assigned_delivery_date && typeof order.delivery_window_label === "string" && order.delivery_window_label.trim(), "reward_sms_details_incomplete");
    check11(!/\b(?:undefined|null|NaN)\b|\[object Object\]/i.test([
      order.order_number,
      order.delivery_window_label,
      ...order.items.map((item) => item.title)
    ].join("\n")), "reward_sms_placeholder_detected");
    return {
      order_id: order.id,
      phone_number: phone(order.contact_phone),
      order_number: order.order_number,
      items: order.items,
      total: 0,
      assigned_delivery_date: order.assigned_delivery_date,
      delivery_window_label: order.delivery_window_label,
      reward_checkout_session_id: order.stripe_checkout_session_id
    };
  }
  async function proof3(order) {
    const rows = await entities2.CustomerMessageDeliveryLog.filter({ idempotency_key: `order_confirmation_sms_${order.id}` }, "-created_date", 20);
    check11(Array.isArray(rows) && rows.length < 20, "reward_sms_log_read_incomplete");
    if (!rows.length) return null;
    const data = payload(order);
    check11(data.phone_number && rows.every((row) => row.channel === "sms" && row.provider === "sendblue" && row.message_type === "order_confirmation" && row.order_id === order.id && row.order_number === order.order_number && row.customer_phone === data.phone_number && ["sent", "delivered"].includes(row.status) && opaque3(row.provider_message_id) && row.metadata?.reward_checkout_session_id === order.stripe_checkout_session_id && row.metadata?.delivery_date === order.assigned_delivery_date && row.metadata?.delivery_window_label === order.delivery_window_label), "reward_sms_log_invalid");
    const ids = new Set(rows.map((row) => row.provider_message_id));
    check11(ids.size === 1, "reward_sms_multiple_provider_messages");
    check11(typeof fetchStatus === "function" && apiKey && apiSecret && phone(senderPhone), "reward_sms_readback_unavailable");
    const handle = [...ids][0];
    const response = await fetchStatus(`https://api.sendblue.co/api/status?handle=${encodeURIComponent(handle)}`, {
      method: "GET",
      headers: { "sb-api-key-id": apiKey, "sb-api-secret-key": apiSecret },
      signal: AbortSignal.timeout(1e4)
    });
    check11(response.ok, "reward_sms_provider_read_failed");
    const message = await response.json();
    check11(message?.message_handle === handle && message.number === data.phone_number && message.from_number === phone(senderPhone) && message.is_outbound === true && ["SENT", "DELIVERED", "READ"].includes(message.status) && Number(message.error_code || 0) === 0, "reward_sms_provider_identity_or_status_mismatch");
    const date = (/* @__PURE__ */ new Date(`${data.assigned_delivery_date}T12:00:00Z`)).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      timeZone: "America/Chicago"
    });
    const items = data.items.map((item) => `\u2022 ${item.title} x${item.quantity}`).join("\n");
    const expected = `\u{1F33F} NuVira Order Confirmed!

Order #${data.order_number}

${items}
Total: $0.00
\u{1F4C5} Delivery: ${date}, ${data.delivery_window_label}

We'll keep you updated as your juice is freshly pressed. Questions? Reply here or email support@nuvirajuice.com \u{1F49A}`;
    check11(message.content === expected, "reward_sms_content_mismatch");
    return { outcome: "completed", evidence_id: `sendblue:${handle}` };
  }
  return {
    preflight: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey);
      if (await eligibility(order)) return;
      payload(order);
      check11(typeof fetchStatus === "function" && apiKey && apiSecret && phone(senderPhone), "reward_sms_readback_unavailable");
    },
    reconcile: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey);
      const result = await proof3(order) || await eligibility(order);
      await current(snapshot3, idempotencyKey);
      return result;
    },
    perform: async ({ order: snapshot3, idempotencyKey }) => {
      const order = await current(snapshot3, idempotencyKey, true);
      const existing = await proof3(order) || await eligibility(order);
      if (existing) {
        await current(snapshot3, idempotencyKey, true);
        return existing;
      }
      const data = payload(order);
      check11(typeof fetchStatus === "function" && apiKey && apiSecret && phone(senderPhone), "reward_sms_readback_unavailable");
      await current(snapshot3, idempotencyKey, true);
      await base44.asServiceRole.functions.invoke("getAdminOperationsDashboardSummary", {
        gateway_action: "sendOrderSms",
        payload: data
      });
      const result = await proof3(order) || await eligibility(order);
      check11(result, "reward_sms_send_unconfirmed");
      await current(snapshot3, idempotencyKey, true);
      return result;
    }
  };
}

// joined:base44/functions/stripeWebhook/rewardHandoffRuntime.js
async function runVerifiedRewardHandoff({ base44, result, env, fetchImpl, now, attemptId }) {
  if (!isVerifiedNoPaymentOrder(result?.order) || typeof env?.get !== "function") {
    throw new Error("reward_handoff_settlement_required");
  }
  const resendApiKey = env.get("RESEND_API_KEY");
  const adapters = {
    ...createRewardNativeHandoffAdapter({ base44, internalSecret: env.get("CUSTOMER_APP_SYNC_SECRET") }),
    ...createRewardShopifyHandoffAdapter({
      base44,
      fetchShopify: fetchImpl,
      shopifyStoreUrl: env.get("SHOPIFY_STORE_URL"),
      shopifyApiToken: env.get("SHOPIFY_API_TOKEN")
    }),
    ...createRewardCustomerHandoffAdapters({ base44, fetchEmail: fetchImpl, resendApiKey }),
    ...createRewardOperationsHandoffAdapters({ base44, fetchEmail: fetchImpl, resendApiKey }),
    sms: createRewardSmsHandoffAdapter({
      base44,
      fetchStatus: fetchImpl,
      apiKey: env.get("SENDBLUE_API_KEY"),
      apiSecret: env.get("SENDBLUE_API_SECRET"),
      senderPhone: env.get("SENDBLUE_PHONE_NUMBER")
    })
  };
  return runRewardHandoff({
    entities: base44.asServiceRole.entities,
    orderId: result.order.id,
    adapters,
    ...now ? { now } : {},
    ...attemptId ? { attemptId } : {}
  });
}

// joined:base44/shared/routeReviewDecision.js
var check12 = (value, code) => {
  if (!value) throw new Error(code || "route_review_decision_unconfirmed");
};
var cents7 = (value) => Math.round(Number(value) * 100);
var retrieve = (stripe2, id6) => /^cs_/.test(id6) ? stripe2.checkout.sessions.retrieve(id6) : stripe2.paymentIntents.retrieve(id6, { expand: ["latest_charge"] });
function routeApprovalSchedule(data, meta) {
  const keys2 = {
    assigned_production_day: "assigned_production_day",
    assigned_delivery_date: "selected_delivery_date",
    delivery_window_label: "delivery_window_label",
    assigned_delivery_window_start: "delivery_window_start",
    assigned_delivery_window_end: "delivery_window_end"
  };
  if (!Object.entries(keys2).every(([key, metadataKey]) => data[key] && data[key] === meta[metadataKey])) return null;
  return {
    ...Object.fromEntries(Object.keys(keys2).map((key) => [key, data[key]])),
    production_date: data.assigned_production_day,
    delivery_date: data.assigned_delivery_date,
    delivery_window_start: data.assigned_delivery_window_start,
    delivery_window_end: data.assigned_delivery_window_end,
    delivery_window_timezone: "America/Chicago",
    schedule_timezone: "America/Chicago",
    timezone: "America/Chicago",
    final_schedule_source: data.final_schedule_source,
    scheduling_reason: "customer_selected_at_checkout"
  };
}
async function decideRouteReview({
  base44,
  stripe: stripe2,
  darId,
  kind,
  actor,
  reason,
  approvedDeliveryFee = null,
  env,
  fetchImpl = fetch,
  now = Date.now(),
  notify = null,
  handoff = runVerifiedRewardHandoff
}) {
  check12(env?.get("NUVIRA_STAGING_SAFE_MODE") !== "true", "route_review_staging_blocked");
  check12(actor && ["approve", "deny", "expire", "cancel"].includes(kind));
  const entities2 = base44.asServiceRole.entities;
  const rows = await entities2.DeliveryApprovalRequest.filter({ id: darId }, void 0, 2);
  check12(Array.isArray(rows) && rows.length === 1 && rows[0]?.checkout_provider_id);
  let provider = await retrieve(stripe2, rows[0].checkout_provider_id);
  let proof3 = await readRouteReview(entities2, provider);
  check12(proof3.dar.id === darId);
  if (proof3.dar.review_decision) check12(proof3.dar.review_decision.kind === kind, "route_review_competing_decision");
  const secret = env.get("LOYALTY_LEDGER_SECRET") || env.get("CUSTOMER_APP_SYNC_SECRET") || env.get("HUB_SYNC_SECRET");
  if (proof3.data.reward_reservation_points > 0) check12(secret, "route_review_ledger_unavailable");
  const settlePoints = async (payload) => {
    const result = await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
      ...payload,
      action: "settle_reward_checkout",
      internal_secret: secret
    });
    return result?.data || result;
  };
  if (kind === "approve") {
    check12(
      approvedDeliveryFee == null || cents7(approvedDeliveryFee) === cents7(proof3.data.delivery_fee),
      "route_review_fee_change_requires_customer_confirmation"
    );
    if (!proof3.dar.review_decision) {
      check12(proof3.dar.status === "pending_review" && proof3.dar.provider_confirmation?.provider_id === provider.id);
      const schedule2 = routeApprovalSchedule(proof3.data, proof3.meta);
      check12(schedule2, "route_review_schedule_unconfirmed");
      const response = await base44.asServiceRole.functions.invoke("calculateNuViraFulfillmentSchedule", {
        mode: "options",
        created_at: new Date(now).toISOString(),
        option_count: 2
      });
      const options = (response?.data || response)?.options;
      check12(
        Array.isArray(options) && options.some((option2) => (option2.assigned_production_day || option2.production_date) === schedule2.assigned_production_day && (option2.assigned_delivery_date || option2.delivery_date) === schedule2.assigned_delivery_date && option2.delivery_window_label === schedule2.delivery_window_label && (option2.assigned_delivery_window_start || option2.delivery_window_start) === schedule2.assigned_delivery_window_start && (option2.assigned_delivery_window_end || option2.delivery_window_end) === schedule2.assigned_delivery_window_end),
        "route_review_schedule_expired_requote_required"
      );
      const block = await firstOrderEligibilityBlock(base44, {
        code: proof3.data.promotion_code,
        first_order_only: proof3.data.route_review.first_order_only === true
      }, proof3.data.customer_email);
      check12(!block, "route_review_first_order_offer_recheck_failed");
      if (!proof3.noPayment) {
        check12(
          provider.status === "requires_capture" && provider.amount_capturable === provider.amount && provider.latest_charge?.payment_method_details?.card?.capture_before * 1e3 > now,
          "route_review_authorization_expired_or_unconfirmed"
        );
        await verifyPaidCheckoutHolds({
          entities: entities2,
          payment: provider,
          data: proof3.data,
          email: proof3.data.customer_email,
          guest: false,
          stripe: stripe2
        });
      } else check12(provider.status === "complete" && provider.payment_status === "no_payment_required");
    }
    proof3 = await claimRouteDecision(entities2, provider, { kind, actor, reason, now });
    if (proof3.noPayment) {
      const event = await stripe2.events.retrieve(proof3.dar.provider_confirmation.event_id);
      check12(event.id === proof3.dar.provider_confirmation.event_id && event.created === proof3.dar.provider_confirmation.created && event.data?.object?.id === provider.id, "route_review_confirmation_event_mismatch");
      const result = await finalizeNoPaymentRewardOrder({
        entities: entities2,
        stripe: stripe2,
        event,
        settleReservation: settlePoints,
        verifySchedule: routeApprovalSchedule
      });
      const handed = await handoff({ base44, result, env, fetchImpl });
      check12(handed?.complete === true, "route_review_fulfillment_handoff_pending");
    } else {
      if (provider.status === "requires_capture") {
        check12(provider.amount_capturable === provider.amount, "route_review_authorization_amount_changed");
        await stripe2.paymentIntents.capture(
          provider.id,
          { amount_to_capture: provider.amount },
          { idempotencyKey: `route_review:${proof3.dar.id}:capture:v2` }
        );
      }
      provider = await retrieve(stripe2, provider.id);
      check12(
        provider.status === "succeeded" && provider.amount_received === provider.amount,
        "route_review_capture_unconfirmed"
      );
    }
    proof3 = await finishRouteDecision(entities2, provider, "captured", now);
    return {
      success: true,
      dar_id: proof3.dar.id,
      order_id: proof3.order.id,
      order_number: proof3.order.order_number,
      payment_captured: !proof3.noPayment,
      no_payment_required: proof3.noPayment,
      fulfillment_handoff: proof3.noPayment ? "complete" : "standard_signed_webhook",
      amount_captured: proof3.noPayment ? 0 : provider.amount_received / 100
    };
  }
  check12(!["succeeded", "processing"].includes(provider.status), "route_review_payment_not_cancelable");
  proof3 = await claimRouteDecision(entities2, provider, { kind, actor, reason, now });
  if (proof3.noPayment) {
    if (provider.status === "open") await stripe2.checkout.sessions.expire(provider.id);
    provider = await retrieve(stripe2, provider.id);
    check12(["expired", "complete"].includes(provider.status), "route_review_cancellation_unconfirmed");
    if (proof3.meta.birthday_reservation_id) {
      const result = await settleNoPaymentBirthdayCheckout({ entities: entities2, stripe: stripe2, customerEmail: proof3.data.customer_email, sessionId: provider.id, now });
      check12(result.reservation_status === "released");
    }
    if (proof3.meta.credit_reservation_id) {
      const result = await settleNoPaymentCheckoutCredit({ entities: entities2, stripe: stripe2, email: proof3.data.customer_email, sessionId: provider.id });
      check12(result.reservation_status === "released");
    }
  } else {
    if (["requires_payment_method", "requires_confirmation", "requires_action", "requires_capture"].includes(provider.status)) {
      await stripe2.paymentIntents.cancel(provider.id, {}, { idempotencyKey: `route_review:${proof3.dar.id}:cancel:v2` });
    }
    provider = await retrieve(stripe2, provider.id);
    check12(provider.status === "canceled", "route_review_cancellation_unconfirmed");
    if (proof3.meta.birthday_reservation_id) {
      const result = await settleVerifiedBirthdayCheckout({
        entities: entities2,
        stripe: stripe2,
        customerEmail: proof3.data.customer_email,
        paymentIntentId: provider.id,
        now
      });
      check12(result.reservation_status === "released");
    }
    if (proof3.meta.credit_reservation_id) {
      const result = await settleCheckoutCredit({ entities: entities2, payment: provider, email: proof3.data.customer_email });
      check12(result.reservation_status === "released");
    }
  }
  if (proof3.data.reward_reservation_points > 0) {
    const result = await settlePoints({
      customer_email: proof3.data.customer_email,
      [proof3.noPayment ? "stripe_checkout_session_id" : "stripe_payment_intent_id"]: provider.id
    });
    check12(result.reservation_status === "released");
  }
  proof3 = await readRouteReview(entities2, provider);
  await cancelRouteOrder(entities2, proof3);
  proof3 = await finishRouteDecision(entities2, provider, kind === "expire" ? "expired" : "denied", now);
  check12(typeof notify === "function", "route_review_customer_notification_unavailable");
  await notify(proof3, kind === "expire" ? "expired" : "denied");
  if (proof3.dar.communications_pending) {
    await updateRouteReview(entities2, proof3.dar, { communications_pending: false });
    proof3 = await readRouteReview(entities2, provider);
    check12(proof3.dar.communications_pending === false, "route_review_notification_readback_unconfirmed");
  }
  return {
    success: true,
    dar_id: darId,
    status: proof3.dar.status,
    payment_captured: false,
    benefit_reservations_released: true,
    order_cancelled: true
  };
}

// joined:base44/functions/createPaymentIntent/noPaymentCheckout.js
var NO_PAYMENT_CHECKOUT_VERSION = "4.0_reward_no_payment";
var hashPattern = /^[a-f0-9]{64}$/;
var sessionPattern = /^cs_[A-Za-z0-9_]+$/;
var same7 = (a, b) => JSON.stringify(a) === JSON.stringify(b);
var email4 = (value) => String(value || "").trim().toLowerCase();
var assert5 = (condition, code) => {
  if (!condition) throw new Error(code);
};
var body = (result) => result?.data || result;
function verifySession(session, metadata) {
  assert5(sessionPattern.test(session?.id || "") && session.livemode === true && session.mode === "payment" && session.currency === "usd" && session.amount_total === 0 && session.payment_intent === null && ["open", "complete", "expired"].includes(session.status) && ["unpaid", "no_payment_required"].includes(session.payment_status) && (session.status !== "complete" || session.payment_status === "no_payment_required") && email4(session.customer_email) === email4(metadata.customer_email), "reward_session_not_verified");
  for (const key of Object.keys(metadata)) {
    assert5(session.metadata?.[key] === metadata[key], "reward_session_context_mismatch");
  }
}
function orderSnapshot(data, session) {
  const keys2 = [
    "order_number",
    "customer_email",
    "customer_name",
    "items",
    "subtotal",
    "delivery_fee",
    "total",
    "fulfillment_type",
    "delivery_address",
    "address_line1",
    "address_line2",
    "address_city",
    "address_state",
    "address_postal_code",
    "address_country",
    "contact_phone",
    "estimated_delivery_date",
    "assigned_delivery_date",
    "assigned_production_day",
    "production_date",
    "delivery_window_label",
    "assigned_delivery_window_start",
    "assigned_delivery_window_end",
    "delivery_window_timezone",
    "final_schedule_source",
    "scheduling_reason",
    "schedule_timezone",
    "cutoff_window_label",
    "referral_code",
    "promotion_code",
    "promotion_discount_percent",
    "promotion_discount_amount",
    "total_discounts",
    "discount_codes",
    "health_advisory_acknowledged",
    "health_advisory_acknowledged_at",
    "health_advisory_version",
    "delivery_zone_id"
  ];
  const order = Object.fromEntries(keys2.filter((key) => data[key] !== void 0).map((key) => [key, data[key]]));
  return {
    ...order,
    ...data.bag_return_request_id ? { bag_return_request_id: data.bag_return_request_id } : {},
    status: "pending_payment",
    payment_status: "pending",
    financial_status: "pending",
    payment_captured: false,
    stripe_checkout_session_id: session.id,
    is_preorder: false,
    source_type: "one_time",
    is_test_order: false,
    status_history: [{
      status: "pending_payment",
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      message: "Reward checkout prepared \u2014 awaiting your confirmation. No card payment is required."
    }]
  };
}
function verifyRecords(orders, contexts, data, session) {
  assert5(Array.isArray(orders) && orders.length === 1 && orders[0]?.id && Array.isArray(contexts) && contexts.length === 1 && contexts[0]?.id, "reward_checkout_records_not_unique");
  const order = orders[0];
  const context2 = contexts[0];
  const stored = context2.checkout_data;
  assert5(order.customer_email === data.customer_email && context2.customer_email === data.customer_email && order.order_number === data.order_number && context2.order_number === data.order_number && order.total === 0 && !order.stripe_payment_intent_id && order.payment_captured === false && order.stripe_checkout_session_id === session.id && context2.stripe_session_id === session.id && stored?.checkout_context_hash === data.checkout_context_hash && stored?.reward_reservation_id === data.reward_reservation_id && stored?.reward_reservation_points === data.reward_reservation_points && stored?.customer_email === data.customer_email && stored?.order_number === data.order_number && stored?.total === 0 && stored?.credits_discount === data.credits_discount && (order.bag_return_request_id || null) === (data.bag_return_request_id || null) && same7(stored?.items, data.items) && same7(order.items, data.items) && same7(stored?.active_reward, data.active_reward), "reward_checkout_records_mismatch");
  for (const key of [
    "assigned_delivery_date",
    "assigned_production_day",
    "assigned_delivery_window_start",
    "assigned_delivery_window_end",
    "delivery_window_label",
    "health_advisory_version"
  ]) {
    assert5(order[key] === data[key] && stored[key] === data[key], "reward_checkout_schedule_mismatch");
  }
  for (const key of Object.keys(data)) {
    if (key !== "health_advisory_acknowledged_at") assert5(same7(stored[key], data[key]), "reward_checkout_snapshot_changed");
  }
  for (const key of [
    "address_line1",
    "address_line2",
    "address_city",
    "address_state",
    "address_postal_code",
    "contact_phone",
    "subtotal",
    "delivery_fee",
    "total_discounts",
    "health_advisory_acknowledged"
  ]) {
    assert5(same7(order[key], data[key]), "reward_order_snapshot_changed");
  }
  assert5(order.is_test_order !== true && order.is_abandoned_checkout !== true && order.do_not_recover !== true && !["cancelled", "canceled", "failed", "refunded"].includes(order.status) && !(Number(order.amount_refunded || 0) > 0), "reward_checkout_order_terminal");
  if (session.status === "open") assert5(order.status === "pending_payment" && order.payment_status === "pending" && order.financial_status === "pending" && !order.reward_settlement, "reward_checkout_not_pending");
}
async function verifyRequestedBagReturn(entities2, data) {
  if (!data.bag_return_request_id) return;
  const bags = await entities2.BagReturn.filter({ id: data.bag_return_request_id }, void 0, 2);
  assert5(Array.isArray(bags) && bags.length === 1 && bags[0]?.id === data.bag_return_request_id && email4(bags[0].customer_email) === email4(data.customer_email), "reward_bag_request_unconfirmed");
  const bag = bags[0];
  if (bag.order_id === "pending" && bag.verification_status === "requested") return;
  const orders = await entities2.Order.filter({ id: bag.order_id }, void 0, 2);
  assert5(
    Array.isArray(orders) && orders.length === 1 && orders[0]?.order_number === data.order_number && email4(orders[0].customer_email) === email4(data.customer_email) && orders[0].bag_return_request_id === bag.id && orders[0].total === 0 && orders[0].payment_captured === false && sessionPattern.test(orders[0].stripe_checkout_session_id || ""),
    "reward_bag_already_assigned"
  );
}
async function cancelNoPaymentCheckout({ base44, stripe: stripe2, sessionId, customerEmail, secret }) {
  assert5(secret && email4(customerEmail) && sessionPattern.test(sessionId || ""), "reward_cancel_identity_required");
  let session = await stripe2.checkout.sessions.retrieve(sessionId);
  const metadata = session?.metadata || {};
  assert5(metadata.checkout_version === NO_PAYMENT_CHECKOUT_VERSION && metadata.checkout_mode === "account" && email4(metadata.customer_email) === email4(customerEmail) && hashPattern.test(metadata.checkout_context_hash || "") && metadata.reward_reservation_id && metadata.order_number && metadata.is_test_order !== "true" && metadata.internal_sandbox_checkout !== "true", "reward_cancel_identity_mismatch");
  verifySession(session, metadata);
  const routeRows = metadata.route_review_request ? await base44.asServiceRole.entities.DeliveryApprovalRequest.filter({ request_number: metadata.route_review_request }, void 0, 2) : [];
  assert5(Array.isArray(routeRows) && routeRows.length <= 1, "route_review_not_unique");
  if (routeRows.length) {
    const proof3 = await readRouteReview(base44.asServiceRole.entities, session);
    const result = await decideRouteReview({
      base44,
      stripe: stripe2,
      darId: proof3.dar.id,
      kind: "cancel",
      actor: customerEmail,
      reason: "Customer canceled this route-review checkout.",
      env: { get: (name) => name === "LOYALTY_LEDGER_SECRET" ? secret : void 0 },
      notify: async () => {
      }
    });
    const fresh = await stripe2.checkout.sessions.retrieve(session.id);
    return {
      ok: result.success,
      checkout_session_expired: fresh.status === "expired",
      route_review_cancelled: true,
      reward_reservation_released: result.benefit_reservations_released
    };
  }
  assert5(session.status !== "complete", "reward_checkout_already_completed");
  if (session.status === "open") await stripe2.checkout.sessions.expire(session.id);
  session = await stripe2.checkout.sessions.retrieve(session.id);
  verifySession(session, metadata);
  assert5(session.status === "expired", "reward_expiration_not_confirmed");
  const entities2 = base44.asServiceRole.entities;
  const orders = await entities2.Order.filter({ stripe_checkout_session_id: session.id }, "-created_date", 2);
  assert5(Array.isArray(orders) && orders.length <= 1, "reward_checkout_records_not_unique");
  const order = orders[0];
  const cancelled = (row) => row?.status === "cancelled" && row.is_abandoned_checkout === true && row.do_not_recover === true;
  if (order) assert5(order.id && order.customer_email === email4(customerEmail) && order.order_number === metadata.order_number && order.total === 0 && order.payment_captured === false && !order.stripe_payment_intent_id && !order.reward_settlement && order.payment_status === "pending" && order.financial_status === "pending" && (order.status === "pending_payment" || cancelled(order)), "reward_cancel_order_not_pending");
  if (metadata.credit_reservation_id) {
    const released2 = await settleNoPaymentCheckoutCredit({ entities: entities2, stripe: stripe2, email: email4(customerEmail), sessionId: session.id });
    assert5(released2.reservation_status === "released", "credit_release_unconfirmed");
  }
  if (metadata.birthday_reservation_id) {
    const birthday = await settleNoPaymentBirthdayCheckout({ entities: entities2, stripe: stripe2, customerEmail, sessionId: session.id });
    assert5(birthday.reservation_status === "released", "birthday_release_unconfirmed");
  }
  const released = metadata.reward_reservation_id.startsWith("credit:") ? { success: true, reservation_status: "released" } : body(await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
    action: "settle_reward_checkout",
    customer_email: email4(customerEmail),
    stripe_checkout_session_id: session.id,
    internal_secret: secret
  }));
  assert5(released?.success === true && released.reservation_status === "released", "reward_release_unconfirmed");
  if (order && !cancelled(order)) {
    assert5(typeof entities2.Order.updateMany === "function", "conditional_order_updates_unavailable");
    const timestamp2 = (/* @__PURE__ */ new Date()).toISOString();
    const changed = await entities2.Order.updateMany({
      id: order.id,
      customer_email: order.customer_email,
      stripe_checkout_session_id: session.id,
      status: "pending_payment",
      payment_status: "pending",
      financial_status: "pending",
      payment_captured: false,
      ...order.updated_date ? { updated_date: order.updated_date } : {}
    }, { $set: {
      status: "cancelled",
      is_abandoned_checkout: true,
      do_not_recover: true,
      canceled_at: timestamp2,
      status_history: [...order.status_history || [], {
        status: "cancelled",
        timestamp: timestamp2,
        request_id: `reward_expiration:${session.id}`,
        message: "Reward checkout cancelled without payment. Reserved points released."
      }]
    } });
    assert5(changed?.success === true && changed.has_more === false && [0, 1].includes(changed.updated), "reward_cancel_write_unconfirmed");
    const readback = await entities2.Order.filter({ id: order.id }, void 0, 2);
    assert5(readback?.length === 1 && cancelled(readback[0]) && readback[0].payment_captured === false && !readback[0].reward_settlement, "reward_cancel_readback_unconfirmed");
  }
  return { ok: true, checkout_session_expired: true, reward_reservation_released: true };
}
async function readNoPaymentCheckoutRecovery({ base44, stripe: stripe2, customerEmail, attemptKey }) {
  const owner = email4(customerEmail);
  assert5(owner && /^[A-Za-z0-9_-]{20,200}$/.test(attemptKey || ""), "reward_recovery_identity_required");
  const digest = [...new Uint8Array(await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${owner}:${attemptKey}`)
  ))].map((value) => value.toString(16).padStart(2, "0")).join("");
  const reservationIds = [`reward:${digest}`, `points:${digest}`];
  const entities2 = base44.asServiceRole.entities;
  const rows = await entities2.UserPoints.filter({ customer_email: owner }, void 0, 2);
  assert5(Array.isArray(rows) && rows.length <= 1 && rows.every((row) => email4(row.customer_email) === owner && (row.reward_reservations === void 0 || Array.isArray(row.reward_reservations))), "reward_recovery_balance_unconfirmed");
  const holds = (rows[0]?.reward_reservations || []).filter((hold2) => reservationIds.includes(hold2?.reservation_id));
  let creditHold = null;
  if (!holds.length) {
    assert5(typeof entities2.NuViraCredit?.filter === "function", "credit_recovery_balance_unconfirmed");
    const credits = await entities2.NuViraCredit.filter({ customer_email: owner }, void 0, 2);
    assert5(Array.isArray(credits) && credits.length <= 1 && credits.every((row) => Array.isArray(row.checkout_reservations)), "credit_recovery_balance_unconfirmed");
    const matches = (credits[0]?.checkout_reservations || []).filter((row) => row.reservation_id === `credit:${digest}`);
    assert5(matches.length === 1 && credits[0]?.customer_email === owner, "reward_recovery_attempt_unconfirmed");
    creditHold = matches[0];
    holds.push(creditHold);
  }
  assert5(holds.length === 1, "reward_recovery_attempt_unconfirmed");
  const hold = holds[0];
  const reservationId = hold.reservation_id;
  assert5(
    sessionPattern.test(hold.checkout_session_id || "") && !hold.payment_intent_id && hashPattern.test(hold.context_hash || "") && ["held", "consumed", "released"].includes(hold.status),
    "reward_recovery_hold_unconfirmed"
  );
  const session = await stripe2.checkout.sessions.retrieve(hold.checkout_session_id);
  const metadata = session?.metadata || {};
  assert5(
    session?.id === hold.checkout_session_id && metadata.checkout_version === NO_PAYMENT_CHECKOUT_VERSION && metadata.checkout_mode === "account" && email4(metadata.customer_email) === owner && metadata.reward_reservation_id === reservationId && metadata.checkout_context_hash === hold.context_hash && metadata.order_number === `NV-${digest.slice(0, 24).toUpperCase()}` && metadata.is_test_order !== "true" && metadata.internal_sandbox_checkout !== "true",
    "reward_recovery_provider_mismatch"
  );
  verifySession(session, metadata);
  if (reservationId.startsWith("points:")) assert5(
    verifiedNoPaymentPointsMetadata(metadata) === hold.points,
    "reward_recovery_provider_mismatch"
  );
  if (creditHold) assert5(verifiedNoPaymentCreditMetadata(metadata) === creditHold.amount_cents && metadata.credit_reservation_id === reservationId, "reward_recovery_provider_mismatch");
  const routeRows = metadata.route_review_request ? await entities2.DeliveryApprovalRequest.filter({ request_number: metadata.route_review_request }, void 0, 2) : [];
  assert5(Array.isArray(routeRows) && routeRows.length <= 1, "route_review_not_unique");
  const route = routeRows.length ? await readRouteReview(entities2, session) : null;
  if (metadata.route_review_request && !route) assert5(session.status !== "complete", "route_review_context_missing");
  return {
    ok: true,
    state: session.status,
    writes_performed: false,
    ...route ? { routeReview: { requestNumber: route.dar.request_number, darId: route.dar.id, status: route.dar.status, total: 0 } } : {},
    payment_confirmation_attempted: false,
    reward_reservation_released: false,
    reward_checkout_recovery: {
      kind: "reward_no_payment",
      checkout_session_id: session.id,
      order_number: metadata.order_number
    }
  };
}
async function prepareNoPaymentCheckout({ base44, stripe: stripe2, data, metadata, quote, pricing, secret, authenticatedUser }) {
  validateCheckoutPairings(data?.items, data?.items, (code) => {
    throw new Error(code);
  });
  const creditCovered = Boolean(data?.credit_reservation_id);
  const hasPoints = Number(pricing?.reservation_points) > 0;
  const directOnly = /^points:[a-f0-9]{64}$/.test(data?.reward_reservation_id || "");
  const sessionMetadata = {
    ...metadata,
    checkout_version: NO_PAYMENT_CHECKOUT_VERSION,
    ...data.birthday_reservation_id ? { no_payment_birthday: noPaymentBirthdayMetadata(data) } : {},
    ...directOnly ? { no_payment_points: String(pricing?.points_used) } : {}
  };
  assert5(!sessionMetadata.sandbox_test_id && sessionMetadata.meta_capi_test_enabled !== "true", "reward_zero_checkout_invalid");
  delete sessionMetadata.sandbox_test_id;
  if (sessionMetadata.referral_code === "") delete sessionMetadata.referral_code;
  delete sessionMetadata.meta_capi_test_enabled;
  if (creditCovered) verifiedNoPaymentCreditSnapshot(data, sessionMetadata);
  else if (directOnly) {
    assert5(!quote && pricing?.reservation_points === pricing?.points_used, "reward_zero_checkout_invalid");
    verifiedNoPaymentPointsSnapshot(data, sessionMetadata);
  } else if (data?.points_used > 0) verifiedNoPaymentTierPointsSnapshot(data, sessionMetadata);
  assert5(secret && data?.total === 0 && data.delivery_fee === 0 && pricing?.merchandise_total === 0 && (creditCovered ? data.credits_discount === pricing.credits_discount && data.credits_discount > 0 : data.credits_discount === 0 && pricing.credits_discount === 0) && data.guest_checkout === false && data.internal_sandbox_checkout === false && (directOnly || creditCovered && !hasPoints && !quote || quote?.revision === "2026-09-08.reward-checkout-v1" && quote.active_reward?.id) && Number.isSafeInteger(pricing.reservation_points) && pricing.reservation_points >= (creditCovered ? 0 : 1) && pricing.reservation_points === (quote ? quote.points_required : 0) + pricing.points_used && data.reward_reservation_points === pricing.reservation_points && data.reward_reservation_id === metadata.reward_reservation_id && hashPattern.test(data.checkout_context_hash || "") && data.checkout_context_hash === metadata.checkout_context_hash && metadata.checkout_mode === "account" && metadata.customer_email === data.customer_email && (data.bag_return_request_id == null || typeof data.bag_return_request_id === "string" && /^[A-Za-z0-9._:-]{1,120}$/.test(data.bag_return_request_id)) && (metadata.bag_return_request_id || null) === (data.bag_return_request_id || null) && metadata.order_number === data.order_number && Array.isArray(data.items) && data.items.length > 0 && data.items.length <= 50 && data.items.every((item) => typeof item.title === "string" && item.title.trim() && Number.isSafeInteger(item.quantity) && item.quantity > 0 && item.quantity <= 100), "reward_zero_checkout_invalid");
  assert5(Object.keys(sessionMetadata).length <= 50, "reward_metadata_limit");
  await verifyRequestedBagReturn(base44.asServiceRole.entities, data);
  let session;
  let ownsPreparation = false;
  let verifiedSessionId = null;
  const preparationAttemptId = crypto.randomUUID();
  try {
    session = await stripe2.checkout.sessions.create({
      mode: "payment",
      ui_mode: "embedded",
      redirect_on_completion: "never",
      payment_method_types: ["card"],
      customer_email: data.customer_email,
      client_reference_id: data.order_number,
      metadata: sessionMetadata,
      line_items: data.items.map((item) => ({ quantity: item.quantity, price_data: {
        currency: "usd",
        unit_amount: 0,
        product_data: {
          name: item.title,
          description: "Covered by your earned NuVira rewards and points."
        }
      } }))
    }, { idempotencyKey: `nv-reward-zero-${data.reward_reservation_id}` });
    assert5(sessionPattern.test(session?.id || ""), "reward_session_missing");
    session = await stripe2.checkout.sessions.retrieve(session.id);
    verifySession(session, sessionMetadata);
    verifiedSessionId = session.id;
    assert5(session.status !== "expired" && Number.isSafeInteger(session.expires_at), "reward_checkout_expired");
    const entities2 = base44.asServiceRole.entities;
    const reserved = !hasPoints ? { success: true, ...await reserveNoPaymentCheckoutCredit({
      entities: entities2,
      stripe: stripe2,
      email: data.customer_email,
      sessionId: session.id,
      preparationAttemptId
    }) } : body(await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
      action: "reserve_reward_checkout",
      customer_email: data.customer_email,
      stripe_checkout_session_id: session.id,
      reward_id: quote?.active_reward?.id || null,
      points: pricing.reservation_points,
      direct_points: pricing.points_used,
      internal_secret: secret,
      preparation_attempt_id: preparationAttemptId
    }));
    assert5(reserved?.success === true && ["held", "consumed"].includes(reserved.reservation_status), "reward_reservation_unconfirmed");
    ownsPreparation = reserved.preparation_attempt_id === preparationAttemptId;
    let orders = await entities2.Order.filter({ stripe_checkout_session_id: session.id }, "-created_date", 2);
    let contexts = await entities2.CheckoutSession.filter({ stripe_session_id: session.id }, "-created_date", 2);
    assert5(
      Array.isArray(orders) && orders.length <= 1 && Array.isArray(contexts) && contexts.length <= 1,
      "reward_checkout_records_not_unique"
    );
    const replay = orders.length === 1 && contexts.length === 1;
    if (session.status === "complete") assert5(replay, "reward_completed_context_missing");
    if (!replay && !ownsPreparation) return {
      ok: false,
      error_code: "REWARD_CHECKOUT_PREPARING",
      error: "This reward checkout is still being prepared. Please check your orders before starting another checkout.",
      payment_confirmation_attempted: false,
      checkout_session_expired: false,
      reward_reservation_released: false,
      reward_checkout_recovery: {
        kind: "reward_no_payment",
        checkout_session_id: verifiedSessionId,
        order_number: data.order_number
      }
    };
    if (!orders.length) await entities2.Order.create(orderSnapshot(data, session));
    if (!contexts.length) await entities2.CheckoutSession.create({
      stripe_session_id: session.id,
      order_number: data.order_number,
      customer_email: data.customer_email,
      checkout_data: data,
      expires_at: new Date(session.expires_at * 1e3).toISOString()
    });
    orders = await entities2.Order.filter({ stripe_checkout_session_id: session.id }, "-created_date", 2);
    contexts = await entities2.CheckoutSession.filter({ stripe_session_id: session.id }, "-created_date", 2);
    session = await stripe2.checkout.sessions.retrieve(session.id);
    verifySession(session, sessionMetadata);
    assert5(session.status !== "expired", "reward_checkout_expired");
    verifyRecords(orders, contexts, data, session);
    if (creditCovered && hasPoints) {
      const credit = await reserveNoPaymentCheckoutCredit({
        entities: entities2,
        stripe: stripe2,
        email: data.customer_email,
        sessionId: session.id,
        preparationAttemptId
      });
      assert5(["held", "consumed"].includes(credit.reservation_status), "credit_reservation_unconfirmed");
    }
    if (data.birthday_reservation_id) {
      const birthday = await reserveNoPaymentBirthdayCheckout({ entities: entities2, stripe: stripe2, authenticatedUser, sessionId: session.id });
      assert5(["held", "consumed"].includes(birthday.reservation_status), "birthday_reservation_unconfirmed");
    }
    if (session.status === "complete") return {
      checkoutCompleted: true,
      checkoutSessionId: session.id,
      checkoutKind: "reward_no_payment",
      effectiveTotal: 0,
      orderNumber: data.order_number,
      idempotent_replay: true
    };
    assert5(
      typeof session.client_secret === "string" && session.client_secret.startsWith(`${session.id}_secret_`),
      "reward_session_secret_missing"
    );
    return {
      clientSecret: session.client_secret,
      checkoutSessionId: session.id,
      checkoutKind: "reward_no_payment",
      effectiveTotal: 0,
      orderNumber: data.order_number,
      idempotent_replay: replay
    };
  } catch {
    let canceled2 = false;
    if (ownsPreparation && session?.id && session.status !== "complete") {
      try {
        const result = await cancelNoPaymentCheckout({
          base44,
          stripe: stripe2,
          sessionId: session.id,
          customerEmail: data.customer_email,
          secret
        });
        canceled2 = result.ok === true;
      } catch {
      }
    }
    return {
      ok: false,
      error_code: "REWARD_CHECKOUT_NOT_READY",
      error: "We could not confirm this reward checkout. Please check your orders before trying again or contact NuVira.",
      payment_confirmation_attempted: false,
      checkout_session_expired: canceled2,
      reward_reservation_released: canceled2,
      // This opaque owned Session ID is not a payment secret. Cancellation must
      // independently reverify ownership and completion; this hint alone can
      // never release points or authorize another attempt.
      ...verifiedSessionId ? { reward_checkout_recovery: {
        kind: "reward_no_payment",
        checkout_session_id: verifiedSessionId,
        order_number: data.order_number
      } } : {}
    };
  }
}

// joined:base44/shared/nativePaymentSandbox.js
var NATIVE_SANDBOX_REVISION = "2026-10-05.native-payment-test-v1";
var NATIVE_SANDBOX_RECIPIENT = "delivered+g136-guest-checkout@resend.dev";
var modes = /* @__PURE__ */ new Set([
  "prepare_native_paid_checkout_test",
  "read_native_paid_checkout_test",
  "resume_native_paid_checkout_test",
  "cancel_native_paid_checkout_test"
]);
var resumable2 = /* @__PURE__ */ new Set(["requires_payment_method", "requires_confirmation", "requires_action"]);
var states = /* @__PURE__ */ new Set([...resumable2, "processing", "succeeded", "canceled"]);
var admissions = /* @__PURE__ */ new WeakMap();
var NativeSandboxError = class extends Error {
  constructor(code = "native_sandbox_unconfirmed", status = 409) {
    super(code);
    this.name = "NativeSandboxError";
    this.code = code;
    this.status = status;
  }
};
var require2 = (value, code, status) => {
  if (!value) throw new NativeSandboxError(code, status);
};
var id5 = (value) => typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$(?![\s\S])/.test(value);
var text2 = (value, max = 200) => typeof value === "string" && value.trim().length > 0 && value.length <= max && !/[\u0000-\u001f\u007f]/u.test(value);
var email5 = (value) => text2(value, 254) && /^[^\s@]+@[^\s@]+\.[^\s@]+$(?![\s\S])/.test(value) && value === value.trim().toLowerCase();
var cents8 = (value) => {
  require2(typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 1e6 && Math.abs(value * 100 - Math.round(value * 100)) < 1e-5);
  return Math.round(value * 100);
};
var hash2 = async (value) => [...new Uint8Array(await crypto.subtle.digest(
  "SHA-256",
  new TextEncoder().encode(value)
))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
function record(value, allowed, required = allowed) {
  require2(value && typeof value === "object" && !Array.isArray(value), "native_sandbox_input_invalid", 400);
  require2([Object.prototype, null].includes(Object.getPrototypeOf(value)), "native_sandbox_input_invalid", 400);
  const fields = Object.getOwnPropertyDescriptors(value);
  require2(
    Reflect.ownKeys(fields).every((key) => typeof key === "string" && allowed.includes(key) && Object.hasOwn(fields[key], "value")) && required.every((key) => Object.hasOwn(fields, key)),
    "native_sandbox_input_invalid",
    400
  );
  return Object.fromEntries(Object.keys(fields).map((key) => [key, fields[key].value]));
}
function lines(items) {
  require2(Array.isArray(items) && items.length > 0 && items.length <= 50, "native_sandbox_input_invalid", 400);
  const seen = /* @__PURE__ */ new Set();
  return Array.from(items, (raw) => {
    const line = record(
      raw,
      ["product_id", "title", "quantity", "price", "category", "size"],
      ["product_id", "title", "quantity", "price", "category"]
    );
    require2(id5(line.product_id) && !line.product_id.startsWith("__") && !seen.has(line.product_id) && !/^program[_-]/i.test(line.product_id) && !/\b(?:radiance|hydration|reset) program\b/i.test(line.title || "") && text2(line.title) && Number.isSafeInteger(line.quantity) && line.quantity > 0 && line.quantity <= 100 && ["juice", "shot", "seasonal", "apparel", "merch"].includes(line.category) && (line.size === void 0 || line.size === null || text2(line.size, 80)), "native_sandbox_input_invalid", 400);
    cents8(line.price);
    seen.add(line.product_id);
    return Object.freeze(line);
  });
}
function day3(value) {
  return typeof value === "string" && /^20\d{2}-\d{2}-\d{2}$(?![\s\S])/.test(value) && Number.isFinite(Date.parse(value + "T00:00:00Z")) && (/* @__PURE__ */ new Date(value + "T00:00:00Z")).toISOString().slice(0, 10) === value;
}
function schedule(raw) {
  const option2 = record(raw, [
    "option_id",
    "production_date",
    "delivery_date",
    "delivery_window_label",
    "delivery_window_start",
    "delivery_window_end"
  ]);
  require2(
    id5(option2.option_id) && day3(option2.production_date) && day3(option2.delivery_date) && option2.option_id === `backend_cadence:${option2.production_date}:${option2.delivery_date}` && Date.parse(option2.delivery_date) - Date.parse(option2.production_date) === 864e5,
    "native_sandbox_input_invalid",
    400
  );
  const dow = (/* @__PURE__ */ new Date(option2.delivery_date + "T12:00:00Z")).getUTCDay();
  const localWindow = (value) => {
    require2(typeof value === "string" && /^20\d{2}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.000Z$(?![\s\S])/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value, "native_sandbox_input_invalid", 400);
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date(value)).map((part) => [part.type, part.value]));
    require2(
      `${parts.year}-${parts.month}-${parts.day}` === option2.delivery_date && parts.second === "00",
      "native_sandbox_input_invalid",
      400
    );
    return `${parts.hour}:${parts.minute}`;
  };
  const start = localWindow(option2.delivery_window_start), end = localWindow(option2.delivery_window_end);
  require2(
    Date.parse(option2.delivery_window_end) - Date.parse(option2.delivery_window_start) === 108e5,
    "native_sandbox_input_invalid",
    400
  );
  require2(
    dow === 3 && option2.delivery_window_label === "Wednesday 5 PM - 8 PM" && start === "17:00" && end === "20:00" || dow === 6 && option2.delivery_window_label === "Saturday 12 PM - 3 PM" && start === "12:00" && end === "15:00",
    "native_sandbox_input_invalid",
    400
  );
  return Object.freeze(option2);
}
async function identity(ownerID, attemptKey) {
  require2(id5(ownerID) && /^[a-f0-9]{32}$(?![\s\S])/.test(attemptKey));
  const testID = "nv3-" + (await hash2(`${ownerID}:${attemptKey}`)).slice(0, 48);
  const checkoutKey = "g136-sandbox-checkout-" + testID;
  return {
    revision: NATIVE_SANDBOX_REVISION,
    ownerID,
    attemptKey,
    testID,
    checkoutKey,
    orderNumber: "NV-SBX-" + (await hash2(`${NATIVE_SANDBOX_RECIPIENT}:${checkoutKey}`)).slice(0, 24).toUpperCase(),
    metadata: Object.freeze({ native_sandbox_revision: NATIVE_SANDBOX_REVISION, native_sandbox_owner_id: ownerID })
  };
}
async function createNativeSandboxContext({ body: body2, user, enabled, secretKey, publishableKey, approval }) {
  const mode = body2 && typeof body2 === "object" ? Object.getOwnPropertyDescriptor(body2, "mode")?.value : void 0;
  if (!modes.has(mode)) {
    require2(typeof mode !== "string" || !mode.includes("native_"), "native_sandbox_mode_invalid", 400);
    return null;
  }
  require2(enabled === "true", "native_sandbox_disabled", 403);
  require2(user && id5(user.id) && text2(user.email, 254) && email5(user.email.trim().toLowerCase()) && ["admin", "owner"].includes(user.role) && [void 0, null, false].includes(user.is_service) && [void 0, null, false].includes(user.disabled), "native_sandbox_actor_denied", 403);
  require2(
    typeof secretKey === "string" && /^(?:sk|rk)_test_[A-Za-z0-9]+$(?![\s\S])/.test(secretKey) && typeof publishableKey === "string" && /^pk_test_[A-Za-z0-9]+$(?![\s\S])/.test(publishableKey),
    "native_sandbox_configuration_unconfirmed",
    503
  );
  const keys2 = ["mode", "confirmation", "attempt_key", ...mode === "prepare_native_paid_checkout_test" ? ["items", "selected_schedule_option"] : []];
  const input = record(body2, keys2);
  require2(
    input.confirmation === "RUN_NATIVE_PAYMENT_SANDBOX" && /^[a-f0-9]{32}$(?![\s\S])/.test(input.attempt_key),
    "native_sandbox_input_invalid",
    400
  );
  let approved;
  try {
    approved = record(JSON.parse(approval), ["owner_id", "attempt_key", "starts_at", "expires_at", "max_amount_cents"]);
  } catch {
    throw new NativeSandboxError("native_sandbox_approval_unconfirmed", 503);
  }
  const start = Date.parse(approved.starts_at), end = Date.parse(approved.expires_at);
  require2(id5(approved.owner_id) && /^[a-f0-9]{32}$(?![\s\S])/.test(approved.attempt_key) && typeof approved.starts_at === "string" && typeof approved.expires_at === "string" && Number.isFinite(start) && Number.isFinite(end) && new Date(start).toISOString() === approved.starts_at && new Date(end).toISOString() === approved.expires_at && end > start && end - start <= 30 * 60 * 1e3 && Number.isSafeInteger(approved.max_amount_cents) && approved.max_amount_cents >= 50 && approved.max_amount_cents <= 1e8, "native_sandbox_approval_unconfirmed", 503);
  require2(
    approved.owner_id === user.id && approved.attempt_key === input.attempt_key,
    "native_sandbox_attempt_not_approved",
    403
  );
  const firstWallTime = Date.now(), firstMonotonicTime = performance.now();
  require2(Number.isFinite(firstWallTime) && Number.isFinite(firstMonotonicTime) && firstWallTime >= start && firstWallTime < end, "native_sandbox_window_closed", 403);
  const ctx = await identity(user.id, input.attempt_key);
  const context2 = Object.freeze({
    ...ctx,
    mode,
    ownerEmail: user.email.trim().toLowerCase(),
    publishableKey,
    ...mode === "prepare_native_paid_checkout_test" ? {
      items: Object.freeze(lines(input.items)),
      selectedScheduleOption: schedule(input.selected_schedule_option)
    } : {}
  });
  admissions.set(context2, {
    start,
    end,
    maximum: approved.max_amount_cents,
    closed: false,
    lastWallTime: firstWallTime,
    firstMonotonicTime,
    monotonicDeadline: firstMonotonicTime + (end - firstWallTime),
    requested: false,
    nonce: null,
    paymentIntentID: null,
    writes: /* @__PURE__ */ new Set()
  });
  assertNativeSandboxWindow(context2);
  return context2;
}
function authority(context2, amountMinor) {
  const admission = admissions.get(context2);
  require2(admission, "native_sandbox_approval_unconfirmed", 503);
  const now = Date.now(), monotonicNow = performance.now();
  if (!Number.isFinite(now) || now < admission.start || now >= admission.end || now < admission.lastWallTime || !Number.isFinite(monotonicNow) || monotonicNow < admission.firstMonotonicTime || monotonicNow >= admission.monotonicDeadline) admission.closed = true;
  admission.lastWallTime = Math.max(admission.lastWallTime, now);
  require2(!admission.closed, "native_sandbox_window_closed", 403);
  if (amountMinor !== void 0) require2(Number.isSafeInteger(amountMinor) && amountMinor >= 50 && amountMinor <= admission.maximum, "native_sandbox_amount_not_approved", 403);
  return admission;
}
function assertNativeSandboxWindow(context2, amountMinor) {
  authority(context2, amountMinor);
}
function nativeSandboxAdmissionMetadata(context2, amountMinor) {
  require2(Number.isSafeInteger(amountMinor), "native_sandbox_amount_not_approved", 403);
  const admission = authority(context2, amountMinor);
  require2(
    context2.mode === "prepare_native_paid_checkout_test" && !admission.requested,
    "native_sandbox_creation_not_admitted",
    409
  );
  admission.requested = true;
  admission.nonce = [...crypto.getRandomValues(new Uint8Array(32))].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return { native_sandbox_invocation_nonce: admission.nonce };
}
function requireNativeSandboxAdmission(context2, pi, amountMinor) {
  require2(Number.isSafeInteger(amountMinor), "native_sandbox_amount_not_approved", 403);
  const admission = authority(context2, amountMinor);
  require2(admission.requested && admission.nonce && !admission.paymentIntentID && pi?.metadata?.native_sandbox_invocation_nonce === admission.nonce && /^pi_[A-Za-z0-9_]+$(?![\s\S])/.test(pi.id || ""), "native_sandbox_creation_not_admitted", 409);
  admission.paymentIntentID = pi.id;
}
function assertNativeSandboxRecordCreate(context2, entityName, pi) {
  require2(Number.isSafeInteger(pi?.amount), "native_sandbox_amount_not_approved", 403);
  const admission = authority(context2, pi?.amount);
  require2(["Order", "CheckoutSession"].includes(entityName) && admission.paymentIntentID === pi?.id && admission.nonce && pi?.metadata?.native_sandbox_invocation_nonce === admission.nonce && !admission.writes.has(entityName) && (entityName === "Order" || admission.writes.has("Order")), "native_sandbox_creation_not_admitted", 409);
  admission.writes.add(entityName);
}
function requireNativeSandboxIntent(ctx, pi, { contextHash, amountMinor }) {
  require2(ctx?.revision === NATIVE_SANDBOX_REVISION && id5(ctx.ownerID) && /^[a-f0-9]{64}$(?![\s\S])/.test(contextHash) && Number.isSafeInteger(amountMinor) && amountMinor >= 50 && amountMinor <= 1e8);
  const meta = pi?.metadata;
  require2(pi && /^pi_[A-Za-z0-9_]+$(?![\s\S])/.test(pi.id) && pi.livemode === false && pi.currency === "usd" && pi.capture_method === "automatic" && Array.isArray(pi.payment_method_types) && pi.payment_method_types.length === 1 && pi.payment_method_types[0] === "card" && pi.amount === amountMinor && states.has(pi.status) && Number.isSafeInteger(pi.amount_received) && (pi.status === "succeeded" ? pi.amount_received === amountMinor : pi.amount_received === 0));
  require2(meta && meta.native_sandbox_revision === NATIVE_SANDBOX_REVISION && meta.native_sandbox_owner_id === ctx.ownerID && meta.internal_sandbox_checkout === "true" && meta.is_test_order === "true" && meta.sandbox_test_id === ctx.testID && meta.order_number === ctx.orderNumber && meta.checkout_context_hash === contextHash && meta.customer_email === NATIVE_SANDBOX_RECIPIENT && meta.checkout_version === "3.0_embedded" && meta.checkout_mode === "guest" && meta.marketing_measurement_consent === "denied" && meta.meta_capi_test_enabled === "false" && !meta.route_review_request && !meta.reward_reservation_id && !meta.credit_reservation_id && !meta.birthday_reservation_id);
  require2(typeof pi.client_secret === "string" && pi.client_secret.startsWith(`${pi.id}_secret_`) && /^pi_[A-Za-z0-9_]+_secret_[A-Za-z0-9]+$(?![\s\S])/.test(pi.client_secret));
  return pi;
}
var one4 = (rows) => {
  require2(Array.isArray(rows) && rows.length === 1 && id5(rows[0]?.id));
  return rows[0];
};
var pending3 = (order) => order.status === "pending_payment" && order.payment_status === "pending" && order.financial_status === "pending" && order.payment_captured === false;
var paid = (order) => order.status === "order_received" && order.payment_status === "paid" && order.financial_status === "paid" && order.payment_captured === true;
var canceled = (order) => order.status === "cancelled" && order.payment_status === "cancelled" && order.financial_status === "cancelled" && order.payment_captured === false;
var sessionState = (row) => row.checkout_data?.native_sandbox_state;
var initialSession = (row) => sessionState(row) === "pending";
function snapshotLines(items) {
  require2(Array.isArray(items) && items.length > 0 && items.length <= 50);
  const seen = /* @__PURE__ */ new Set();
  return items.map((raw) => {
    const line = record(raw, [
      "product_id",
      "title",
      "price",
      "quantity",
      "category",
      "size",
      "image_url",
      "shopify_product_id",
      "shopify_variant_id",
      "meta_catalog_content_id"
    ]);
    require2(id5(line.product_id) && !line.product_id.startsWith("__") && !seen.has(line.product_id) && text2(line.title) && Number.isSafeInteger(line.quantity) && line.quantity > 0 && line.quantity <= 100 && ["juice", "shot", "seasonal", "apparel", "merch"].includes(line.category));
    cents8(line.price);
    seen.add(line.product_id);
    require2(line.size === null || text2(line.size, 80));
    require2(line.image_url === null || text2(line.image_url, 2048));
    for (const key of ["shopify_product_id", "shopify_variant_id", "meta_catalog_content_id"]) {
      require2(line[key] === null || text2(line[key], 200) || Number.isSafeInteger(line[key]) && line[key] >= 0);
    }
    return {
      product_id: line.product_id,
      title: line.title,
      price: line.price,
      quantity: line.quantity,
      category: line.category,
      size: line.size,
      image_url: line.image_url,
      shopify_product_id: line.shopify_product_id,
      shopify_variant_id: line.shopify_variant_id,
      meta_catalog_content_id: line.meta_catalog_content_id
    };
  });
}
async function verifySnapshot(context2, order, data) {
  const items = snapshotLines(data.items);
  require2(JSON.stringify(snapshotLines(order.items)) === JSON.stringify(items));
  require2(data.customer_name === "NuVira Sandbox" && data.contact_phone === "6365550100" && data.address_line1 === "619 N Main St" && data.address_line2 === "" && data.address_city === "O'Fallon" && data.address_state === "MO" && data.address_postal_code === "63366" && data.address_country === "US" && data.fulfillment_type === "delivery" && data.health_advisory_version === "2026-05-13-v1" && data.health_advisory_acknowledged === true && data.guest_order_token_hash === await hash2(`g136-sandbox-order-token-${context2.testID}`));
  for (const key of [
    "customer_name",
    "contact_phone",
    "address_line1",
    "address_line2",
    "address_city",
    "address_state",
    "address_postal_code",
    "address_country",
    "fulfillment_type",
    "health_advisory_version"
  ]) {
    require2(order[key] === data[key]);
  }
  require2(order.health_advisory_acknowledged === true);
  const subtotal = items.reduce((sum, item) => sum + cents8(item.price) * item.quantity, 0);
  require2(Number.isSafeInteger(subtotal) && cents8(data.subtotal) === subtotal && cents8(order.subtotal) === subtotal && cents8(data.delivery_fee) === cents8(order.delivery_fee) && subtotal + cents8(data.delivery_fee) === cents8(data.total));
  require2(data.assigned_production_day === data.production_date && data.assigned_delivery_date === data.estimated_delivery_date && data.assigned_delivery_window_start === data.delivery_window_start && data.assigned_delivery_window_end === data.delivery_window_end);
  schedule({
    option_id: `backend_cadence:${data.production_date}:${data.assigned_delivery_date}`,
    production_date: data.production_date,
    delivery_date: data.assigned_delivery_date,
    delivery_window_label: data.delivery_window_label,
    delivery_window_start: data.delivery_window_start,
    delivery_window_end: data.delivery_window_end
  });
  for (const key of [
    "production_date",
    "assigned_production_day",
    "assigned_delivery_date",
    "estimated_delivery_date",
    "delivery_window_label",
    "assigned_delivery_window_start",
    "assigned_delivery_window_end"
  ]) require2(order[key] === data[key]);
  require2(data.total_discounts === 0 && data.promotion_discount_percent === 0 && Array.isArray(data.discount_codes) && data.discount_codes.length === 0);
  const contextHash = await hash2(JSON.stringify({
    version: 1,
    items,
    subtotal: data.subtotal,
    total: data.total,
    delivery_fee: data.delivery_fee,
    customer_email: NATIVE_SANDBOX_RECIPIENT,
    customer_name: data.customer_name,
    phone: data.contact_phone,
    address: {
      line1: data.address_line1,
      line2: data.address_line2,
      city: data.address_city,
      state: data.address_state,
      postalCode: data.address_postal_code
    },
    fulfillment_type: "delivery",
    delivery_date: data.assigned_delivery_date,
    production_date: data.production_date,
    delivery_window_start: data.delivery_window_start,
    delivery_window_end: data.delivery_window_end,
    points_used: 0,
    points_discount: 0,
    active_reward: null,
    reward_discount: 0,
    credits_discount: 0,
    discount_code: null,
    discount_amount: 0,
    bag_return_request_id: null,
    guest_order_token_hash: data.guest_order_token_hash,
    health_advisory_version: "2026-05-13-v1",
    analytics_measurement_consent: "denied",
    marketing_measurement_consent: "denied"
  }));
  require2(contextHash === data.checkout_context_hash);
}
function safeRecordState(order, session, pi) {
  require2(pending3(order) || paid(order) || canceled(order));
  require2(initialSession(session) || ["completed", "canceled"].includes(sessionState(session)));
  if (paid(order) || sessionState(session) === "completed") require2(pi.status === "succeeded");
  if (canceled(order) || sessionState(session) === "canceled") require2(pi.status === "canceled");
  if (resumable2.has(pi.status) || pi.status === "processing") require2(pending3(order) && initialSession(session));
}
async function proof2({ entities: entities2, stripe: stripe2, context: context2 }) {
  const derived = await identity(context2.ownerID, context2.attemptKey);
  require2(context2.revision === derived.revision && context2.testID === derived.testID && context2.checkoutKey === derived.checkoutKey && context2.orderNumber === derived.orderNumber);
  const session = one4(await entities2.CheckoutSession.filter({ order_number: context2.orderNumber }, void 0, 2));
  const data = session.checkout_data;
  require2(data && session.order_number === context2.orderNumber && data.order_number === context2.orderNumber && session.customer_email === NATIVE_SANDBOX_RECIPIENT && data.customer_email === NATIVE_SANDBOX_RECIPIENT && data.native_sandbox_revision === NATIVE_SANDBOX_REVISION && data.native_sandbox_owner_id === context2.ownerID && data.customer_app_user_id === context2.ownerID && data.native_sandbox_attempt_key === context2.attemptKey && data.checkout_idempotency_key === context2.checkoutKey && data.sandbox_test_id === context2.testID && data.guest_checkout === true && data.internal_sandbox_checkout === true && /^[a-f0-9]{64}$(?![\s\S])/.test(data.checkout_context_hash || "") && data.marketing_measurement_consent === "denied" && data.analytics_measurement_consent === "denied" && data.meta_capi_test_enabled === false && !data.meta_capi_context && !data.google_measurement_context && !data.reward_reservation_id && !data.credit_reservation_id && !data.birthday_reservation_id && !data.route_review && !data.reward_checkout && !data.birthday_checkout && !data.credit_reservation_cents && !data.reward_reservation_points && !data.birthday_discount);
  for (const key of ["points_used", "points_discount", "reward_discount", "credits_discount", "referral_discount", "promotion_discount_amount"]) {
    require2(data[key] === void 0 || data[key] === null || data[key] === 0);
  }
  require2(!data.active_reward && !data.referral_code && !data.promotion_code && !data.bag_return_request_id && /^pi_[A-Za-z0-9_]+$(?![\s\S])/.test(session.stripe_session_id || ""));
  const order = one4(await entities2.Order.filter({ order_number: context2.orderNumber }, void 0, 2));
  require2(order.order_number === context2.orderNumber && order.stripe_payment_intent_id === session.stripe_session_id && order.customer_email === NATIVE_SANDBOX_RECIPIENT && order.is_test_order === true && order.source_type === "guest_sandbox" && order.do_not_recover === true && !order.stripe_refund_id && !order.refunded_at && [void 0, null, 0].includes(order.amount_refunded) && [void 0, null, 0].includes(order.refund_amount) && [void 0, null, "", "none"].includes(order.refund_status));
  require2(one4(await entities2.Order.filter({ stripe_payment_intent_id: session.stripe_session_id }, void 0, 2)).id === order.id && one4(await entities2.CheckoutSession.filter({ stripe_session_id: session.stripe_session_id }, void 0, 2)).id === session.id);
  await verifySnapshot(context2, order, data);
  const amountMinor = cents8(data.total);
  require2(cents8(order.total) === amountMinor);
  const pi = requireNativeSandboxIntent(
    context2,
    await stripe2.paymentIntents.retrieve(session.stripe_session_id),
    { contextHash: data.checkout_context_hash, amountMinor }
  );
  require2(pi.id === session.stripe_session_id);
  safeRecordState(order, session, pi);
  return { context: context2, entities: entities2, stripe: stripe2, order, session, data, pi, amountMinor };
}
function summary2(ctx, { writes = false, cancelAttempted = false } = {}) {
  return {
    ok: true,
    sandbox: true,
    revision: NATIVE_SANDBOX_REVISION,
    no_money_moved: true,
    sandbox_test_id: ctx.context.testID,
    attempt_key: ctx.context.attemptKey,
    order_number: ctx.context.orderNumber,
    payment_intent_id: ctx.pi.id,
    state: ctx.pi.status,
    amount_minor: ctx.amountMinor,
    currency: "usd",
    owned_order_finalized: ctx.pi.status === "succeeded" && paid(ctx.order) && sessionState(ctx.session) === "completed",
    cancellation_finalized: ctx.pi.status === "canceled" && canceled(ctx.order) && sessionState(ctx.session) === "canceled",
    writes_performed: writes,
    payment_confirmation_attempted: false,
    payment_cancellation_attempted: cancelAttempted,
    payment_intent_created: false,
    order_created: false,
    customer_communications_sent: false,
    loyalty_write_performed: false,
    inventory_write_performed: false,
    production_write_performed: false,
    shopify_write_performed: false,
    customer_record_write_performed: false
  };
}
async function cas(entity, row, filter, patch) {
  require2(typeof entity.updateMany === "function", "native_sandbox_storage_unconfirmed", 503);
  require2(
    typeof row.id === "string" && row.id.length > 0 && !Object.hasOwn(filter, "id") && !Object.hasOwn(filter, "updated_date") && !Object.hasOwn(filter, "is_sample"),
    "native_sandbox_storage_unconfirmed",
    503
  );
  const result = await entity.updateMany({ id: row.id, ...filter }, { $set: patch });
  require2(
    result?.success === true && result.has_more === false && [0, 1].includes(result.updated),
    "native_sandbox_storage_unconfirmed",
    503
  );
  return result.updated === 1;
}
async function finalize(ctx, beforeWrite = () => {
}) {
  require2(["succeeded", "canceled"].includes(ctx.pi.status));
  require2(
    typeof ctx.entities.Order.updateMany === "function" && typeof ctx.entities.CheckoutSession.updateMany === "function",
    "native_sandbox_storage_unconfirmed",
    503
  );
  const succeeded = ctx.pi.status === "succeeded";
  let writes = false;
  if (!(succeeded ? paid(ctx.order) : canceled(ctx.order))) {
    require2(pending3(ctx.order));
    beforeWrite();
    writes = await cas(ctx.entities.Order, ctx.order, {
      order_number: ctx.context.orderNumber,
      stripe_payment_intent_id: ctx.pi.id,
      customer_email: NATIVE_SANDBOX_RECIPIENT,
      is_test_order: true,
      source_type: "guest_sandbox",
      do_not_recover: true,
      total: ctx.order.total,
      status: "pending_payment",
      payment_status: "pending",
      financial_status: "pending",
      payment_captured: false,
      ...Object.fromEntries(["amount_refunded", "refund_amount", "stripe_refund_id", "refunded_at", "refund_status"].map((key) => [key, ctx.order[key] === void 0 ? { $exists: false } : ctx.order[key]]))
    }, {
      status: succeeded ? "order_received" : "cancelled",
      payment_status: succeeded ? "paid" : "cancelled",
      financial_status: succeeded ? "paid" : "cancelled",
      payment_captured: succeeded,
      do_not_recover: true
    });
    ctx = await proof2(ctx);
    require2(succeeded ? paid(ctx.order) : canceled(ctx.order), "native_sandbox_storage_unconfirmed", 503);
  }
  const target = succeeded ? "completed" : "canceled";
  if (sessionState(ctx.session) !== target) {
    require2(initialSession(ctx.session));
    beforeWrite();
    writes = await cas(ctx.entities.CheckoutSession, ctx.session, {
      order_number: ctx.context.orderNumber,
      stripe_session_id: ctx.pi.id,
      customer_email: NATIVE_SANDBOX_RECIPIENT,
      checkout_data: ctx.session.checkout_data
    }, { checkout_data: { ...ctx.session.checkout_data, native_sandbox_state: target } }) || writes;
  }
  const confirmed = await proof2(ctx);
  require2(
    (succeeded ? paid(confirmed.order) : canceled(confirmed.order)) && sessionState(confirmed.session) === target,
    "native_sandbox_storage_unconfirmed",
    503
  );
  return { ctx: confirmed, writes };
}
async function fixedErrors(work) {
  try {
    return await work();
  } catch (error) {
    if (error instanceof NativeSandboxError) throw error;
    throw new NativeSandboxError("native_sandbox_unconfirmed", 503);
  }
}
async function readNativeSandboxCheckout({ entities: entities2, stripe: stripe2, context: context2, resume = false, cancel = false }) {
  return fixedErrors(async () => {
    require2(!(resume && cancel));
    assertNativeSandboxWindow(context2);
    let ctx = await proof2({ entities: entities2, stripe: stripe2, context: context2 });
    assertNativeSandboxWindow(context2, ctx.amountMinor);
    if (cancel) {
      require2(resumable2.has(ctx.pi.status) || ctx.pi.status === "canceled");
      require2(
        typeof entities2.Order.updateMany === "function" && typeof entities2.CheckoutSession.updateMany === "function",
        "native_sandbox_storage_unconfirmed",
        503
      );
      const attempted = ctx.pi.status !== "canceled";
      if (attempted) {
        assertNativeSandboxWindow(context2, ctx.amountMinor);
        await stripe2.paymentIntents.cancel(ctx.pi.id, {}, { idempotencyKey: `${context2.checkoutKey}-cancel` });
        ctx = await proof2({ entities: entities2, stripe: stripe2, context: context2 });
        require2(ctx.pi.status === "canceled");
      }
      assertNativeSandboxWindow(context2, ctx.amountMinor);
      const result2 = await finalize(ctx, () => assertNativeSandboxWindow(context2, ctx.amountMinor));
      return summary2(result2.ctx, { writes: result2.writes, cancelAttempted: attempted });
    }
    const result = summary2(ctx);
    if (!resume) return result;
    require2(resumable2.has(ctx.pi.status) && pending3(ctx.order) && initialSession(ctx.session) && Number.isFinite(Date.parse(ctx.session.expires_at)) && Date.parse(ctx.session.expires_at) > Date.now() && day3(ctx.data.assigned_delivery_date) && Date.parse(`${ctx.data.assigned_delivery_date}T00:00:00Z`) > Date.now() && /^pk_test_[A-Za-z0-9]+$(?![\s\S])/.test(context2.publishableKey));
    assertNativeSandboxWindow(context2, ctx.amountMinor);
    return { ...result, clientSecret: ctx.pi.client_secret, publishableKey: context2.publishableKey };
  });
}

// joined:base44/functions/createPaymentIntent/entry.ts
var createClientFromRequest = withCurrentEligibleWriterProtection(nuviraRawGuardedFactory1);
var stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY"));
var CHECKOUT_RECORD_REVISION = "2026-09-09.integrated-route-rewards-v8";
var SCHEDULE_FAILURE_MESSAGE = "We\u2019re having trouble confirming your delivery window right now. Please try again in a few minutes or contact NuVira support.";
var STALE_DELIVERY_SELECTION_MESSAGE = "That delivery window is no longer available. Please select a new delivery window.";
var GOOGLE_PAY_REQUIRED_DOMAINS = Object.freeze([
  "nuvirajuice.com",
  "www.nuvirajuice.com"
]);
var GOOGLE_PAY_DOMAIN_CONFIRMATION = "ENSURE_GOOGLE_PAY_DOMAINS";
var CHECKOUT_PROVIDER_SANDBOX_CONFIRMATION = "RUN_GUEST_CHECKOUT_PROVIDER_SANDBOX";
var META_CAPI_PROVIDER_SANDBOX_CONFIRMATION = "RUN_META_CAPI_PROVIDER_SANDBOX";
var CHECKOUT_PROVIDER_SANDBOX_RECIPIENT = "delivered+g136-guest-checkout@resend.dev";
var HEALTH_ADVISORY_VERSION = "2026-05-13-v1";
var PROGRAM_SCHEDULE_VERSION = "2026-08-09.v2";
var PROGRAM_ORDER_OPTIONS = Object.freeze({
  radiance: Object.freeze({
    2: Object.freeze({ price: 104, bottles: 8, composition: Object.freeze([
      Object.freeze({ product_id: "aura", product_name: "AURA", quantity: 6 }),
      Object.freeze({ product_id: "oasis", product_name: "OASIS", quantity: 2 })
    ]) }),
    3: Object.freeze({ price: 144, bottles: 12, composition: Object.freeze([
      Object.freeze({ product_id: "aura", product_name: "AURA", quantity: 9 }),
      Object.freeze({ product_id: "oasis", product_name: "OASIS", quantity: 3 })
    ]) })
  }),
  hydration: Object.freeze({
    2: Object.freeze({ price: 104, bottles: 8, composition: Object.freeze([
      Object.freeze({ product_id: "oasis", product_name: "OASIS", quantity: 6 }),
      Object.freeze({ product_id: "aura", product_name: "AURA", quantity: 2 })
    ]) }),
    3: Object.freeze({ price: 144, bottles: 12, composition: Object.freeze([
      Object.freeze({ product_id: "oasis", product_name: "OASIS", quantity: 9 }),
      Object.freeze({ product_id: "aura", product_name: "AURA", quantity: 3 })
    ]) })
  }),
  reset: Object.freeze({
    3: Object.freeze({ price: 144, bottles: 12, composition: Object.freeze([
      Object.freeze({ product_id: "re-nu", product_name: "RE-NU", quantity: 9 }),
      Object.freeze({ product_id: "oasis", product_name: "OASIS", quantity: 3 })
    ]) })
  })
});
function programKeyForCheckoutItem(item) {
  const explicit = String(item?.program_key || "").trim().toLowerCase();
  if (PROGRAM_ORDER_OPTIONS[explicit]) return explicit;
  const productId = String(item?.product_id || item?.id || "").trim().toLowerCase();
  const title = String(item?.title || item?.name || "").trim().toLowerCase();
  return Object.keys(PROGRAM_ORDER_OPTIONS).find((key) => productId === `program_${key}` || productId === `program-${key}` || productId.startsWith(`program_${key}_`) || productId.startsWith(`program-${key}-`) || title.includes(`${key} program`)) || null;
}
function programDaysForCheckoutItem(item, programKey) {
  const productId = String(item?.product_id || item?.id || "").trim().toLowerCase();
  const title = String(item?.title || item?.name || "").trim().toLowerCase();
  const idMatch = productId.match(/[_-](2|3)day$/);
  const titleMatch = title.match(/\((2|3)-day\)/);
  const requested = Number(item?.program_days || idMatch?.[1] || titleMatch?.[1] || 3);
  return PROGRAM_ORDER_OPTIONS[programKey]?.[requested] ? requested : null;
}
function normalizeCheckoutItem(item) {
  const base = {
    product_id: item.product_id,
    title: item.title,
    price: Number(item.price),
    quantity: Number(item.quantity),
    image_url: item.image_url || null,
    category: item.category || null,
    size: item.size || null
  };
  const programKey = programKeyForCheckoutItem(item);
  if (!programKey) {
    const addonProgramKey = String(item?.program_addon_for || "").trim().toLowerCase();
    const addonDays = Number(item?.program_addon_days || 0);
    if (base.category === "shot" && PROGRAM_ORDER_OPTIONS[addonProgramKey]?.[addonDays]) {
      return {
        ...base,
        program_addon_for: addonProgramKey,
        program_addon_days: addonDays,
        program_addon_schedule_version: PROGRAM_SCHEDULE_VERSION
      };
    }
    return base;
  }
  const programDays = programDaysForCheckoutItem(item, programKey);
  const option2 = programDays ? PROGRAM_ORDER_OPTIONS[programKey][programDays] : null;
  if (!option2) return base;
  return {
    ...base,
    product_id: `program_${programKey}_${programDays}day`,
    title: `${programKey[0].toUpperCase()}${programKey.slice(1)} Program (${programDays}-Day)`,
    category: "bundle",
    is_program: true,
    program_key: programKey,
    program_days: programDays,
    program_schedule_version: PROGRAM_SCHEDULE_VERSION,
    bottles_per_unit: option2.bottles,
    bundle_composition: option2.composition.map((component) => ({ ...component }))
  };
}
function invalidProgramCheckoutItem(item) {
  const programKey = programKeyForCheckoutItem(item);
  if (!programKey) return false;
  const programDays = programDaysForCheckoutItem(item, programKey);
  if (!programDays) return true;
  return Number(item?.price) !== PROGRAM_ORDER_OPTIONS[programKey][programDays].price;
}
function normalizePromotionCode(value) {
  return String(value || "").trim().toUpperCase();
}
function normalizeCustomerEmail(value) {
  return String(value || "").trim().toLowerCase();
}
function isValidCustomerEmail(value) {
  const normalized = normalizeCustomerEmail(value);
  return normalized.length > 3 && normalized.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized);
}
function normalizeGoogleMeasurementContext(value) {
  const clientId = String(value?.client_id || "").trim();
  const sessionId = String(value?.session_id || "").trim();
  const capturedAt = String(value?.captured_at || "").trim();
  if (!/^\d{1,20}\.\d{1,20}$/.test(clientId) || !/^\d{1,20}$/.test(sessionId) || Number(sessionId) <= 0) {
    return null;
  }
  const capturedTimestamp = Date.parse(capturedAt);
  return {
    client_id: clientId,
    session_id: sessionId,
    captured_at: Number.isFinite(capturedTimestamp) ? new Date(capturedTimestamp).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
  };
}
var META_BROWSER_ID_PATTERN = /^fb\.\d\.\d{10,13}\.[A-Za-z0-9._-]{1,220}$/;
function safeMetaText(value, maxLength = 500) {
  return String(value || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLength);
}
function normalizeMetaBrowserId(value) {
  const normalized = safeMetaText(value, 260);
  return META_BROWSER_ID_PATTERN.test(normalized) ? normalized : "";
}
function normalizeMetaEventSourceUrl(value) {
  const fallback = "https://nuvirajuice.com/checkout";
  const raw = safeMetaText(value, 500);
  if (!raw) return fallback;
  try {
    const url = new URL(raw, fallback);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || !["nuvirajuice.com", "www.nuvirajuice.com"].includes(host)) {
      return fallback;
    }
    url.search = "";
    url.hash = "";
    return url.toString().slice(0, 500);
  } catch {
    return fallback;
  }
}
function normalizeClientIpCandidate(value) {
  let candidate = String(value || "").trim();
  if (!candidate) return "";
  candidate = candidate.split(",")[0].trim();
  const forwardedMatch = candidate.match(/for=(?:"?\[?)([^";,\]\s]+)(?:\]?"?)?/i);
  if (forwardedMatch) candidate = forwardedMatch[1];
  candidate = candidate.replace(/^"|"$/g, "").replace(/^\[|\]$/g, "").trim();
  if (/^\d{1,3}(?:\.\d{1,3}){3}:\d{2,5}$/.test(candidate)) {
    candidate = candidate.replace(/:\d{2,5}$/, "");
  }
  return /^[0-9a-fA-F:.]{3,45}$/.test(candidate) ? candidate : "";
}
function clientIpFromRequest(req) {
  for (const header of ["cf-connecting-ip", "true-client-ip", "x-real-ip", "x-forwarded-for", "forwarded"]) {
    const ip = normalizeClientIpCandidate(req.headers.get(header));
    if (ip) return ip;
  }
  return "";
}
function normalizeMetaCapiContext(value, req, marketingConsent) {
  if (marketingConsent !== "granted") return null;
  const source = value && typeof value === "object" ? value : {};
  const context2 = {
    event_source_url: normalizeMetaEventSourceUrl(source.event_source_url),
    captured_at: Number.isFinite(Date.parse(source.captured_at)) ? new Date(source.captured_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
  };
  const fbp = normalizeMetaBrowserId(source.fbp);
  const fbc = normalizeMetaBrowserId(source.fbc);
  const clientUserAgent = safeMetaText(req.headers.get("user-agent") || source.client_user_agent, 500);
  const clientIpAddress = clientIpFromRequest(req);
  if (fbp) context2.fbp = fbp;
  if (fbc) context2.fbc = fbc;
  if (clientUserAgent) context2.client_user_agent = clientUserAgent;
  if (clientIpAddress) context2.client_ip_address = clientIpAddress;
  return context2.fbp || context2.fbc || context2.client_user_agent || context2.client_ip_address ? context2 : null;
}
function isValidGuestSecret(value) {
  const normalized = String(value || "").trim();
  return normalized.length >= 24 && normalized.length <= 180 && /^[A-Za-z0-9._:-]+$/.test(normalized);
}
async function sha256Hex(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(value || "")));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}
function constantTimeEqual(left, right) {
  const a = String(left || "");
  const b = String(right || "");
  if (!a || a.length !== b.length) return false;
  let mismatch = 0;
  for (let index = 0; index < a.length; index += 1) mismatch |= a.charCodeAt(index) ^ b.charCodeAt(index);
  return mismatch === 0;
}
function guestAccountBenefitsRequested(body2) {
  return Number(body2?.points_discount || 0) !== 0 || Number(body2?.points_used || 0) !== 0 || Number(body2?.reward_discount || 0) !== 0 || Number(body2?.credits_discount || 0) !== 0 || Boolean(body2?.active_reward) || Boolean(String(body2?.bag_return_request_id || "").trim());
}
function checkoutCatalogOptions() {
  return {
    resolveProgram: (item) => {
      const match = String(item?.product_id || "").match(/^program[_-](hydration|radiance|reset)(?:[_-]([23])day)?$/);
      if (!match) return null;
      const key = match[1];
      const days = Number(match[2] || item.program_days || 3);
      if (item.program_key && item.program_key !== key) return null;
      if (item.program_days && Number(item.program_days) !== days) return null;
      const option2 = PROGRAM_ORDER_OPTIONS[key]?.[days];
      if (!option2) return null;
      return normalizeCheckoutItem({
        product_id: `program_${key}_${days}day`,
        program_key: key,
        program_days: days,
        price: option2.price,
        quantity: item.quantity,
        image_url: `/images/programs/${key}-card.webp`
      });
    }
  };
}
async function authoritativeGuestCheckoutItems(base44, requestedItems) {
  const quote = await loadCatalogCheckoutQuote(base44, requestedItems, checkoutCatalogOptions());
  return quote.items;
}
function sanitizeGuestConfirmationOrder(order) {
  if (!order) return null;
  return {
    order_number: order.order_number,
    customer_email: order.customer_email,
    customer_name: order.customer_name,
    contact_phone: order.contact_phone,
    items: Array.isArray(order.items) ? order.items.map((item) => ({
      title: item?.title || "NuVira item",
      price: Number(item?.price || 0),
      quantity: Number(item?.quantity || 0)
    })) : [],
    ...(order.shipped_goods ? { shipped_goods: order.shipped_goods, delivery_fee: Number(order.delivery_fee || 0) } : {}),
    total: Number(order.total || 0),
    status: order.status,
    payment_status: order.payment_status,
    payment_captured: order.payment_captured === true,
    assigned_delivery_date: order.assigned_delivery_date || null,
    estimated_delivery_date: order.estimated_delivery_date || null,
    earned_points: Math.max(0, Math.floor(Number(order.total || 0) * 10)),
    is_test_order: order.is_test_order === true
  };
}
async function readGuestOrderStatus(base44, body2) {
  const orderNumber = String(body2?.order_number || "").trim().toUpperCase();
  const guestToken = String(body2?.guest_order_token || "").trim();
  if (!/^NV-[A-Z0-9-]{3,64}$/.test(orderNumber) || !isValidGuestSecret(guestToken)) {
    return Response.json({ error: "invalid_guest_order_lookup" }, { status: 400 });
  }
  const checkoutSessions = await base44.asServiceRole.entities.CheckoutSession.filter({ order_number: orderNumber }, "-created_date", 5);
  const expectedHash = await sha256Hex(guestToken);
  const now = Date.now();
  const tokenMatches = checkoutSessions.some((row) => row?.checkout_data?.guest_checkout === true && Number.isFinite(Date.parse(String(row?.expires_at || ""))) && Date.parse(String(row.expires_at)) > now && constantTimeEqual(row?.checkout_data?.guest_order_token_hash, expectedHash));
  if (!tokenMatches) return Response.json({ error: "guest_order_not_authorized" }, { status: 403 });
  const orders = await base44.asServiceRole.entities.Order.filter({ order_number: orderNumber }, "-created_date", 2);
  const order = orders.find((candidate) => candidate?.payment_captured === true || ["paid", "captured"].includes(String(candidate?.payment_status || "").toLowerCase()));
  if (!order) {
    return Response.json({ ok: true, found: false, order_number: orderNumber, payment_status: "processing" });
  }
  return Response.json({ ok: true, found: true, order: sanitizeGuestConfirmationOrder(order) });
}
function isWalletConfigurationAdmin(user) {
  return ["admin", "owner"].includes(String(user?.role || "").trim().toLowerCase());
}
function checkoutProviderSandboxStripe() {
  const secretKey = String(Deno.env.get("STRIPE_SANDBOX_SECRET_KEY") || "").trim();
  if (!secretKey) return null;
  return new Stripe(secretKey);
}
function normalizeCheckoutProviderSandboxRequest(body2, testId) {
  const normalizedTestId = String(testId || "").trim().toLowerCase();
  const metaCapiTestEnabled = body2?.meta_capi_test_enabled === true && constantTimeEqual(body2?.meta_capi_test_confirmation, META_CAPI_PROVIDER_SANDBOX_CONFIRMATION);
  return {
    ...body2,
    customer_email: CHECKOUT_PROVIDER_SANDBOX_RECIPIENT,
    customer_name: "NuVira Sandbox",
    customer_first_name: "NuVira",
    customer_last_name: "Sandbox",
    contact_phone: "6365550100",
    fulfillment_type: "delivery",
    delivery_address: "619 N Main St, O'Fallon, MO 63366",
    address_line1: "619 N Main St",
    address_line2: "",
    address_city: "O'Fallon",
    address_state: "MO",
    address_postal_code: "63366",
    points_discount: 0,
    points_used: 0,
    active_reward: null,
    reward_discount: 0,
    credits_discount: 0,
    referral_discount: 0,
    referral_code: null,
    promotion_code: null,
    discount_code: null,
    marketing_measurement_consent: metaCapiTestEnabled ? "granted" : "denied",
    meta_capi_test_enabled: metaCapiTestEnabled,
    bag_return_request_id: null,
    guest_checkout: true,
    health_advisory_acknowledged: true,
    health_advisory_version: HEALTH_ADVISORY_VERSION,
    checkout_idempotency_key: `g136-sandbox-checkout-${normalizedTestId}`,
    guest_order_token: `g136-sandbox-order-token-${normalizedTestId}`
  };
}
function paymentMethodDomainSummary(domainName, record2) {
  const googlePayStatus = String(record2?.google_pay?.status || "not_registered").trim().toLowerCase();
  const applePayStatus = String(record2?.apple_pay?.status || "not_registered").trim().toLowerCase();
  const enabled = record2?.enabled === true;
  return {
    domain_name: domainName,
    registered: Boolean(record2),
    enabled,
    livemode: record2?.livemode === true,
    google_pay_status: googlePayStatus,
    apple_pay_status: applePayStatus,
    google_pay_ready: enabled && googlePayStatus === "active"
  };
}
async function requiredPaymentMethodDomainStatus() {
  const response = await stripe.paymentMethodDomains.list({ limit: 100 });
  const records = Array.isArray(response?.data) ? response.data : [];
  const byName = new Map(records.map((record2) => [String(record2?.domain_name || "").trim().toLowerCase(), record2]));
  const domains = GOOGLE_PAY_REQUIRED_DOMAINS.map((domainName) => paymentMethodDomainSummary(domainName, byName.get(domainName)));
  return {
    required_domain_count: GOOGLE_PAY_REQUIRED_DOMAINS.length,
    google_pay_ready: domains.every((domain) => domain.google_pay_ready),
    domains
  };
}
async function ensureRequiredPaymentMethodDomains() {
  const response = await stripe.paymentMethodDomains.list({ limit: 100 });
  const records = Array.isArray(response?.data) ? response.data : [];
  const byName = new Map(records.map((record2) => [String(record2?.domain_name || "").trim().toLowerCase(), record2]));
  for (const domainName of GOOGLE_PAY_REQUIRED_DOMAINS) {
    let record2 = byName.get(domainName);
    if (!record2) {
      record2 = await stripe.paymentMethodDomains.create(
        { domain_name: domainName, enabled: true },
        { idempotencyKey: `nuvira-google-pay-domain-${domainName.replace(/[^a-z0-9]/g, "-")}` }
      );
    } else if (record2.enabled !== true) {
      record2 = await stripe.paymentMethodDomains.update(record2.id, { enabled: true });
    }
    if (String(record2?.google_pay?.status || "").trim().toLowerCase() !== "active") {
      await stripe.paymentMethodDomains.validate(record2.id);
    }
  }
  return requiredPaymentMethodDomainStatus();
}
function rowUsesDiscountCode(row, code) {
  const normalizedCode = normalizePromotionCode(code);
  if (!normalizedCode) return false;
  if (normalizePromotionCode(row?.promotion_code) === normalizedCode) return true;
  if (normalizePromotionCode(row?.discount_code) === normalizedCode) return true;
  return (Array.isArray(row?.discount_codes) ? row.discount_codes : []).some((value) => normalizePromotionCode(value && typeof value === "object" ? value.code : value) === normalizedCode);
}
function orderConsumesDiscount(row) {
  if (row?.payment_captured === true) return true;
  const paymentStates = [row?.payment_status, row?.financial_status].map((value) => String(value || "").trim().toLowerCase());
  if (paymentStates.some((value) => ["paid", "captured", "partially_refunded", "refunded"].includes(value))) return true;
  return ["partially_refunded", "fully_refunded"].includes(String(row?.refund_status || "").trim().toLowerCase());
}
async function customerHasConsumedDiscount(base44, customerEmail, code) {
  const rawEmail = String(customerEmail || "").trim();
  const normalizedEmail3 = normalizeCustomerEmail(rawEmail);
  if (!normalizedEmail3 || !normalizePromotionCode(code)) return false;
  const emailCandidates = [...new Set([rawEmail, normalizedEmail3].filter(Boolean))];
  const loadRows = async (entity) => {
    const pages2 = await Promise.all(emailCandidates.map((email6) => entity.filter({ customer_email: email6 }, "-created_date", 200)));
    return pages2.flatMap((rows) => Array.isArray(rows) ? rows : []);
  };
  const [nativeOrders, shopifyOrders, approvalRequests] = await Promise.all([
    loadRows(base44.asServiceRole.entities.Order),
    loadRows(base44.asServiceRole.entities.ShopifyOrder),
    loadRows(base44.asServiceRole.entities.DeliveryApprovalRequest)
  ]);
  if ([...nativeOrders, ...shopifyOrders].some((row) => orderConsumesDiscount(row) && rowUsesDiscountCode(row, code))) return true;
  return approvalRequests.some((row) => rowUsesDiscountCode(row, code) && (String(row?.status || "").trim().toLowerCase() === "captured" || String(row?.stripe_authorization_status || "").trim().toLowerCase() === "succeeded"));
}
async function oneTimeRedemptionBlock(base44, promotion, customerEmail) {
  if (!promotion?.code || promotion.once_per_customer !== true) return null;
  try {
    if (!await customerHasConsumedDiscount(base44, customerEmail, promotion.code)) return null;
    return Response.json({
      ok: false,
      error_code: "DISCOUNT_ALREADY_REDEEMED",
      error: "This one-time welcome offer has already been used on your account."
    }, { status: 409 });
  } catch (error) {
    console.error(`[PI] One-time discount redemption check failed: ${error.message}`);
    return Response.json({
      ok: false,
      error_code: "DISCOUNT_REDEMPTION_CHECK_UNAVAILABLE",
      error: "We could not verify this one-time offer right now. Please try again in a few minutes."
    }, { status: 503 });
  }
}
async function resolvePromotion(base44, code, eligibleSubtotal, now = /* @__PURE__ */ new Date()) {
  const normalizedCode = normalizePromotionCode(code);
  const merchandiseSubtotal = Number(eligibleSubtotal);
  if (!Number.isFinite(merchandiseSubtotal) || merchandiseSubtotal < 0) {
    return null;
  }
  if (!normalizedCode) {
    return {
      code: null,
      type: "promotion",
      label: null,
      discount_type: "percent",
      percent: 0,
      amount: 0,
      once_per_customer: false
    };
  }
  const candidates = await base44.asServiceRole.entities.DiscountCode.filter(
    { code: normalizedCode },
    "-created_date",
    5
  );
  const activeCandidates = candidates.filter((candidate) => candidate.active === true);
  if (activeCandidates.length !== 1) {
    return null;
  }
  const discount = activeCandidates[0];
  if (!firstOrderOfferIsConfigured(discount)) return null;
  const startsAt = discount.starts_at ? new Date(discount.starts_at) : null;
  const endsAt = discount.ends_at ? new Date(discount.ends_at) : null;
  if (startsAt && (!Number.isFinite(startsAt.getTime()) || now < startsAt) || endsAt && (!Number.isFinite(endsAt.getTime()) || (discount.first_order_only === true ? now >= endsAt : now > endsAt))) {
    return null;
  }
  const minimumSubtotal = Number(discount.minimum_subtotal || 0);
  if (!Number.isFinite(minimumSubtotal) || merchandiseSubtotal < minimumSubtotal) {
    return null;
  }
  const discountValue = Number(discount.discount_value);
  if (!Number.isFinite(discountValue) || discountValue <= 0) {
    return null;
  }
  const isFixed = discount.discount_type === "fixed_amount";
  if (!isFixed && discountValue > 100) {
    return null;
  }
  const uncappedAmount = isFixed ? discountValue : Math.round(merchandiseSubtotal * discountValue) / 100;
  const maximumDiscount = Number(discount.maximum_discount || 0);
  const cappedAmount = maximumDiscount > 0 ? Math.min(uncappedAmount, maximumDiscount) : uncappedAmount;
  return {
    code: normalizedCode,
    type: discount.discount_kind === "referral" ? "referral" : "promotion",
    label: String(discount.display_name || `${normalizedCode} discount`).trim(),
    discount_type: isFixed ? "fixed_amount" : "percent",
    percent: isFixed ? 0 : discountValue,
    amount: Math.min(merchandiseSubtotal, Math.round(cappedAmount * 100) / 100),
    once_per_customer: discount.once_per_customer === true,
    ...discount.first_order_only === true ? { first_order_only: true } : {}
  };
}
function normalizeNamePart(value) {
  return String(value || "").trim().replace(/\s+/g, " ");
}
function splitHumanFullName(value) {
  const normalized = normalizeNamePart(value);
  if (!normalized || normalized.includes("@")) return null;
  const parts = normalized.split(" ").filter(Boolean);
  if (parts.length < 2) return null;
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" ")
  };
}
function resolveCustomerIdentity({
  checkoutFirstName,
  checkoutLastName,
  checkoutCustomerName,
  profile,
  authUser
}) {
  const requestedFirstName = normalizeNamePart(checkoutFirstName);
  const requestedLastName = normalizeNamePart(checkoutLastName);
  if (requestedFirstName && requestedLastName) {
    return {
      firstName: requestedFirstName,
      lastName: requestedLastName,
      source: "checkout_structured"
    };
  }
  const profileFirstName = normalizeNamePart(profile?.first_name);
  const profileLastName = normalizeNamePart(profile?.last_name);
  if (profileFirstName && profileLastName) {
    return {
      firstName: profileFirstName,
      lastName: profileLastName,
      source: "profile_structured"
    };
  }
  const authFirstName = normalizeNamePart(authUser?.first_name);
  const authLastName = normalizeNamePart(authUser?.last_name);
  if (authFirstName && authLastName) {
    return {
      firstName: authFirstName,
      lastName: authLastName,
      source: "auth_structured"
    };
  }
  const split = splitHumanFullName(checkoutCustomerName);
  if (split) return { ...split, source: "checkout_full_name" };
  return null;
}
function authorizeCheckoutCustomer(user, customerEmail, guestCheckout) {
  const requested = String(customerEmail || "").trim().toLowerCase();
  const requester = String(user?.email || "").trim().toLowerCase();
  if (!requested || !user?.email && !guestCheckout) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  if (!user?.email && guestCheckout) return null;
  if (user.role === "admin" || requester === requested) {
    return null;
  }
  return Response.json({ error: "forbidden" }, { status: 403 });
}
var ORIGIN_ADDRESS = "619 N Main St, O'Fallon, MO 63366";
var ZONE_RULES = [
  { zone_key: "zone_1a_core_0_5", zone_name: "Core Delivery", zone_tier_label: "Core Delivery", zone_type: "core", min: 0, max: 5, delivery_fee: 3.99, minimum_order: null, checkout_allowed: true, manual_capture_required: false, allowed_for_subscriptions: true },
  { zone_key: "zone_1b_core_5_10", zone_name: "Core Delivery", zone_tier_label: "Core Delivery", zone_type: "core", min: 5.01, max: 10, delivery_fee: 5.99, minimum_order: null, checkout_allowed: true, manual_capture_required: false, allowed_for_subscriptions: true },
  { zone_key: "zone_1c_core_10_15", zone_name: "Core Delivery", zone_tier_label: "Core Delivery", zone_type: "core", min: 10.01, max: 15, delivery_fee: 7.99, minimum_order: null, checkout_allowed: true, manual_capture_required: false, allowed_for_subscriptions: true },
  { zone_key: "zone_2_extended", zone_name: "Extended Delivery", zone_tier_label: "Extended Delivery", zone_type: "extended", min: 15.01, max: 25, delivery_fee: 9.99, minimum_order: 49.99, checkout_allowed: true, manual_capture_required: false, allowed_for_subscriptions: true },
  { zone_key: "zone_3a_route_review_25_30", zone_name: "Route Review Zone", zone_tier_label: "Route Review Required", zone_type: "route_review", min: 25.01, max: 30, delivery_fee: 12.99, minimum_order: 59.99, checkout_allowed: true, manual_capture_required: true, allowed_for_subscriptions: false },
  { zone_key: "zone_3b_route_review_30_35", zone_name: "Extended Route Review Zone", zone_tier_label: "Route Review Required", zone_type: "route_review", min: 30.01, max: 35, delivery_fee: 15.99, minimum_order: 72, checkout_allowed: true, manual_capture_required: true, allowed_for_subscriptions: false },
  { zone_key: "waitlist_only", zone_name: "Delivery Waitlist Area", zone_tier_label: "Not Yet Available", zone_type: "waitlist_only", min: 35.01, max: 99999, delivery_fee: null, minimum_order: null, checkout_allowed: false, manual_capture_required: false, allowed_for_subscriptions: false }
];
async function getDeliveryEligibility(address, cartSubtotal, orderType = "one_time") {
  const apiKey = Deno.env.get("GOOGLE_MAPS_API_KEY");
  if (!apiKey) throw new Error("GOOGLE_MAPS_API_KEY not configured");
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(ORIGIN_ADDRESS)}&destinations=${encodeURIComponent(address)}&units=imperial&key=${apiKey}`;
  const res = await fetch(url);
  const data = await res.json();
  if (data.status !== "OK") throw new Error(`Maps API status: ${data.status}`);
  const element = data.rows?.[0]?.elements?.[0];
  if (element?.status !== "OK") throw new Error(`Maps element status: ${element?.status}`);
  const distanceMiles = Math.round(element.distance.value / 1609.344 * 10) / 10;
  const driveTimeMinutes = Math.round(element.duration.value / 60);
  const zone = ZONE_RULES.find((z) => distanceMiles >= z.min && distanceMiles <= z.max) || ZONE_RULES[ZONE_RULES.length - 1];
  const minimumMet = !zone.minimum_order || cartSubtotal >= zone.minimum_order;
  const amountNeeded = minimumMet ? 0 : Math.round((zone.minimum_order - cartSubtotal) * 100) / 100;
  let checkoutAllowed = zone.checkout_allowed;
  let reasonCode = "ELIGIBLE";
  if (!checkoutAllowed) {
    reasonCode = zone.zone_type === "waitlist_only" ? "WAITLIST_ONLY" : "ZONE_BLOCKED";
  } else if (!minimumMet) {
    checkoutAllowed = false;
    reasonCode = "MINIMUM_ORDER_NOT_MET";
  } else if (!zone.allowed_for_subscriptions && orderType === "subscription") {
    checkoutAllowed = false;
    reasonCode = "SUBSCRIPTION_NOT_AVAILABLE_IN_ZONE";
  } else if (zone.zone_type === "route_review") {
    reasonCode = "ROUTE_REVIEW_REQUIRED";
  }
  return {
    eligible: checkoutAllowed,
    checkout_allowed: checkoutAllowed,
    zone_key: zone.zone_key,
    zone_name: zone.zone_name,
    zone_type: zone.zone_type,
    delivery_fee: zone.delivery_fee,
    minimum_order: zone.minimum_order,
    minimum_order_met: minimumMet,
    amount_needed: amountNeeded,
    estimated_distance_miles: distanceMiles,
    estimated_drive_time_minutes: driveTimeMinutes,
    distance_confidence: "driving",
    manual_capture_required: zone.manual_capture_required,
    reason_code: reasonCode,
    customer_message: buildZoneMessage(zone, cartSubtotal, orderType, amountNeeded)
  };
}
function buildZoneMessage(zone, cartSubtotal, orderType, amountNeeded) {
  if (zone.zone_type === "core") return "Great news \u2014 your address is in our NuVira delivery zone.";
  if (zone.zone_type === "extended") {
    if (!zone.minimum_order || cartSubtotal >= zone.minimum_order)
      return `Your address is in our extended delivery zone. Extended delivery includes a $${zone.delivery_fee?.toFixed(2)} delivery fee.`;
    return `Your address is in our extended delivery zone. Extended delivery requires a $${zone.minimum_order?.toFixed(2)} minimum order. Add $${amountNeeded?.toFixed(2)} more to continue.`;
  }
  if (zone.zone_type === "route_review") {
    if (orderType === "subscription") return "Your address requires route review before we can activate a subscription.";
    return "Your address is outside our automatic delivery routes. We'll place a temporary authorization hold on your card, but you will not be charged unless your request is approved.";
  }
  return "We're not delivering to this address just yet. Join the delivery waitlist and we'll notify you when your area opens.";
}
function getScheduleValue(schedule2, canonicalField, legacyField) {
  return schedule2?.[canonicalField] || schedule2?.[legacyField] || null;
}
function normalizeSchedule(schedule2) {
  const productionDate = getScheduleValue(schedule2, "assigned_production_day", "production_date");
  const deliveryDate = getScheduleValue(schedule2, "assigned_delivery_date", "delivery_date");
  const windowLabel = schedule2?.delivery_window_label || null;
  const windowStart = getScheduleValue(schedule2, "assigned_delivery_window_start", "delivery_window_start");
  const windowEnd = getScheduleValue(schedule2, "assigned_delivery_window_end", "delivery_window_end");
  const schedulingReason = schedule2?.scheduling_reason || schedule2?.schedule_reason || null;
  return {
    productionDate,
    deliveryDate,
    windowLabel,
    windowStart,
    windowEnd,
    deliveryWindowTimezone: schedule2?.delivery_window_timezone || schedule2?.timezone || "America/Chicago",
    finalScheduleSource: schedule2?.final_schedule_source || "backend_cadence",
    schedulingReason,
    cutoffWindowLabel: schedule2?.cutoff_window_label || null,
    scheduleTimezone: schedule2?.schedule_timezone || schedule2?.timezone || "America/Chicago"
  };
}
function isCanonicalSchedule(schedule2) {
  const normalized = normalizeSchedule(schedule2);
  if (!normalized.productionDate || !normalized.deliveryDate || !normalized.windowLabel || !normalized.windowStart || !normalized.windowEnd) {
    return false;
  }
  const prodDow = (/* @__PURE__ */ new Date(`${normalized.productionDate}T12:00:00`)).getDay();
  const delDow = (/* @__PURE__ */ new Date(`${normalized.deliveryDate}T12:00:00`)).getDay();
  const label = normalized.windowLabel;
  const isWednesday = prodDow === 2 && delDow === 3 && label === "Wednesday 5 PM - 8 PM";
  const isSaturday = prodDow === 5 && delDow === 6 && label === "Saturday 12 PM - 3 PM";
  return isWednesday || isSaturday;
}
async function getLatestScheduleOptions(base44, createdAt) {
  const response = await base44.asServiceRole.functions.invoke("calculateNuViraFulfillmentSchedule", {
    mode: "options",
    created_at: createdAt,
    option_count: 2
  });
  const payload = response.data || response;
  return Array.isArray(payload?.options) ? payload.options : [];
}
function scheduleFromOption(option2) {
  return {
    production_date: option2?.production_date || null,
    assigned_production_day: option2?.production_date || null,
    delivery_date: option2?.delivery_date || null,
    assigned_delivery_date: option2?.delivery_date || null,
    delivery_window_label: option2?.delivery_window_label || null,
    delivery_window_start: option2?.delivery_window_start || null,
    delivery_window_end: option2?.delivery_window_end || null,
    assigned_delivery_window_start: option2?.delivery_window_start || null,
    assigned_delivery_window_end: option2?.delivery_window_end || null,
    delivery_window_timezone: option2?.delivery_window_timezone || option2?.timezone || "America/Chicago",
    final_schedule_source: option2?.final_schedule_source || "backend_cadence",
    cutoff_window_label: option2?.cutoff_window_label || null,
    schedule_reason: option2?.scheduling_reason || null,
    scheduling_reason: option2?.scheduling_reason || null,
    schedule_timezone: option2?.schedule_timezone || option2?.timezone || "America/Chicago",
    timezone: option2?.timezone || "America/Chicago"
  };
}
function optionMatchesSubmittedFields(option2, selectedOption) {
  if (!option2 || !selectedOption) return false;
  const submittedProductionDate = selectedOption.production_date || selectedOption.assigned_production_day || null;
  const submittedDeliveryDate = selectedOption.delivery_date || selectedOption.assigned_delivery_date || null;
  const submittedWindowStart = selectedOption.delivery_window_start || selectedOption.assigned_delivery_window_start || null;
  const submittedWindowEnd = selectedOption.delivery_window_end || selectedOption.assigned_delivery_window_end || null;
  if (submittedProductionDate && submittedProductionDate !== option2.production_date) return false;
  if (submittedDeliveryDate && submittedDeliveryDate !== option2.delivery_date) return false;
  if (selectedOption.delivery_window_label && selectedOption.delivery_window_label !== option2.delivery_window_label) return false;
  if (submittedWindowStart && submittedWindowStart !== option2.delivery_window_start) return false;
  if (submittedWindowEnd && submittedWindowEnd !== option2.delivery_window_end) return false;
  return Boolean(
    submittedProductionDate || submittedDeliveryDate || selectedOption.delivery_window_label || submittedWindowStart || submittedWindowEnd
  );
}
function optionConflictsWithSubmittedFields(option2, selectedOption) {
  if (!option2 || !selectedOption) return false;
  const submittedProductionDate = selectedOption.production_date || selectedOption.assigned_production_day || null;
  const submittedDeliveryDate = selectedOption.delivery_date || selectedOption.assigned_delivery_date || null;
  const submittedWindowStart = selectedOption.delivery_window_start || selectedOption.assigned_delivery_window_start || null;
  const submittedWindowEnd = selectedOption.delivery_window_end || selectedOption.assigned_delivery_window_end || null;
  return Boolean(
    submittedProductionDate && submittedProductionDate !== option2.production_date || submittedDeliveryDate && submittedDeliveryDate !== option2.delivery_date || selectedOption.delivery_window_label && selectedOption.delivery_window_label !== option2.delivery_window_label || submittedWindowStart && submittedWindowStart !== option2.delivery_window_start || submittedWindowEnd && submittedWindowEnd !== option2.delivery_window_end
  );
}
Deno.serve(async (req) => {
  let nativeSandbox = null;
  let nativeSandboxRequested = false;
  try {
    const base44 = createClientFromRequest(req);
    let submittedRequestBody = await req.json();
    nativeSandboxRequested = typeof submittedRequestBody?.mode === "string" && submittedRequestBody.mode.includes("native_paid_checkout");
    const authenticatedUser = await base44.auth.me().catch(() => null);
    nativeSandbox = await createNativeSandboxContext({
      body: submittedRequestBody,
      user: authenticatedUser,
      enabled: Deno.env.get("NUVIRA_NATIVE_PAYMENT_SANDBOX_ENABLED"),
      approval: Deno.env.get("NUVIRA_NATIVE_PAYMENT_SANDBOX_APPROVAL"),
      secretKey: Deno.env.get("STRIPE_SANDBOX_SECRET_KEY"),
      publishableKey: Deno.env.get("STRIPE_SANDBOX_PUBLISHABLE_KEY")
    });
    if (nativeSandbox) {
      const entities2 = base44.asServiceRole.entities;
      const testStripe = checkoutProviderSandboxStripe();
      if (nativeSandbox.mode !== "prepare_native_paid_checkout_test") {
        return Response.json(await readNativeSandboxCheckout({
          entities: entities2,
          stripe: testStripe,
          context: nativeSandbox,
          resume: nativeSandbox.mode === "resume_native_paid_checkout_test",
          cancel: nativeSandbox.mode === "cancel_native_paid_checkout_test"
        }));
      }
      const [orders, sessions] = await Promise.all([
        entities2.Order.filter({ order_number: nativeSandbox.orderNumber }, void 0, 2),
        entities2.CheckoutSession.filter({ order_number: nativeSandbox.orderNumber }, void 0, 2)
      ]);
      if (!Array.isArray(orders) || !Array.isArray(sessions)) throw new NativeSandboxError();
      if (orders.length || sessions.length) {
        return Response.json(await readNativeSandboxCheckout({
          entities: entities2,
          stripe: testStripe,
          context: nativeSandbox,
          resume: true
        }));
      }
      submittedRequestBody = {
        mode: nativeSandbox.mode,
        items: nativeSandbox.items,
        selected_schedule_option: nativeSandbox.selectedScheduleOption,
        internal_sandbox_checkout: true,
        internal_sandbox_confirmation: CHECKOUT_PROVIDER_SANDBOX_CONFIRMATION,
        sandbox_test_id: nativeSandbox.testID,
        analytics_measurement_consent: "denied",
        marketing_measurement_consent: "denied",
        meta_capi_test_enabled: false,
        meta_capi_context: null,
        google_measurement_context: null
      };
    } else if (String(submittedRequestBody?.sandbox_test_id || "").trim().toLowerCase().startsWith("nv3-")) {
      throw new NativeSandboxError("native_sandbox_mode_required", 400);
    }
    const sandboxRequested = submittedRequestBody?.internal_sandbox_checkout === true;
    const sandboxTestId = String(submittedRequestBody?.sandbox_test_id || "").trim();
    const internalSandboxCheckout = sandboxRequested && isWalletConfigurationAdmin(authenticatedUser) && constantTimeEqual(
      submittedRequestBody?.internal_sandbox_confirmation,
      CHECKOUT_PROVIDER_SANDBOX_CONFIRMATION
    ) && /^[a-zA-Z0-9._:-]{8,80}$/.test(sandboxTestId);
    if (sandboxRequested && !isWalletConfigurationAdmin(authenticatedUser)) {
      return Response.json({
        ok: false,
        error: "Admin access is required for the provider sandbox.",
        error_code: "CHECKOUT_PROVIDER_SANDBOX_FORBIDDEN",
        writes_performed: false,
        provider_calls_performed: false
      }, { status: 403 });
    }
    if (sandboxRequested && !internalSandboxCheckout) {
      return Response.json({
        ok: false,
        error: "Exact provider sandbox confirmation and a valid test id are required.",
        error_code: "CHECKOUT_PROVIDER_SANDBOX_CONFIRMATION_REQUIRED",
        writes_performed: false,
        provider_calls_performed: false
      }, { status: 400 });
    }
    if (internalSandboxCheckout && !checkoutProviderSandboxStripe()) {
      return Response.json({
        ok: false,
        error: "Stripe provider sandbox is not configured.",
        error_code: "CHECKOUT_PROVIDER_SANDBOX_NOT_CONFIGURED",
        writes_performed: false,
        provider_calls_performed: false
      }, { status: 503 });
    }
    if (internalSandboxCheckout && submittedRequestBody?.internal_sandbox_diagnostic === "stripe_webhook_endpoints") {
      const sandboxStripe = checkoutProviderSandboxStripe();
      const endpoints = await sandboxStripe.webhookEndpoints.list({ limit: 20 });
      const endpointSummaries = (endpoints.data || []).map((endpoint) => {
        let urlSummary = { host: "", path: "" };
        try {
          const endpointUrl = new URL(endpoint.url || "");
          urlSummary = { host: endpointUrl.hostname, path: endpointUrl.pathname };
        } catch {
        }
        return {
          id: endpoint.id,
          livemode: endpoint.livemode === true,
          status: endpoint.status,
          url_host: urlSummary.host,
          url_path: urlSummary.path,
          enabled_events: endpoint.enabled_events || []
        };
      });
      return Response.json({
        ok: true,
        sandbox: true,
        no_money_moved: true,
        writes_performed: false,
        provider_calls_performed: true,
        diagnostic: "stripe_webhook_endpoints",
        endpoint_count: endpointSummaries.length,
        endpoints: endpointSummaries
      });
    }
    const hasMerch = Array.isArray(submittedRequestBody?.items) && submittedRequestBody.items.some(
      item => String(item?.product_id || '').startsWith('printify:')
    );
    const mixedCheckout = hasMerch && submittedRequestBody.bag_version === 1 &&
      submittedRequestBody.items.some(item => !String(item?.product_id || '').startsWith('printify:')) &&
      (!submittedRequestBody.mode || submittedRequestBody.mode === 'prepare_route_review');
    if (hasMerch && !mixedCheckout) return Response.json({error:'Open merchandise checkout from your bag.'},{status:409});
    const requestBody = internalSandboxCheckout ? normalizeCheckoutProviderSandboxRequest(submittedRequestBody, sandboxTestId) : submittedRequestBody;
    const shippedLines = mixedCheckout ? requestBody.items.filter(item=>String(item.product_id).startsWith('printify:')) : [];
    if (mixedCheckout) {
      if (!internalSandboxCheckout && Deno.env.get('MERCH_PAYMENTS_ENABLED') !== 'true') {
        return Response.json({error:'Merchandise payments are currently unavailable.'},{status:503});
      }
      requestBody.items = requestBody.items.filter(item=>!String(item.product_id).startsWith('printify:'));
    }

    const {
      mode,
      discount_code,
      eligible_subtotal,
      items,
      delivery_fee,
      fulfillment_type,
      delivery_address,
      contact_phone,
      customer_email,
      customer_name: checkoutCustomerName,
      customer_first_name: checkoutFirstName,
      customer_last_name: checkoutLastName,
      address_line1,
      address_line2,
      address_city,
      address_state,
      address_postal_code,
      points_discount,
      points_used,
      active_reward,
      reward_discount,
      credits_discount,
      referral_code,
      promotion_code,
      selected_schedule_option_id,
      selected_schedule_option,
      selected_delivery_date,
      assigned_delivery_date,
      production_date,
      delivery_window_label,
      delivery_window_start,
      delivery_window_end,
      delivery_schedule_source,
      guest_checkout,
      guest_order_token,
      health_advisory_acknowledged,
      health_advisory_version,
      // Zone eligibility (may be pre-validated by frontend; we re-validate server-side)
      zone_key: clientZoneKey,
      // Client-supplied idempotency key for duplicate-request protection
      checkout_idempotency_key,
      bag_return_request_id,
      analytics_measurement_consent,
      google_measurement_context,
      marketing_measurement_consent,
      meta_capi_context,
      meta_capi_test_enabled
    } = requestBody;
    const isGuestCheckout = internalSandboxCheckout || !authenticatedUser?.email && guest_checkout === true;
    const nativeRouteOriginRequested = nativeRouteRequested(requestBody);
    const routeReviewRequested = mode === "prepare_route_review";
    if (routeReviewRequested && (isGuestCheckout || !authenticatedUser?.id || internalSandboxCheckout || requestBody.customer_acknowledged_hold !== true || !/^[A-Za-z0-9_-]{20,200}$/.test(checkout_idempotency_key || ""))) {
      return Response.json({
        ok: false,
        error_code: "ROUTE_REVIEW_CONFIRMATION_REQUIRED",
        error: "Sign in and acknowledge route review before continuing.",
        writes_performed: false,
        payment_intent_created: false,
        order_created: false
      }, { status: 400 });
    }
    if (mode === "checkout_runtime_status") {
      if (authenticatedUser?.role !== "admin") return Response.json({ error: "forbidden" }, { status: 403 });
      return Response.json({
        ok: true,
        mode,
        checkout_record_revision: CHECKOUT_RECORD_REVISION,
        paid_recovery_revision: PAID_RECOVERY_REVISION,
        birthday_entitlement_revision: BIRTHDAY_ENTITLEMENT_REVISION,
        birthday_payment_integration_complete: true,
        catalog_quote_revision: CATALOG_CHECKOUT_REVISION,
        reward_quote_revision: REWARD_CHECKOUT_REVISION,
        reward_payment_integration_complete: true,
        route_review_revision: ROUTE_REVIEW_REVISION,
        verification_scope: "code_capabilities_and_configuration_only",
        configuration: {
          route_review_decisions_enabled: Deno.env.get("ENABLE_ZONE3_ROUTE_REVIEW_DECISIONS") === "true",
          route_review_expiry_enabled: Deno.env.get("ENABLE_ZONE3_AUTO_EXPIRE_AUTHORIZATIONS") === "true",
          transactional_communications_ready: Deno.env.get("ENABLE_ELEVATED_TRANSACTIONAL_COMMUNICATIONS") === "true" && Deno.env.get("TRANSACTIONAL_COMMUNICATIONS_KILL_SWITCH") === "false" && Deno.env.get("TRANSACTIONAL_COMMUNICATIONS_MODE") === "production" && Boolean(Deno.env.get("TRANSACTIONAL_COMMUNICATIONS_INTERNAL_TOKEN"))
        },
        writes_performed: false,
        provider_calls_performed: false,
        payment_intent_created: false,
        order_created: false
      });
    }
    if (mode === "read_reward_checkout_recovery") {
      if (!authenticatedUser?.email || internalSandboxCheckout) return Response.json({ error: "forbidden" }, { status: 403 });
      try {
        return Response.json(await readNoPaymentCheckoutRecovery({
          base44,
          stripe,
          customerEmail: authenticatedUser.email,
          attemptKey: requestBody.checkout_idempotency_key
        }));
      } catch {
        return Response.json({
          ok: false,
          error_code: "REWARD_RECOVERY_UNCONFIRMED",
          error: "We could not confirm this earlier checkout. Check your orders or contact NuVira before starting again.",
          writes_performed: false,
          payment_confirmation_attempted: false,
          reward_reservation_released: false
        }, { status: 409 });
      }
    }
    if (["read_paid_checkout_recovery", "resume_paid_checkout", "cancel_paid_checkout"].includes(mode)) {
      if (internalSandboxCheckout) return Response.json({ error: "forbidden" }, { status: 403 });
      try {
        const options = {
          base44,
          stripe,
          user: authenticatedUser,
          body: requestBody,
          now: Date.now(),
          publishableKey: Deno.env.get("STRIPE_PUBLISHABLE_KEY"),
          secret: Deno.env.get("LOYALTY_LEDGER_SECRET") || Deno.env.get("CUSTOMER_APP_SYNC_SECRET") || Deno.env.get("HUB_SYNC_SECRET") || ""
        };
        return Response.json(mode === "cancel_paid_checkout" ? await cancelPaidCheckout(options) : await recoverPaidCheckout(options));
      } catch {
        return Response.json({
          ok: false,
          error_code: "PAID_RECOVERY_UNCONFIRMED",
          error: "We could not confirm this checkout action. Check your order status or contact NuVira before paying again.",
          payment_confirmation_attempted: false,
          payment_attempt_canceled: false,
          ...mode !== "cancel_paid_checkout" ? { writes_performed: false } : {}
        }, { status: 409 });
      }
    }
    if (mode === "cancel_reward_checkout") {
      if (!authenticatedUser?.email || internalSandboxCheckout) return Response.json({ error: "forbidden" }, { status: 403 });
      try {
        const result = await cancelNoPaymentCheckout({
          base44,
          stripe,
          sessionId: requestBody.checkout_session_id,
          customerEmail: authenticatedUser.email,
          secret: Deno.env.get("LOYALTY_LEDGER_SECRET") || Deno.env.get("CUSTOMER_APP_SYNC_SECRET") || Deno.env.get("HUB_SYNC_SECRET") || ""
        });
        return Response.json(result);
      } catch {
        return Response.json({
          ok: false,
          error_code: "REWARD_CANCEL_NOT_CONFIRMED",
          error: "We could not confirm cancellation. Check your order status before starting another checkout.",
          reward_reservation_released: false
        }, { status: 409 });
      }
    }
    if (mode === "birthday_checkout_eligibility") {
      if (!authenticatedUser?.email || internalSandboxCheckout) return Response.json({ error: "forbidden" }, { status: 403 });
      try {
        const { eligibility: eligibility2 } = await readBirthdayCheckoutEligibility(base44.asServiceRole.entities, authenticatedUser, Date.now());
        return Response.json({
          ok: true,
          revision: BIRTHDAY_ENTITLEMENT_REVISION,
          eligibility: eligibility2,
          writes_performed: false,
          provider_calls_performed: false
        });
      } catch {
        return Response.json({
          ok: false,
          error_code: "BIRTHDAY_ELIGIBILITY_UNCONFIRMED",
          error: "We could not confirm your birthday reward. Please try again or contact NuVira support.",
          writes_performed: false,
          provider_calls_performed: false
        }, { status: 409 });
      }
    }
    if (mode === "preview_catalog_checkout") {
      try {
        const birthday = hasBirthdayCheckout(items) ? await loadBirthdayCheckoutQuote({
          base44,
          stripe,
          authenticatedUser,
          body: requestBody,
          catalogOptions: checkoutCatalogOptions(),
          now: Date.now()
        }) : null;
        const pricedItems = birthday?.items || await authoritativeGuestCheckoutItems(base44, items);
        return Response.json({
          ok: true,
          quote: birthday || {
            revision: CATALOG_CHECKOUT_REVISION,
            items: pricedItems,
            subtotal: pricedItems.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100
          },
          preview_only: true,
          writes_performed: false,
          provider_calls_performed: false,
          payment_intent_created: false,
          order_created: false
        });
      } catch (error) {
        return Response.json({
          ok: false,
          error_code: error instanceof RewardCheckoutError ? error.code : "CATALOG_UNAVAILABLE",
          error: error instanceof RewardCheckoutError ? error.message : "We could not confirm your cart. Please try again.",
          preview_only: true,
          writes_performed: false,
          provider_calls_performed: false,
          payment_intent_created: false,
          order_created: false
        }, { status: 409 });
      }
    }
    if (mode === "preview_reward_checkout") {
      try {
        const quote = await loadRewardCheckoutQuote(base44, authenticatedUser, requestBody, checkoutCatalogOptions().resolveProgram);
        return Response.json({
          ok: true,
          quote,
          preview_only: true,
          writes_performed: false,
          provider_calls_performed: false,
          payment_intent_created: false,
          order_created: false
        });
      } catch (error) {
        return Response.json({
          ok: false,
          error: error instanceof RewardCheckoutError ? error.message : "We could not confirm your reward. Please try again.",
          error_code: error instanceof RewardCheckoutError ? error.code : "REWARD_QUOTE_UNAVAILABLE",
          writes_performed: false,
          provider_calls_performed: false,
          payment_intent_created: false,
          order_created: false
        }, { status: authenticatedUser?.email ? 409 : 401 });
      }
    }
    if (mode === "guest_order_status") {
      return await readGuestOrderStatus(base44, requestBody);
    }
    if (mode === "wallet_configuration_status" || mode === "ensure_google_pay_domains") {
      if (!isWalletConfigurationAdmin(authenticatedUser)) {
        return Response.json({ error: "forbidden" }, { status: 403 });
      }
      try {
        if (mode === "ensure_google_pay_domains") {
          if (requestBody.confirmation !== GOOGLE_PAY_DOMAIN_CONFIRMATION) {
            return Response.json({
              ok: false,
              error: "Explicit Google Pay domain confirmation is required.",
              error_code: "GOOGLE_PAY_DOMAIN_CONFIRMATION_REQUIRED"
            }, { status: 400 });
          }
          const status2 = await ensureRequiredPaymentMethodDomains();
          return Response.json({ ok: true, mode, ...status2 });
        }
        const status = await requiredPaymentMethodDomainStatus();
        return Response.json({ ok: true, mode, ...status });
      } catch (walletError) {
        console.error(`[PI] Google Pay domain readiness failed: ${walletError?.message || "unknown provider error"}`);
        return Response.json({
          ok: false,
          error: "Google Pay domain readiness could not be confirmed. Please try again.",
          error_code: "GOOGLE_PAY_DOMAIN_READINESS_UNAVAILABLE"
        }, { status: 502 });
      }
    }
    if (mode === "validate_discount_code") {
      const discount = await resolvePromotion(base44, discount_code || promotion_code || referral_code, eligible_subtotal);
      if (!discount?.code || discount.amount <= 0) {
        return Response.json({
          ok: false,
          error_code: "INVALID_DISCOUNT_CODE",
          error: "This discount code is not valid for the current order."
        }, { status: 400 });
      }
      const discountCustomerEmail = normalizeCustomerEmail(customer_email || authenticatedUser?.email);
      if (discount.once_per_customer && !isValidCustomerEmail(discountCustomerEmail)) {
        return Response.json({
          ok: false,
          error_code: "CUSTOMER_EMAIL_REQUIRED",
          error: "Enter your email before applying this one-time offer."
        }, { status: 400 });
      }
      const redemptionBlock2 = await oneTimeRedemptionBlock(base44, discount, discountCustomerEmail);
      if (redemptionBlock2) return redemptionBlock2;
      const firstOrderBlock2 = await firstOrderEligibilityBlock(base44, discount, discountCustomerEmail, authenticatedUser?.email);
      if (firstOrderBlock2) return firstOrderBlock2;
      const stackingBlock2 = firstOrderStackingBlock(discount, [requestBody.points_discount, requestBody.reward_discount, requestBody.credits_discount], requestBody);
      if (stackingBlock2) return stackingBlock2;
      return Response.json({
        ok: true,
        discount: {
          ...discount,
          eligible_subtotal: Math.round(Number(eligible_subtotal) * 100) / 100
        }
      });
    }
    const normalizedCustomerEmail = normalizeCustomerEmail(customer_email);
    if (!isValidCustomerEmail(normalizedCustomerEmail)) {
      return Response.json({
        error: "A valid email is required for receipts and delivery updates.",
        error_code: "CUSTOMER_EMAIL_REQUIRED",
        writes_performed: false,
        payment_intent_created: false,
        order_created: false
      }, { status: 400 });
    }
    if (isGuestCheckout && (!isValidGuestSecret(guest_order_token) || !isValidGuestSecret(checkout_idempotency_key))) {
      return Response.json({
        error: "Guest checkout could not be secured. Please refresh and try again.",
        error_code: "GUEST_CHECKOUT_SECRET_REQUIRED",
        writes_performed: false,
        payment_intent_created: false,
        order_created: false
      }, { status: 400 });
    }
    if (isGuestCheckout && guestAccountBenefitsRequested(requestBody)) {
      return Response.json({
        error: "Sign in to use account rewards, credits, or bag returns.",
        error_code: "GUEST_ACCOUNT_BENEFITS_NOT_ALLOWED",
        writes_performed: false,
        payment_intent_created: false,
        order_created: false
      }, { status: 403 });
    }
    const unauthorized = nativeSandbox ? null : authorizeCheckoutCustomer(authenticatedUser, normalizedCustomerEmail, isGuestCheckout);
    if (unauthorized) return unauthorized;
    if (health_advisory_acknowledged !== true || health_advisory_version !== HEALTH_ADVISORY_VERSION) {
      return Response.json({
        error: "Please acknowledge the current health advisory before placing your order.",
        error_code: "HEALTH_ADVISORY_ACKNOWLEDGMENT_REQUIRED",
        writes_performed: false,
        payment_intent_created: false,
        order_created: false
      }, { status: 400 });
    }
    const healthAdvisoryAcknowledgedAt = (/* @__PURE__ */ new Date()).toISOString();
    const normalizedPhone = String(contact_phone || "").trim();
    const normalizedAddress = {
      line1: String(address_line1 || "").trim(),
      line2: String(address_line2 || "").trim(),
      city: String(address_city || "").trim(),
      state: String(address_state || "").trim(),
      postalCode: String(address_postal_code || "").trim()
    };
    const invalidItem = !Array.isArray(items) || items.length === 0 || items.length > 50 || items.some((item) => !String(item?.title || "").trim() || !Number.isFinite(Number(item?.price)) || Number(item?.price) < 0 || !Number.isInteger(Number(item?.quantity)) || Number(item?.quantity) < 1 || Number(item?.quantity) > 100 || invalidProgramCheckoutItem(item));
    if (invalidItem) {
      return Response.json({
        error: "Your cart contains an invalid item. Please review it and try again.",
        error_code: "INVALID_ORDER_ITEMS"
      }, { status: 400 });
    }
    const checkoutAttemptDigest = checkout_idempotency_key ? await sha256Hex(`${normalizedCustomerEmail}:${checkout_idempotency_key}`) : null;
    const birthdayRequested = hasBirthdayCheckout(items);
    if (birthdayRequested && (isGuestCheckout || internalSandboxCheckout || !isValidGuestSecret(checkout_idempotency_key))) {
      return Response.json({
        ok: false,
        error_code: "BIRTHDAY_CHECKOUT_NOT_READY",
        error: "Sign in and refresh your cart before using a birthday reward.",
        writes_performed: false,
        payment_intent_created: false
      }, { status: 409 });
    }
    const birthdayReservationId = birthdayRequested ? `birthday:${checkoutAttemptDigest}` : null;
    const birthdayQuote = birthdayRequested ? await loadBirthdayCheckoutQuote({
      base44,
      stripe,
      authenticatedUser,
      body: requestBody,
      retryReservationId: birthdayReservationId,
      catalogOptions: checkoutCatalogOptions(),
      now: Date.now()
    }) : null;
    const requestedCreditCents = isGuestCheckout ? 0 : creditCents(credits_discount ?? 0);
    const creditReservationId = requestedCreditCents && checkoutAttemptDigest ? `credit:${checkoutAttemptDigest}` : null;
    if (requestedCreditCents) {
      if (!isValidGuestSecret(checkout_idempotency_key) || internalSandboxCheckout) {
        return Response.json({
          ok: false,
          error_code: "CREDIT_CHECKOUT_NOT_READY",
          error: "Please refresh checkout before using account credits.",
          writes_performed: false
        }, { status: 409 });
      }
      const available = await availableCheckoutCredit(base44.asServiceRole.entities, normalizedCustomerEmail, creditReservationId);
      if (requestedCreditCents > creditCents(available)) {
        return Response.json({
          ok: false,
          error_code: "INSUFFICIENT_CHECKOUT_CREDITS",
          error: "Your available credits changed. Please review checkout.",
          writes_performed: false
        }, { status: 409 });
      }
    }
    const directPointsRequested = !isGuestCheckout && Number(points_used) > 0;
    const rewardReservationId = !isGuestCheckout && (active_reward || directPointsRequested) && checkoutAttemptDigest ? `${active_reward ? "reward" : "points"}:${checkoutAttemptDigest}` : null;
    const rewardInternalSecret = Deno.env.get("LOYALTY_LEDGER_SECRET") || Deno.env.get("CUSTOMER_APP_SYNC_SECRET") || Deno.env.get("HUB_SYNC_SECRET") || "";
    if (directPointsRequested && (!isValidGuestSecret(checkout_idempotency_key) || !rewardInternalSecret || internalSandboxCheckout)) {
      return Response.json({
        ok: false,
        error_code: "POINTS_CHECKOUT_NOT_READY",
        error: "Please refresh checkout before using your points.",
        writes_performed: false,
        payment_intent_created: false
      }, { status: 409 });
    }
    let rewardQuote = null;
    let rewardPricing = null;
    if (!isGuestCheckout && active_reward) {
      if (!isValidGuestSecret(checkout_idempotency_key) || !rewardInternalSecret) {
        return Response.json({
          ok: false,
          error_code: "REWARD_CHECKOUT_NOT_READY",
          error: "We could not secure your reward checkout. Please try again later.",
          writes_performed: false,
          payment_intent_created: false
        }, { status: 503 });
      }
      rewardQuote = await loadRewardCheckoutQuote(
        base44,
        authenticatedUser,
        requestBody,
        checkoutCatalogOptions().resolveProgram,
        { retryReservationId: rewardReservationId }
      );
    }
    const normalizedItems = birthdayQuote?.items || (rewardQuote ? rewardQuote.items : await authoritativeGuestCheckoutItems(base44, items));
    if (!normalizedItems) {
      return Response.json({
        error: "A product in your cart changed or is unavailable. Please return to your cart and try again.",
        error_code: "PRODUCT_PRICE_OR_AVAILABILITY_CHANGED",
        writes_performed: false,
        payment_intent_created: false,
        order_created: false
      }, { status: 409 });
    }
    if (nativeSandbox && normalizedItems.some((item) => !["juice", "shot", "seasonal", "apparel", "merch"].includes(item.category) || item.is_program || item.program_key || item.program_addon_for || item.bundle_composition || item.bottles_per_unit || item.reward_id || item.is_reward || item.birthday_reward)) {
      throw new NativeSandboxError("native_sandbox_cart_not_supported", 400);
    }
    const authoritativeSubtotal = birthdayQuote ? birthdayQuote.subtotal : rewardQuote ? rewardQuote.subtotal : normalizedItems.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100;
    const deliveryQualificationSubtotal = birthdayQuote?.catalog_subtotal ?? (rewardQuote ? rewardQuote.catalog_subtotal : authoritativeSubtotal);
    if (normalizedPhone.replace(/\D/g, "").length < 10) {
      return Response.json({
        error: "A valid phone number is required for fulfillment.",
        error_code: "CUSTOMER_PHONE_REQUIRED"
      }, { status: 400 });
    }
    if ((fulfillment_type || "delivery") === "delivery" && (!normalizedAddress.line1 || !normalizedAddress.city || !normalizedAddress.state || !normalizedAddress.postalCode)) {
      return Response.json({
        error: "A complete delivery address is required.",
        error_code: "DELIVERY_ADDRESS_REQUIRED"
      }, { status: 400 });
    }
    let validatedEligibility = null;
    if (fulfillment_type === "delivery") {
      const addrForCheck = delivery_address || [normalizedAddress.line1, normalizedAddress.city, normalizedAddress.state, normalizedAddress.postalCode].filter(Boolean).join(", ");
      try {
        validatedEligibility = await getDeliveryEligibility(addrForCheck, deliveryQualificationSubtotal || 0, "one_time");
      } catch (eligErr) {
        console.error(`[PI] Eligibility check failed: ${eligErr.message}`);
        return Response.json({ error: "Could not verify delivery eligibility. Please try again." }, { status: 400 });
      }
      console.log(`[PI] Eligibility: zone=${validatedEligibility.zone_key}, checkout_allowed=${validatedEligibility.checkout_allowed}, reason=${validatedEligibility.reason_code}`);
      if (!validatedEligibility.checkout_allowed) {
        return Response.json({
          error: validatedEligibility.customer_message || "Delivery is not available to this address.",
          reason_code: validatedEligibility.reason_code,
          zone_key: validatedEligibility.zone_key,
          zone_type: validatedEligibility.zone_type,
          amount_needed: validatedEligibility.amount_needed || 0
        }, { status: 400 });
      }
      if (validatedEligibility.zone_type === "route_review" && !routeReviewRequested) {
        return Response.json({
          error: validatedEligibility.customer_message,
          reason_code: "ZONE_3_REQUIRES_APPROVAL_FLOW",
          zone_key: validatedEligibility.zone_key,
          zone_type: validatedEligibility.zone_type,
          requires_approval_flow: true
        }, { status: 400 });
      }
    }
    if (routeReviewRequested && validatedEligibility?.zone_type !== "route_review") {
      return Response.json({
        ok: false,
        error_code: "ROUTE_REVIEW_NOT_REQUIRED",
        error: "Use standard checkout for this address.",
        writes_performed: false,
        payment_intent_created: false,
        order_created: false
      }, { status: 409 });
    }
    let customerProfile = null;
    if (authenticatedUser?.email && !nativeSandbox) {
      try {
        const profiles = await base44.asServiceRole.entities.UserProfile.filter({ customer_email: normalizedCustomerEmail });
        customerProfile = profiles[0] || null;
      } catch (err) {
        console.warn(`[PI] Failed to fetch authenticated customer profile: ${err.message}`);
      }
    }
    const customerIdentity = resolveCustomerIdentity({
      checkoutFirstName,
      checkoutLastName,
      checkoutCustomerName,
      profile: customerProfile,
      authUser: authenticatedUser
    });
    if (!customerIdentity) {
      return Response.json({
        error: "A first and last name are required for receipts and delivery.",
        error_code: "CUSTOMER_NAME_REQUIRED"
      }, { status: 400 });
    }
    const customer_name = `${customerIdentity.firstName} ${customerIdentity.lastName}`;
    let subFreeDelivery = false;
    let subDiscountPct = 0;
    if (authenticatedUser?.email && !nativeSandbox) {
      const subs = await base44.asServiceRole.entities.Subscription.filter({ customer_email: normalizedCustomerEmail, status: "active" });
      if (subs.length > 0) {
        const allPlans = await base44.asServiceRole.entities.SubscriptionPlan.list();
        const plan = allPlans.find((p) => p.id === subs[0].plan_id);
        if (plan?.discount_percent > 0) {
          subDiscountPct = plan.discount_percent;
          subFreeDelivery = true;
        }
      }
    }
    const authoritativeDeliveryFee = validatedEligibility ? Number(validatedEligibility.delivery_fee || 0) : Number(delivery_fee || 0);
    const effectiveDeliveryFee = subFreeDelivery || rewardQuote?.free_delivery ? 0 : authoritativeDeliveryFee;
    if (rewardQuote) rewardPricing = await priceRewardPayment(base44, normalizedCustomerEmail, rewardQuote, requestBody, subDiscountPct, creditReservationId);
    const checkoutPricing = rewardPricing || (!isGuestCheckout ? await priceMemberPayment(base44, normalizedCustomerEmail, authoritativeSubtotal, requestBody, subDiscountPct, creditReservationId, rewardReservationId) : null);
    const subDiscountAmt = checkoutPricing?.subscription_discount || 0;
    const merchandiseTotalBeforePromotion = checkoutPricing ? checkoutPricing.merchandise_total : authoritativeSubtotal;
    const submittedDiscountCode = discount_code || promotion_code || referral_code;
    const promotion = await resolvePromotion(base44, submittedDiscountCode, merchandiseTotalBeforePromotion);
    if (!promotion) {
      return Response.json({
        ok: false,
        error_code: "INVALID_DISCOUNT_CODE",
        error: "This discount code is not valid for the current order."
      }, { status: 400 });
    }
    const redemptionBlock = await oneTimeRedemptionBlock(
      base44,
      promotion,
      normalizedCustomerEmail
    );
    if (redemptionBlock) return redemptionBlock;
    const firstOrderBlock = await firstOrderEligibilityBlock(base44, promotion, normalizedCustomerEmail, authenticatedUser?.email);
    if (firstOrderBlock) return firstOrderBlock;
    const stackingBlock = firstOrderStackingBlock(promotion, [points_discount, reward_discount, credits_discount, subDiscountAmt], requestBody);
    if (stackingBlock) return stackingBlock;
    const promotionDiscountAmt = promotion.type === "promotion" ? promotion.amount : 0;
    const appliedPromotionDiscountAmt = Math.min(promotionDiscountAmt, merchandiseTotalBeforePromotion);
    const appliedReferralDiscountAmt = promotion.type === "referral" ? Math.min(promotion.amount, merchandiseTotalBeforePromotion) : 0;
    const appliedCheckoutCodeDiscount = appliedPromotionDiscountAmt + appliedReferralDiscountAmt;
    const appliedPromotionCode = promotion.type === "promotion" ? promotion.code : null;
    const appliedReferralCode = promotion.type === "referral" ? promotion.code : null;
    const totalDiscountAmount = Math.min(authoritativeSubtotal, Math.round((Number(checkoutPricing?.points_discount || 0) + Number(checkoutPricing?.reward_discount || 0) + Number(checkoutPricing?.credits_discount || 0) + subDiscountAmt + appliedCheckoutCodeDiscount) * 100) / 100);
    const discountCodes = [
      promotion.code
    ].filter(Boolean);
    let shipped = null;
    if (mixedCheckout) {
      const {merchSubtotal} = NuViraBag;
      const {merchShopifyClient} = NuViraBag;
      const {prepareMerchDelivery} = NuViraBag;
      const graphql = await merchShopifyClient();
      const destination = {address1:normalizedAddress.line1,address2:normalizedAddress.line2,city:normalizedAddress.city,
        provinceCode:normalizedAddress.state,zip:normalizedAddress.postalCode,countryCode:'US',
        firstName:checkoutFirstName,lastName:checkoutLastName};
      const {quote,draftInput} = await prepareMerchDelivery(merchSubtotal(internalSandboxCheckout ? null : authenticatedUser,shippedLines),destination,graphql);
      if (requestBody.expected_shipped_cents !== quote.totalCents) {
        return Response.json({error:'Shipping or pricing changed. Review the updated bag total.'},{status:409});
      }
      shipped = {graphql,quote,draftInput};
    }
    const effectiveTotal = Math.round(100 * (Math.max(
      0,
      merchandiseTotalBeforePromotion - appliedCheckoutCodeDiscount
    ) + effectiveDeliveryFee + (shipped?.quote.totalCents || 0)/100)) / 100;

    const orderSuffix = checkoutAttemptDigest ? checkoutAttemptDigest.slice(0, 24).toUpperCase() : Date.now().toString(36).toUpperCase();
    let orderNumber = internalSandboxCheckout ? `NV-SBX-${orderSuffix}` : `NV-${orderSuffix}`;
    const scheduleCreatedAt = (/* @__PURE__ */ new Date()).toISOString();
    let latestOptions = [];
    try {
      latestOptions = await getLatestScheduleOptions(base44, scheduleCreatedAt);
      if (!latestOptions.length) {
        throw new Error("Schedule options response did not include options");
      }
      for (const option2 of latestOptions) {
        if (!isCanonicalSchedule(scheduleFromOption(option2))) {
          throw new Error("Schedule option did not match canonical cadence");
        }
      }
    } catch (schedErr) {
      console.error(`[PI] Schedule calculation failed closed: ${schedErr.message}`);
      return Response.json({ ok: false, error: SCHEDULE_FAILURE_MESSAGE }, { status: 503 });
    }
    const selectedOption = selected_schedule_option || (selected_delivery_date || production_date || delivery_window_label || delivery_window_start || delivery_window_end ? {
      option_id: selected_schedule_option_id || null,
      production_date,
      delivery_date: selected_delivery_date || assigned_delivery_date,
      delivery_window_label,
      delivery_window_start,
      delivery_window_end
    } : null);
    const submittedOptionId = selected_schedule_option_id || selectedOption?.option_id || null;
    let selectedBackendOption;
    if (submittedOptionId) {
      selectedBackendOption = latestOptions.find((option2) => option2.option_id === submittedOptionId);
      if (selectedBackendOption && optionConflictsWithSubmittedFields(selectedBackendOption, selectedOption)) {
        console.warn(`[PI] Delivery selection conflict: option_id=${submittedOptionId}, selected_delivery_date=${selectedOption?.delivery_date || selected_delivery_date || ""}`);
        selectedBackendOption = null;
      }
    }
    if (!selectedBackendOption && selectedOption) {
      selectedBackendOption = latestOptions.find((option2) => optionMatchesSubmittedFields(option2, selectedOption));
    }
    if (!selectedBackendOption && !selectedOption) {
      selectedBackendOption = latestOptions.find((option2) => option2.is_default) || latestOptions[0];
    }
    if (!selectedBackendOption) {
      return Response.json({
        ok: false,
        error_code: "STALE_DELIVERY_SELECTION",
        message: STALE_DELIVERY_SELECTION_MESSAGE,
        latest_options: latestOptions
      }, { status: 409 });
    }
    const canonicalSchedule = normalizeSchedule(scheduleFromOption(selectedBackendOption));
    const deliveryDate = canonicalSchedule.deliveryDate;
    const resolvedProdDate = canonicalSchedule.productionDate;
    const resolvedWindowLabel = canonicalSchedule.windowLabel;
    const resolvedWindowStart = canonicalSchedule.windowStart;
    const resolvedWindowEnd = canonicalSchedule.windowEnd;
    const resolvedScheduleSrc = canonicalSchedule.schedulingReason || "backend cadence";
    const eligibility = validatedEligibility;
    const routeReview = routeReviewRequested ? {
      revision: ROUTE_REVIEW_REVISION,
      ...nativeRouteOriginRequested ? { native_origin: NATIVE_ROUTE_ORIGIN } : {},
      request_number: `DAR-${orderSuffix.slice(0, 24).toUpperCase()}`,
      customer_acknowledged_hold: true,
      first_order_only: promotion.first_order_only === true,
      qualification_subtotal: deliveryQualificationSubtotal,
      zone_key: eligibility.zone_key,
      distance_miles: eligibility.estimated_distance_miles
    } : null;
    const normalizedGoogleMeasurementContext = analytics_measurement_consent === "granted" ? normalizeGoogleMeasurementContext(google_measurement_context) : null;
    const normalizedMetaCapiContext = normalizeMetaCapiContext(
      meta_capi_context,
      req,
      marketing_measurement_consent === "granted" ? "granted" : "denied"
    );
    const checkoutContextHash = await sha256Hex(JSON.stringify({
      ...(shipped ? {shipped:shipped.quote} : {}),
      version: 1,
      items: normalizedItems,
      subtotal: authoritativeSubtotal,
      total: effectiveTotal,
      delivery_fee: effectiveDeliveryFee,
      customer_email: normalizedCustomerEmail,
      customer_name,
      phone: normalizedPhone,
      address: normalizedAddress,
      fulfillment_type: fulfillment_type || "delivery",
      delivery_date: deliveryDate,
      production_date: resolvedProdDate,
      delivery_window_start: resolvedWindowStart,
      delivery_window_end: resolvedWindowEnd,
      points_used: checkoutPricing?.points_used || 0,
      points_discount: checkoutPricing?.points_discount || 0,
      active_reward: isGuestCheckout ? null : rewardQuote?.active_reward || active_reward || null,
      reward_discount: checkoutPricing?.reward_discount || 0,
      credits_discount: checkoutPricing?.credits_discount || 0,
      discount_code: promotion.code || null,
      discount_amount: appliedCheckoutCodeDiscount,
      bag_return_request_id: isGuestCheckout ? null : bag_return_request_id || null,
      guest_order_token_hash: isGuestCheckout ? await sha256Hex(guest_order_token) : null,
      health_advisory_version: HEALTH_ADVISORY_VERSION,
      analytics_measurement_consent: analytics_measurement_consent === "granted" ? "granted" : "denied",
      marketing_measurement_consent: marketing_measurement_consent === "granted" ? "granted" : "denied",
      ...birthdayQuote ? { birthday_checkout: birthdayQuote.birthday_checkout } : {},
      ...routeReview ? { route_review: routeReview } : {}
    }));
    const intentMetadata = {
      checkout_version: "3.0_embedded",
      checkout_mode: isGuestCheckout ? "guest" : "account",
      order_number: orderNumber,
      is_preorder: "false",
      customer_email: normalizedCustomerEmail,
      customer_name: customer_name || "",
      customer_phone: normalizedPhone,
      delivery_method: fulfillment_type || "delivery",
      delivery_address_line1: normalizedAddress.line1,
      delivery_address_line2: normalizedAddress.line2,
      delivery_city: normalizedAddress.city,
      delivery_state: normalizedAddress.state,
      delivery_postal_code: normalizedAddress.postalCode,
      selected_delivery_date: deliveryDate,
      assigned_production_day: resolvedProdDate,
      delivery_window_label: resolvedWindowLabel,
      delivery_window_start: resolvedWindowStart,
      delivery_window_end: resolvedWindowEnd,
      final_schedule_source: canonicalSchedule.finalScheduleSource,
      cutoff_window_label: canonicalSchedule.cutoffWindowLabel || "",
      delivery_window_timezone: canonicalSchedule.deliveryWindowTimezone,
      schedule_timezone: canonicalSchedule.scheduleTimezone,
      // Zone eligibility fields
      delivery_zone_key: eligibility?.zone_key || "",
      delivery_zone_name: eligibility?.zone_name || "",
      delivery_zone_type: eligibility?.zone_type || "",
      delivery_zone_fee: eligibility ? String(eligibility.delivery_fee ?? "") : "",
      delivery_zone_minimum: eligibility ? String(eligibility.minimum_order ?? "") : "",
      estimated_distance_miles: eligibility ? String(eligibility.estimated_distance_miles ?? "") : "",
      distance_confidence: eligibility?.distance_confidence || "",
      eligibility_reason_code: eligibility?.reason_code || "",
      referral_code: appliedReferralCode || "",
      referral_discount_amount: appliedReferralDiscountAmt.toFixed(2),
      promotion_code: appliedPromotionCode || "",
      promotion_discount_percent: String(promotion.percent || 0),
      promotion_discount_amount: appliedPromotionDiscountAmt.toFixed(2),
      total_discount_amount: totalDiscountAmount.toFixed(2),
      discount_codes: discountCodes.join(","),
      bag_return_request_id: isGuestCheckout ? "" : String(bag_return_request_id || "").trim(),
      health_advisory_acknowledged: "true",
      // Server-observed acknowledgment time is saved on Order/CheckoutSession,
      // not on this immutable provider request where it would break retries.
      checkout_context_hash: checkoutContextHash,
      health_advisory_version: HEALTH_ADVISORY_VERSION,
      internal_sandbox_checkout: internalSandboxCheckout ? "true" : "false",
      is_test_order: internalSandboxCheckout ? "true" : "false",
      sandbox_test_id: internalSandboxCheckout ? sandboxTestId : "",
      marketing_measurement_consent: marketing_measurement_consent === "granted" ? "granted" : "denied",
      meta_capi_test_enabled: internalSandboxCheckout && meta_capi_test_enabled === true ? "true" : "false",
      ...rewardReservationId ? { reward_reservation_id: rewardReservationId } : {},
      ...creditReservationId ? {
        credit_reservation_id: creditReservationId,
        credit_reservation_cents: String(requestedCreditCents)
      } : {},
      ...birthdayReservationId ? { birthday_reservation_id: birthdayReservationId } : {},
      ...routeReview ? { route_review_request: routeReview.request_number } : {},
      ...nativeRouteOriginRequested ? { native_route_origin: NATIVE_ROUTE_ORIGIN } : {},
      ...nativeSandbox ? nativeSandbox.metadata : {}
    };
    if (routeReview) {
      delete intentMetadata.sandbox_test_id;
      delete intentMetadata.meta_capi_test_enabled;
    }
    if (shipped) {
      const {prepareMerchDraft} = NuViraBag;
      const draft = await prepareMerchDraft({graphql:shipped.graphql,sandbox:internalSandboxCheckout,attempt:checkout_idempotency_key,
        owner:authenticatedUser?.id || null,email:normalizedCustomerEmail,draftInput:shipped.draftInput,totalCents:shipped.quote.totalCents});
      intentMetadata.shipped_goods = [draft.id,draft.tag,shipped.quote.totalCents].join('|');
      if (!internalSandboxCheckout) delete intentMetadata.sandbox_test_id;
    }
    if (Object.keys(intentMetadata).length > 50) {
      throw new Error("CHECKOUT_PROVIDER_METADATA_LIMIT_EXCEEDED");
    }
    if ((rewardQuote || directPointsRequested || creditReservationId) && Math.round(effectiveTotal * 100) < 50) {
      if (effectiveTotal !== 0 || internalSandboxCheckout) {
        return Response.json({
          ok: false,
          error_code: "REWARD_BALANCE_REQUIRES_REVIEW",
          error: "Please review your points or credits selection. We will not add a minimum charge or waive an outstanding balance.",
          writes_performed: false,
          payment_intent_created: false,
          order_created: false
        }, { status: 409 });
      }
      const data = {
        order_number: orderNumber,
        customer_email: normalizedCustomerEmail,
        customer_name,
        customer_first_name: customerIdentity.firstName,
        customer_last_name: customerIdentity.lastName,
        customer_name_source: customerIdentity.source,
        customer_app_user_id: authenticatedUser.id,
        checkout_idempotency_key,
        bag_return_request_id: bag_return_request_id || null,
        address_line1: normalizedAddress.line1,
        address_line2: normalizedAddress.line2,
        address_city: normalizedAddress.city,
        address_state: normalizedAddress.state,
        address_postal_code: normalizedAddress.postalCode,
        address_country: "US",
        delivery_address: delivery_address || [
          normalizedAddress.line1,
          normalizedAddress.city,
          normalizedAddress.state,
          normalizedAddress.postalCode
        ].filter(Boolean).join(", "),
        contact_phone: normalizedPhone,
        items: normalizedItems,
        subtotal: authoritativeSubtotal,
        delivery_fee: effectiveDeliveryFee,
        total: effectiveTotal,
        fulfillment_type: fulfillment_type || "delivery",
        estimated_delivery_date: deliveryDate,
        assigned_delivery_date: deliveryDate,
        assigned_production_day: resolvedProdDate,
        production_date: resolvedProdDate,
        delivery_window_label: resolvedWindowLabel,
        delivery_window_start: resolvedWindowStart,
        delivery_window_end: resolvedWindowEnd,
        assigned_delivery_window_start: resolvedWindowStart,
        assigned_delivery_window_end: resolvedWindowEnd,
        delivery_window_timezone: canonicalSchedule.deliveryWindowTimezone,
        delivery_schedule_source: canonicalSchedule.finalScheduleSource,
        final_schedule_source: canonicalSchedule.finalScheduleSource,
        scheduling_reason: resolvedScheduleSrc,
        cutoff_window_label: canonicalSchedule.cutoffWindowLabel || "",
        schedule_timezone: canonicalSchedule.scheduleTimezone,
        delivery_zone_id: eligibility?.zone_key || "",
        is_preorder: false,
        referral_code: appliedReferralCode,
        referral_discount: appliedReferralDiscountAmt,
        promotion_code: appliedPromotionCode,
        promotion_discount_percent: promotion.percent,
        promotion_discount_amount: appliedPromotionDiscountAmt,
        total_discounts: totalDiscountAmount,
        discount_codes: discountCodes,
        points_used: checkoutPricing.points_used,
        points_discount: checkoutPricing.points_discount,
        active_reward: rewardQuote?.active_reward || null,
        reward_discount: checkoutPricing.reward_discount,
        credits_discount: checkoutPricing.credits_discount,
        subscription_discount: checkoutPricing.subscription_discount,
        ...routeReview ? { route_review: routeReview } : {},
        ...birthdayQuote ? {
          birthday_checkout: birthdayQuote.birthday_checkout,
          birthday_reservation_id: birthdayReservationId,
          birthday_discount: birthdayQuote.birthday_discount,
          catalog_subtotal: birthdayQuote.catalog_subtotal,
          no_payment_birthday_revision: NO_PAYMENT_BIRTHDAY_REVISION
        } : {},
        ...rewardQuote ? { reward_checkout: rewardQuote } : {
          points_reservation_revision: "2026-09-08.direct-points-v1",
          no_payment_points_revision: NO_PAYMENT_POINTS_REVISION
        },
        reward_reservation_id: rewardReservationId || creditReservationId,
        ...creditReservationId ? {
          credit_reservation_id: creditReservationId,
          credit_reservation_revision: CHECKOUT_CREDIT_REVISION,
          no_payment_credit_revision: NO_PAYMENT_CREDIT_REVISION
        } : {},
        reward_reservation_points: checkoutPricing.reservation_points,
        checkout_context_hash: checkoutContextHash,
        guest_checkout: false,
        guest_order_token_hash: null,
        internal_sandbox_checkout: false,
        sandbox_test_id: null,
        analytics_measurement_consent: analytics_measurement_consent === "granted" ? "granted" : "denied",
        google_measurement_context: normalizedGoogleMeasurementContext,
        marketing_measurement_consent: marketing_measurement_consent === "granted" ? "granted" : "denied",
        meta_capi_context: normalizedMetaCapiContext,
        meta_capi_test_enabled: false,
        health_advisory_acknowledged: true,
        health_advisory_acknowledged_at: healthAdvisoryAcknowledgedAt,
        health_advisory_version: HEALTH_ADVISORY_VERSION
      };
      const prepared = await prepareNoPaymentCheckout({
        base44,
        stripe,
        data,
        authenticatedUser,
        metadata: { ...intentMetadata, reward_reservation_id: rewardReservationId || creditReservationId },
        quote: rewardQuote,
        pricing: checkoutPricing,
        secret: rewardInternalSecret
      });
      if ("ok" in prepared && prepared.ok === false) return Response.json(prepared, { status: 503 });
      let reviewResult2 = null;
      if (routeReview) {
        try {
          reviewResult2 = await prepareRouteReview({ entities: base44.asServiceRole.entities, stripe, providerId: prepared.checkoutSessionId });
        } catch {
          try {
            await cancelNoPaymentCheckout({
              base44,
              stripe,
              sessionId: prepared.checkoutSessionId,
              customerEmail: normalizedCustomerEmail,
              secret: rewardInternalSecret
            });
          } catch {
          }
          return Response.json({
            ok: false,
            error_code: "ROUTE_REVIEW_PREPARATION_UNCONFIRMED",
            error: "We could not confirm your delivery request. Check your orders before starting another checkout.",
            payment_confirmation_attempted: false
          }, { status: 503 });
        }
      }
      return Response.json({
        ...prepared,
        ...reviewResult2,
        publishableKey: Deno.env.get("STRIPE_PUBLISHABLE_KEY"),
        effectiveDeliveryFee,
        rewardQuote,
        rewardPricing,
        checkout_record_revision: CHECKOUT_RECORD_REVISION,
        confirmedDeliverySchedule: {
          delivery_date: deliveryDate,
          production_date: resolvedProdDate,
          delivery_window_label: resolvedWindowLabel,
          delivery_window_start: resolvedWindowStart,
          delivery_window_end: resolvedWindowEnd,
          final_schedule_source: canonicalSchedule.finalScheduleSource
        }
      });
    }
    const amountCents = Math.max(50, Math.round(effectiveTotal * 100));
    if (creditReservationId && effectiveTotal < 0.5) {
      return Response.json({
        ok: false,
        error_code: "CREDIT_BALANCE_REQUIRES_REVIEW",
        error: "Please adjust your credits selection. We will not add a minimum charge to use credits.",
        writes_performed: false,
        payment_intent_created: false
      }, { status: 409 });
    }
    if (directPointsRequested && !rewardQuote && effectiveTotal < 0.5) {
      return Response.json({
        ok: false,
        error_code: "POINTS_BALANCE_REQUIRES_REVIEW",
        error: "Please adjust your points selection. We will not add a minimum charge to use points.",
        writes_performed: false,
        payment_intent_created: false
      }, { status: 409 });
    }
    const stripeIdempotencyKey = checkout_idempotency_key ? isGuestCheckout ? `nv-pi-guest-${(await sha256Hex(`${normalizedCustomerEmail}:${checkout_idempotency_key}`)).slice(0, 48)}` : `nv-pi-${checkout_idempotency_key}` : void 0;
    const checkoutStripe = internalSandboxCheckout ? checkoutProviderSandboxStripe() : stripe;
    if (nativeSandbox) {
      if (!stripeIdempotencyKey) throw new NativeSandboxError();
      Object.assign(intentMetadata, nativeSandboxAdmissionMetadata(nativeSandbox, amountCents));
      if (Object.keys(intentMetadata).length > 50) throw new NativeSandboxError();
      assertNativeSandboxWindow(nativeSandbox, amountCents);
    }
    const paymentIntent = await checkoutStripe.paymentIntents.create(
      {
        amount: amountCents,
        currency: "usd",
        payment_method_types: ["card"],
        ...routeReview ? { capture_method: "manual" } : {},
        metadata: intentMetadata,
        ...nativeSandbox ? {} : { receipt_email: normalizedCustomerEmail },
        shipping: fulfillment_type === "delivery" ? {
          name: customer_name,
          phone: normalizedPhone,
          address: {
            line1: normalizedAddress.line1,
            line2: normalizedAddress.line2 || void 0,
            city: normalizedAddress.city,
            state: normalizedAddress.state,
            postal_code: normalizedAddress.postalCode,
            country: "US"
          }
        } : void 0,
        description: internalSandboxCheckout ? `NuVira provider sandbox ${orderNumber}` : `NuVira Order ${orderNumber}`
      },
      nativeSandbox ? { idempotencyKey: stripeIdempotencyKey, maxNetworkRetries: 0, timeout: 1e4 } : stripeIdempotencyKey ? { idempotencyKey: stripeIdempotencyKey } : {}
    );
    if (nativeSandbox) {
      requireNativeSandboxIntent(
        nativeSandbox,
        paymentIntent,
        { contextHash: checkoutContextHash, amountMinor: amountCents }
      );
      requireNativeSandboxAdmission(nativeSandbox, paymentIntent, amountCents);
      if (orderNumber !== nativeSandbox.orderNumber) throw new NativeSandboxError();
    }
    if (internalSandboxCheckout && paymentIntent.metadata?.order_number) {
      orderNumber = paymentIntent.metadata.order_number;
    }
    const reservePaymentPoints = async () => {
      try {
        await reservePaymentReward(base44, paymentIntent, rewardQuote, checkoutPricing, normalizedCustomerEmail, rewardInternalSecret);
        return null;
      } catch {
        let canceled2 = false;
        let released = false;
        try {
          if (["requires_payment_method", "requires_confirmation", "requires_action"].includes(paymentIntent.status)) {
            const result = await checkoutStripe.paymentIntents.cancel(paymentIntent.id);
            canceled2 = result.status === "canceled";
          }
          if (canceled2) {
            if (creditReservationId) {
              const latest = await checkoutStripe.paymentIntents.retrieve(paymentIntent.id);
              if (latest.id !== paymentIntent.id || latest.status !== "canceled") throw new Error("credit_cancellation_unconfirmed");
              await settleCheckoutCredit({ entities: base44.asServiceRole.entities, payment: latest, email: normalizedCustomerEmail });
            }
            const result = await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
              action: "settle_reward_checkout",
              customer_email: normalizedCustomerEmail,
              stripe_payment_intent_id: paymentIntent.id,
              internal_secret: rewardInternalSecret
            });
            released = (result?.data || result)?.reservation_status === "released";
          }
        } catch {
        }
        return Response.json({
          ok: false,
          error_code: "REWARD_PAYMENT_NOT_READY",
          error: "We could not confirm your reward reservation. Do not submit another payment while its status is uncertain. Please contact NuVira support.",
          payment_confirmation_attempted: false,
          payment_attempt_canceled: canceled2,
          reward_reservation_released: released
        }, { status: 503 });
      }
    };
    if (rewardQuote) {
      const reservationFailure = await reservePaymentPoints();
      if (reservationFailure) return reservationFailure;
    }
    console.log(`[PI] Created PI ${paymentIntent.id} for ${orderNumber}: payment_method_types=card; express_wallets=apple_pay,google_pay. amount=${amountCents}\xA2, checkout_mode=${isGuestCheckout ? "guest" : "account"}`);
    const resolvedDeliveryAddress = delivery_address || [
      normalizedAddress.line1,
      normalizedAddress.city,
      normalizedAddress.state,
      normalizedAddress.postalCode
    ].filter(Boolean).join(", ");
    let sandboxOrderReady = false;
    let sandboxSessionReady = false;
    let checkoutStorageError = false;
    let idempotentReplay = false;
    try {
      if (stripeIdempotencyKey) {
        const existingOrders = await base44.asServiceRole.entities.Order.filter({
          stripe_payment_intent_id: paymentIntent.id
        });
        if (existingOrders.length > 1) throw new Error("DUPLICATE_PENDING_CHECKOUT_RECORDS");
        if (existingOrders.length === 1) {
          const existing = existingOrders[0];
          if (!existing.id || existing.customer_email !== normalizedCustomerEmail || !existing.order_number) {
            throw new Error("PENDING_CHECKOUT_IDENTITY_MISMATCH");
          }
          console.log(`[PI] Idempotent retry \u2014 returning existing pending Order ${existing.order_number} for PI ${paymentIntent.id}`);
          if (internalSandboxCheckout) {
            sandboxOrderReady = existing.is_test_order === true && existing.source_type === "guest_sandbox" && existing.customer_email === CHECKOUT_PROVIDER_SANDBOX_RECIPIENT;
          } else {
            sandboxOrderReady = true;
          }
          if (!sandboxOrderReady) throw new Error("PENDING_CHECKOUT_SANDBOX_MISMATCH");
          orderNumber = existing.order_number;
          idempotentReplay = true;
        }
      }
      if (!sandboxOrderReady) {
        if (nativeSandbox) assertNativeSandboxRecordCreate(nativeSandbox, "Order", paymentIntent);
        const pendingOrder = await base44.asServiceRole.entities.Order.create({
          order_number: orderNumber,
          customer_email: normalizedCustomerEmail,
          customer_name,
          items: normalizedItems,
          subtotal: authoritativeSubtotal,
          ...(shipped ? {shipped_goods:shipped.quote} : {}),
          delivery_fee: effectiveDeliveryFee,
          total: effectiveTotal,
          fulfillment_type: fulfillment_type || "delivery",
          delivery_address: resolvedDeliveryAddress,
          address_line1: normalizedAddress.line1,
          address_line2: normalizedAddress.line2,
          address_city: normalizedAddress.city,
          address_state: normalizedAddress.state,
          address_postal_code: normalizedAddress.postalCode,
          address_country: "US",
          contact_phone: normalizedPhone,
          estimated_delivery_date: deliveryDate,
          assigned_delivery_date: deliveryDate,
          assigned_production_day: resolvedProdDate,
          production_date: resolvedProdDate,
          delivery_window_label: resolvedWindowLabel,
          assigned_delivery_window_start: resolvedWindowStart,
          assigned_delivery_window_end: resolvedWindowEnd,
          delivery_window_timezone: canonicalSchedule.deliveryWindowTimezone,
          final_schedule_source: canonicalSchedule.finalScheduleSource,
          scheduling_reason: resolvedScheduleSrc,
          schedule_timezone: canonicalSchedule.scheduleTimezone,
          cutoff_window_label: canonicalSchedule.cutoffWindowLabel || "",
          // CRITICAL: pending_payment is NOT an operational status.
          // This order must NOT sync to Hub, appear in Driver Portal, route optimization,
          // production, or Order Management active views until payment_intent.succeeded fires.
          status: "pending_payment",
          payment_status: "pending",
          financial_status: "pending",
          payment_captured: false,
          stripe_payment_intent_id: paymentIntent.id,
          referral_code: appliedReferralCode,
          promotion_code: appliedPromotionCode,
          promotion_discount_percent: promotion.percent,
          promotion_discount_amount: appliedPromotionDiscountAmt,
          total_discounts: totalDiscountAmount,
          discount_codes: discountCodes,
          is_preorder: false,
          source_type: internalSandboxCheckout ? "guest_sandbox" : isGuestCheckout ? "guest_one_time" : "one_time",
          is_test_order: internalSandboxCheckout,
          ...nativeSandbox ? { do_not_recover: true } : {},
          health_advisory_acknowledged: true,
          health_advisory_acknowledged_at: healthAdvisoryAcknowledgedAt,
          health_advisory_version: HEALTH_ADVISORY_VERSION,
          // Zone eligibility fields
          ...eligibility && !nativeSandbox ? {
            delivery_zone_id: eligibility.zone_key || ""
          } : {},
          ...nativeRouteOriginRequested ? {
            ...newOperationalRoutePaidFields(),
            ...newRoutePostPaymentField(),
            customer_app_user_id: authenticatedUser.id,
            guest_checkout: false,
            checkout_context_hash: checkoutContextHash,
            route_review: routeReview
          } : {},
          status_history: [{
            status: "pending_payment",
            timestamp: (/* @__PURE__ */ new Date()).toISOString(),
            message: "Order created \u2014 awaiting payment confirmation."
          }]
        });
        if (!pendingOrder?.id) throw new Error("PENDING_CHECKOUT_RECORD_NOT_CONFIRMED");
        sandboxOrderReady = true;
      }
      console.log(`[PI] Pending Order ${orderNumber} pre-created`);
    } catch (orderErr) {
      checkoutStorageError = true;
      console.error(nativeSandbox ? "[PI native sandbox] Order storage unconfirmed" : `[PI] Failed to pre-create Order ${orderNumber}: ${orderErr.message}`);
    }
    try {
      if (!checkoutStorageError) {
        const existingSessions = await base44.asServiceRole.entities.CheckoutSession.filter({
          stripe_session_id: paymentIntent.id
        }, "-created_date", 2);
        if (existingSessions.length > 1) throw new Error("DUPLICATE_CHECKOUT_CONTEXT");
        const candidate = existingSessions[0];
        if (candidate) {
          if (!candidate.id || candidate.customer_email !== normalizedCustomerEmail || candidate.order_number !== orderNumber || !Array.isArray(candidate.checkout_data?.items) || candidate.checkout_data.items.length === 0 || candidate.checkout_data.customer_email !== normalizedCustomerEmail || internalSandboxCheckout && (candidate.checkout_data.internal_sandbox_checkout !== true || candidate.checkout_data.sandbox_test_id !== sandboxTestId)) {
            throw new Error("CHECKOUT_CONTEXT_IDENTITY_MISMATCH");
          }
          sandboxSessionReady = true;
        }
      }
      if (!checkoutStorageError && !sandboxSessionReady) {
        if (nativeSandbox) assertNativeSandboxRecordCreate(nativeSandbox, "CheckoutSession", paymentIntent);
        const storedSession = await base44.asServiceRole.entities.CheckoutSession.create({
          stripe_session_id: paymentIntent.id,
          // re-use field for PI ID
          order_number: orderNumber,
          customer_email: normalizedCustomerEmail,
          checkout_data: {
            order_number: orderNumber,
            customer_email: normalizedCustomerEmail,
            customer_name,
            customer_first_name: customerIdentity.firstName,
            customer_last_name: customerIdentity.lastName,
            customer_name_source: customerIdentity.source,
            customer_app_user_id: authenticatedUser?.id || null,
            checkout_idempotency_key: checkout_idempotency_key || null,
            paid_recovery_revision: PAID_RECOVERY_REVISION,
            checkout_context_hash: checkoutContextHash,
            bag_return_request_id: bag_return_request_id || null,
            address_line1: normalizedAddress.line1,
            address_line2: normalizedAddress.line2,
            address_city: normalizedAddress.city,
            address_state: normalizedAddress.state,
            address_postal_code: normalizedAddress.postalCode,
            address_country: "US",
            items: normalizedItems,
            subtotal: authoritativeSubtotal,
            ...(shipped ? {shipped_goods:shipped.quote} : {}),
            delivery_fee: effectiveDeliveryFee,
            total: effectiveTotal,
            fulfillment_type: fulfillment_type || "delivery",
            delivery_address: resolvedDeliveryAddress,
            contact_phone: normalizedPhone,
            estimated_delivery_date: deliveryDate,
            assigned_delivery_date: deliveryDate,
            assigned_production_day: resolvedProdDate,
            production_date: resolvedProdDate || null,
            delivery_window_label: resolvedWindowLabel,
            delivery_window_start: resolvedWindowStart,
            delivery_window_end: resolvedWindowEnd,
            assigned_delivery_window_start: resolvedWindowStart,
            assigned_delivery_window_end: resolvedWindowEnd,
            delivery_window_timezone: canonicalSchedule.deliveryWindowTimezone,
            delivery_schedule_source: canonicalSchedule.finalScheduleSource,
            final_schedule_source: canonicalSchedule.finalScheduleSource,
            scheduling_reason: resolvedScheduleSrc,
            cutoff_window_label: canonicalSchedule.cutoffWindowLabel || "",
            schedule_timezone: canonicalSchedule.scheduleTimezone,
            is_preorder: false,
            referral_code: appliedReferralCode,
            referral_discount: appliedReferralDiscountAmt,
            promotion_code: appliedPromotionCode,
            promotion_discount_percent: promotion.percent,
            promotion_discount_amount: appliedPromotionDiscountAmt,
            total_discounts: totalDiscountAmount,
            discount_codes: discountCodes,
            points_used: checkoutPricing?.points_used || 0,
            points_discount: checkoutPricing?.points_discount || 0,
            active_reward: isGuestCheckout ? null : rewardQuote?.active_reward || active_reward || null,
            reward_discount: checkoutPricing?.reward_discount || 0,
            credits_discount: checkoutPricing?.credits_discount || 0,
            ...routeReview ? { route_review: routeReview } : {},
            ...nativeRouteOriginRequested ? { native_route_postpayment: null } : {},
            ...rewardQuote ? {
              reward_checkout: rewardQuote,
              reward_reservation_id: rewardReservationId,
              reward_reservation_points: rewardPricing.reservation_points,
              checkout_context_hash: checkoutContextHash
            } : {},
            ...!rewardQuote && rewardReservationId ? {
              reward_reservation_id: rewardReservationId,
              reward_reservation_points: checkoutPricing.reservation_points,
              checkout_context_hash: checkoutContextHash,
              points_reservation_revision: "2026-09-08.direct-points-v1"
            } : {},
            ...creditReservationId ? {
              credit_reservation_id: creditReservationId,
              credit_reservation_revision: CHECKOUT_CREDIT_REVISION,
              checkout_context_hash: checkoutContextHash
            } : {},
            ...birthdayQuote ? {
              birthday_checkout: birthdayQuote.birthday_checkout,
              birthday_reservation_id: birthdayReservationId,
              birthday_discount: birthdayQuote.birthday_discount,
              catalog_subtotal: birthdayQuote.catalog_subtotal
            } : {},
            guest_checkout: isGuestCheckout,
            guest_order_token_hash: isGuestCheckout ? await sha256Hex(guest_order_token) : null,
            internal_sandbox_checkout: internalSandboxCheckout,
            sandbox_test_id: internalSandboxCheckout ? sandboxTestId : null,
            ...nativeSandbox ? {
              ...nativeSandbox.metadata,
              native_sandbox_attempt_key: nativeSandbox.attemptKey,
              native_sandbox_state: "pending"
            } : {},
            analytics_measurement_consent: analytics_measurement_consent === "granted" ? "granted" : "denied",
            google_measurement_context: normalizedGoogleMeasurementContext,
            marketing_measurement_consent: marketing_measurement_consent === "granted" ? "granted" : "denied",
            meta_capi_context: normalizedMetaCapiContext,
            meta_capi_test_enabled: internalSandboxCheckout && meta_capi_test_enabled === true,
            health_advisory_acknowledged: true,
            health_advisory_acknowledged_at: healthAdvisoryAcknowledgedAt,
            health_advisory_version: HEALTH_ADVISORY_VERSION
          },
          expires_at: new Date(Date.now() + 24 * 60 * 60 * 1e3).toISOString()
        });
        if (!storedSession?.id) throw new Error("CHECKOUT_CONTEXT_NOT_CONFIRMED");
        sandboxSessionReady = true;
      }
    } catch (csErr) {
      checkoutStorageError = true;
      console.warn(nativeSandbox ? "[PI native sandbox] Session storage unconfirmed" : `[PI] Failed to store CheckoutSession for ${orderNumber}: ${csErr.message}`);
    }
    if (!internalSandboxCheckout && (checkoutStorageError || !sandboxOrderReady || !sandboxSessionReady)) {
      let paymentAttemptCanceled = false;
      try {
        if (["requires_payment_method", "requires_confirmation", "requires_action"].includes(paymentIntent.status)) {
          const canceled2 = await checkoutStripe.paymentIntents.cancel(paymentIntent.id);
          paymentAttemptCanceled = canceled2.status === "canceled";
          if (paymentAttemptCanceled && creditReservationId) {
            const latest = await checkoutStripe.paymentIntents.retrieve(paymentIntent.id);
            if (latest.id !== paymentIntent.id || latest.status !== "canceled") throw new Error("credit_cancellation_unconfirmed");
            await settleCheckoutCredit({ entities: base44.asServiceRole.entities, payment: latest, email: normalizedCustomerEmail });
          }
          if (paymentAttemptCanceled && rewardReservationId) {
            const result = await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
              action: "settle_reward_checkout",
              customer_email: normalizedCustomerEmail,
              stripe_payment_intent_id: paymentIntent.id,
              internal_secret: rewardInternalSecret
            });
            if ((result?.data || result)?.reservation_status !== "released") throw new Error("reward_release_unconfirmed");
          }
        }
      } catch {
        console.error("[PI] Incomplete checkout cancellation could not be confirmed");
      }
      return Response.json({
        ok: false,
        error_code: "CHECKOUT_RECORDS_NOT_READY",
        error: "We could not confirm your checkout records. Do not submit another payment while checkout status is uncertain. Please contact NuVira support.",
        payment_confirmation_attempted: false,
        payment_attempt_canceled: paymentAttemptCanceled
      }, { status: 503 });
    }
    if (!rewardQuote && rewardReservationId) {
      const reservationFailure = await reservePaymentPoints();
      if (reservationFailure) return reservationFailure;
    }
    if (creditReservationId) {
      try {
        const held = await reserveCheckoutCredit({
          entities: base44.asServiceRole.entities,
          stripe: checkoutStripe,
          email: normalizedCustomerEmail,
          paymentId: paymentIntent.id
        });
        if (!["held", "consumed"].includes(held.reservation_status)) throw new Error("checkout_credit_reservation_unconfirmed");
      } catch {
        let canceled2 = false;
        let creditReleased = false;
        try {
          let latest = await checkoutStripe.paymentIntents.retrieve(paymentIntent.id);
          if (["requires_payment_method", "requires_confirmation", "requires_action"].includes(latest.status)) {
            latest = await checkoutStripe.paymentIntents.cancel(paymentIntent.id);
          }
          canceled2 = latest.id === paymentIntent.id && latest.status === "canceled";
          if (canceled2) {
            const released = await settleCheckoutCredit({
              entities: base44.asServiceRole.entities,
              payment: latest,
              email: normalizedCustomerEmail
            });
            creditReleased = ["released", "absent"].includes(released.reservation_status);
            if (rewardReservationId) {
              const response = await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
                action: "settle_reward_checkout",
                customer_email: normalizedCustomerEmail,
                stripe_payment_intent_id: paymentIntent.id,
                internal_secret: rewardInternalSecret
              });
              if ((response?.data || response)?.reservation_status !== "released") throw new Error("reward_release_unconfirmed");
            }
          }
        } catch {
        }
        return Response.json({
          ok: false,
          error_code: "CREDIT_PAYMENT_NOT_READY",
          error: "We could not confirm your credit reservation. Do not submit another payment while its status is uncertain. Please contact NuVira support.",
          payment_confirmation_attempted: false,
          payment_attempt_canceled: canceled2,
          credit_reservation_released: creditReleased
        }, { status: 503 });
      }
    }
    if (birthdayQuote) {
      try {
        const held = await reserveVerifiedBirthdayCheckout({
          entities: base44.asServiceRole.entities,
          stripe: checkoutStripe,
          authenticatedUser,
          paymentIntentId: paymentIntent.id,
          now: Date.now()
        });
        if (!["held", "consumed"].includes(held.reservation_status)) throw new Error("birthday_hold_unconfirmed");
      } catch {
        let canceled2 = false;
        let released = false;
        try {
          let latest = await checkoutStripe.paymentIntents.retrieve(paymentIntent.id);
          if (["requires_payment_method", "requires_confirmation", "requires_action"].includes(latest.status)) {
            await checkoutStripe.paymentIntents.cancel(paymentIntent.id);
          }
          latest = await checkoutStripe.paymentIntents.retrieve(paymentIntent.id);
          canceled2 = latest.id === paymentIntent.id && latest.status === "canceled";
          if (canceled2) {
            const settled = await settleVerifiedBirthdayCheckout({
              entities: base44.asServiceRole.entities,
              stripe: checkoutStripe,
              customerEmail: normalizedCustomerEmail,
              paymentIntentId: paymentIntent.id,
              now: Date.now()
            });
            released = settled.reservation_status === "released";
            if (creditReservationId) await settleCheckoutCredit({
              entities: base44.asServiceRole.entities,
              payment: latest,
              email: normalizedCustomerEmail
            });
            if (rewardReservationId) {
              const result = await base44.asServiceRole.functions.invoke("enrollNewCustomerInLoyalty", {
                action: "settle_reward_checkout",
                customer_email: normalizedCustomerEmail,
                stripe_payment_intent_id: paymentIntent.id,
                internal_secret: rewardInternalSecret
              });
              if ((result?.data || result)?.reservation_status !== "released") throw new Error("points_release_unconfirmed");
            }
          }
        } catch {
        }
        return Response.json({
          ok: false,
          error_code: "BIRTHDAY_PAYMENT_NOT_READY",
          error: "We could not confirm your birthday reward reservation. Check your checkout status before trying again, or contact NuVira support.",
          payment_confirmation_attempted: false,
          payment_attempt_canceled: canceled2,
          birthday_reservation_released: released
        }, { status: 503 });
      }
    }
    if (nativeSandbox) {
      if (checkoutStorageError || !sandboxOrderReady || !sandboxSessionReady) {
        throw new NativeSandboxError("native_sandbox_storage_unconfirmed", 503);
      }
      const result = await readNativeSandboxCheckout({
        entities: base44.asServiceRole.entities,
        stripe: checkoutStripe,
        context: nativeSandbox,
        resume: true
      });
      assertNativeSandboxWindow(nativeSandbox, amountCents);
      const { payment_intent_created: _readDidNotCreate, ...prepared } = result;
      return Response.json({
        ...prepared,
        payment_intent_creation_requested: true,
        order_created: !idempotentReplay,
        writes_performed: true
      });
    }
    if (internalSandboxCheckout) {
      if (!sandboxOrderReady || !sandboxSessionReady) {
        return Response.json({
          ok: false,
          sandbox: true,
          no_money_moved: true,
          sandbox_test_id: sandboxTestId,
          orderNumber,
          paymentIntentId: paymentIntent.id,
          error: "The isolated sandbox records were not ready, so payment confirmation was not attempted.",
          error_code: "CHECKOUT_PROVIDER_SANDBOX_RECORDS_NOT_READY",
          provider_call_performed: true,
          payment_confirmation_attempted: false,
          production_stripe_key_used: false,
          customer_communications_sent: false
        }, { status: 503 });
      }
      try {
        const confirmed = paymentIntent.status === "succeeded" ? paymentIntent : await checkoutStripe.paymentIntents.confirm(paymentIntent.id, {
          payment_method: "pm_card_visa"
        });
        return Response.json({
          ok: true,
          sandbox: true,
          no_money_moved: true,
          sandbox_test_id: sandboxTestId,
          orderNumber,
          paymentIntentId: confirmed.id,
          payment_status: confirmed.status,
          provider_call_performed: true,
          production_stripe_key_used: false,
          customer_communications_sent_directly: false,
          safe_test_recipient: CHECKOUT_PROVIDER_SANDBOX_RECIPIENT
        });
      } catch (sandboxError) {
        console.error(`[PI sandbox] Test PaymentIntent confirmation failed for ${orderNumber}: ${sandboxError?.message || "unknown provider error"}`);
        return Response.json({
          ok: false,
          sandbox: true,
          no_money_moved: true,
          sandbox_test_id: sandboxTestId,
          orderNumber,
          paymentIntentId: paymentIntent.id,
          error: "Stripe sandbox payment confirmation failed.",
          error_code: "CHECKOUT_PROVIDER_SANDBOX_CONFIRMATION_FAILED",
          provider_call_performed: true,
          production_stripe_key_used: false,
          customer_communications_sent_directly: false
        }, { status: 502 });
      }
    }
    let reviewResult = null;
    if (routeReview) {
      try {
        reviewResult = await prepareRouteReview({ entities: base44.asServiceRole.entities, stripe: checkoutStripe, providerId: paymentIntent.id });
      } catch {
        try {
          await cancelPaidCheckout({
            base44,
            stripe: checkoutStripe,
            user: authenticatedUser,
            body: { ...requestBody, guest_checkout: false },
            secret: rewardInternalSecret
          });
        } catch {
        }
        return Response.json({
          ok: false,
          error_code: "ROUTE_REVIEW_PREPARATION_UNCONFIRMED",
          error: "We could not confirm your delivery request. Check your orders before starting another checkout.",
          payment_confirmation_attempted: false
        }, { status: 503 });
      }
    }
    return Response.json({
      ...reviewResult,
      ...(shipped ? {shippedGoods:shipped.quote} : {}),
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      publishableKey: internalSandboxCheckout ? Deno.env.get("STRIPE_SANDBOX_PUBLISHABLE_KEY") : Deno.env.get("STRIPE_PUBLISHABLE_KEY"),
      orderNumber,
      effectiveTotal,
      effectiveDeliveryFee,
      subFreeDelivery,
      subDiscountPct,
      subDiscountAmt,
      discountCode: promotion.code,
      discountType: promotion.type,
      discountLabel: promotion.label,
      discountAmount: appliedCheckoutCodeDiscount,
      promotionCode: appliedPromotionCode,
      promotionDiscountPercent: promotion.percent,
      promotionDiscountAmount: appliedPromotionDiscountAmt,
      totalDiscountAmount,
      discountCodes,
      idempotent_replay: idempotentReplay,
      checkout_record_revision: CHECKOUT_RECORD_REVISION,
      ...rewardQuote ? { rewardQuote, rewardPricing } : {},
      ...birthdayQuote ? { birthdayQuote } : {},
      confirmedDeliverySchedule: {
        delivery_date: deliveryDate,
        production_date: resolvedProdDate,
        delivery_window_label: resolvedWindowLabel,
        delivery_window_start: resolvedWindowStart,
        delivery_window_end: resolvedWindowEnd,
        final_schedule_source: canonicalSchedule.finalScheduleSource
      }
    });
  } catch (error) {
    if (nativeSandboxRequested || error instanceof NativeSandboxError) {
      return Response.json(
        {
          ok: false,
          sandbox: true,
          error_code: error instanceof NativeSandboxError ? error.code : "native_sandbox_unconfirmed",
          error: "The test checkout could not be verified. Keep this attempt for recovery; do not start another payment.",
          payment_confirmation_attempted: false
        },
        { status: error instanceof NativeSandboxError ? error.status : 503 }
      );
    }
    if (error instanceof BirthdayEntitlementError) {
      return Response.json({
        ok: false,
        error_code: error.code.toUpperCase(),
        error: "Your birthday reward could not be confirmed. Please review your cart or contact NuVira support.",
        payment_confirmation_attempted: false
      }, { status: 409 });
    }
    if (error instanceof CheckoutCreditError) {
      return Response.json({
        ok: false,
        error_code: error.code === "checkout_credit_account_unavailable" ? "CREDIT_BALANCE_UNAVAILABLE" : error.code.toUpperCase(),
        error: "Your available credits could not be confirmed. Please review checkout or contact NuVira support.",
        payment_confirmation_attempted: false
      }, { status: 409 });
    }
    if (error instanceof RewardCheckoutError) {
      return Response.json({
        ok: false,
        error_code: error.code,
        error: error.message,
        payment_confirmation_attempted: false
      }, { status: 409 });
    }
    if (error?.type === "StripeIdempotencyError") {
      return Response.json({
        ok: false,
        error_code: "CHECKOUT_ATTEMPT_CHANGED",
        error: "This checkout changed after payment was prepared. Return to your cart and start checkout again. If you already submitted payment, check your order status first.",
        payment_confirmation_attempted: false
      }, { status: 409 });
    }
    console.error("[PI] createPaymentIntent error:", error.message);
    return Response.json({ error: error.message }, { status: 500 });
  }
});
