// Supplier SKUs and USD cents verified in the NuVira Printify account.
export const verifiedOn = '2026-12-07';
const variant = (sku, color, size, retailCents) => ({ sku, color, size, retailCents });
import { onQualityHold } from './merchHold.mjs';
const catalog = [
  { id: '6b171296808026197a0949ed', name: "Embroidered Cuff Beanie", variants: [
    variant('99518160192535987626', 'Olive', 'One size', 1800),
    variant('24355053061850864508', 'White', 'One size', 1800),
  ] },
  { id: '6b171327051b3d71a90188f8', name: "Foam Trucker Hat", variants: [
    variant('26059816190578857107', 'Black', 'One size', 1800),
    variant('20738305763589480464', 'White', 'One size', 1800),
    variant('39683129711634781932', 'Dark Green / White / Dark Green', 'One size', 1800),
  ] },
  { id: '6b1713e3adf6457ecb0f091d', name: "Two-Tone Cap", variants: [
    variant('10246454410084932082', 'Natural / Army', 'One size', 2000),
    variant('16087895868899075653', 'Natural / Black', 'One size', 2000),
    variant('33199199535998860243', 'Natural / Forest', 'One size', 2000),
    variant('18973654305435738601', 'Natural / Walnut', 'One size', 2000),
  ] },
  { id: '6b1715a314e2ac1d7e095bc9', name: "Everyday Fleece Hoodie", variants: [
    variant('24623625753853113188', 'White', 'S', 2200),
    variant('25102288102705276878', 'Black', 'S', 2200),
    variant('32754320437440915183', 'White', 'M', 2200),
    variant('11322873682936814412', 'Black', 'M', 2200),
    variant('16226312211994309012', 'White', 'L', 2200),
    variant('61165122467256595098', 'Black', 'L', 2200),
    variant('31548498903709843781', 'White', 'XL', 2200),
    variant('11935366311765829321', 'Black', 'XL', 2200),
    variant('19034718324913424274', 'White', '2XL', 2400),
    variant('32817566763344066575', 'Black', '2XL', 2400),
    variant('21614192454376915372', 'White', '3XL', 2500),
    variant('32846114075258229049', 'Black', '3XL', 2500),
    variant('25563362955920059357', 'White', '4XL', 2600),
    variant('59158933591405035168', 'Black', '4XL', 2600),
    variant('20475432855800479319', 'White', '5XL', 2600),
    variant('13153243259321850537', 'Black', '5XL', 2600),
  ] },
  { id: '6b1716a62bb5cb4aa4094d4c', name: "Press Apron", variants: [
    variant('29301289810040028608', 'Black', 'One size', 1600),
  ] },
  { id: '6b171740063c076f50072ccc', name: "Micro-Rib Baby Tee", variants: [
    variant('67306084176535506321', 'Solid Black Blend', 'XS', 1900),
    variant('28279861877249535946', 'Solid Natural Blend', 'XS', 1900),
    variant('25923622963069217885', 'Solid White Blend', 'XS', 1900),
    variant('32299953349093315787', 'Solid Black Blend', 'S', 1900),
    variant('29087666063800759447', 'Solid Natural Blend', 'S', 1900),
    variant('30897970443918836722', 'Solid White Blend', 'S', 1900),
    variant('32376733957149974053', 'Solid Black Blend', 'M', 1900),
    variant('23068915781754662464', 'Solid Natural Blend', 'M', 1900),
    variant('21139470801945870593', 'Solid White Blend', 'M', 1900),
    variant('33631198994887280041', 'Solid Black Blend', 'L', 1900),
    variant('13798854316620129021', 'Solid Natural Blend', 'L', 1900),
    variant('16902408795051189277', 'Solid White Blend', 'L', 1900),
    variant('18376859834182033841', 'Solid Black Blend', 'XL', 1900),
    variant('21404764819581873283', 'Solid Natural Blend', 'XL', 1900),
    variant('18062639040532043805', 'Solid White Blend', 'XL', 1900),
    variant('13308258604467982437', 'Solid Black Blend', '2XL', 1900),
    variant('16243977062565552122', 'Solid Natural Blend', '2XL', 1900),
    variant('99951280533737208993', 'Solid White Blend', '2XL', 1900),
  ] },
  { id: '6b171798f01d23ba9d0f37e2', name: "Daily Tumbler", variants: [
    variant('93532828007155968388', 'Standard', '20oz', 2200),
  ] },
  { id: '6b170c30cd42c6d53600cb1a', name: "Logo Tee", variants: [
    variant('93448280639002439381', 'Dark Grey Heather', 'S', 1500),
    variant('24848203823656937892', 'White', 'S', 1500),
    variant('21346029844541840577', 'Black Heather', 'S', 1500),
    variant('10926364106552878949', 'Dark Grey Heather', 'M', 1500),
    variant('86354574360356035058', 'White', 'M', 1500),
    variant('16961183377863099552', 'Black Heather', 'M', 1500),
    variant('22620344522725895997', 'Dark Grey Heather', 'L', 1500),
    variant('12961318904842468474', 'White', 'L', 1500),
    variant('23253296458276409430', 'Black Heather', 'L', 1500),
    variant('92313395250940499896', 'Dark Grey Heather', 'XL', 1500),
    variant('14225999008502701125', 'White', 'XL', 1500),
    variant('48869740274597913071', 'Black Heather', 'XL', 1500),
    variant('19648365189847969849', 'Dark Grey Heather', '2XL', 1800),
    variant('18702864115803800873', 'White', '2XL', 1800),
    variant('17593757508694962942', 'Black Heather', '2XL', 1800),
    variant('20930345505616213086', 'White', '3XL', 2100),
  ] },
  { id: '6b170e7c051b3d71a9017f81', name: "Juice Glass", variants: [
    variant('13929762257962698115', 'With lid and straw', '16oz', 2200),
  ] },
  { id: '6b170e58c195ccefc101fca3', name: "Heavyweight Logo Hoodie", variants: [
    variant('82734225798558714956', 'Bone', 'S', 4300),
    variant('10487510644004969254', 'Sandstone', 'S', 4300),
    variant('33361046848551433262', 'White', 'S', 4300),
    variant('34003740100399885252', 'Bone', 'M', 4300),
    variant('26150614901169995072', 'Sandstone', 'M', 4300),
    variant('21060116117682050850', 'White', 'M', 4300),
    variant('22963912994138390942', 'Bone', 'L', 4300),
    variant('18901105948725852625', 'Sandstone', 'L', 4300),
    variant('27277920387380505342', 'White', 'L', 4300),
    variant('24043000987156820539', 'Bone', 'XL', 4300),
    variant('22876635046134900913', 'Sandstone', 'XL', 4300),
    variant('77325040507895026138', 'White', 'XL', 4300),
    variant('33160224737695745887', 'Bone', '2XL', 4500),
    variant('24294688159155854210', 'Sandstone', '2XL', 4500),
    variant('82376405825608086168', 'White', '2XL', 4500),
  ] },
  { id: '6b170dfecd42c6d53600ce32', name: "Logo Crewneck", variants: [
    variant('22740063889281099928', 'Pepper', 'S', 4000),
    variant('79033003106245188125', 'White', 'S', 4000),
    variant('90819737252083284979', 'Pepper', 'M', 4000),
    variant('27394033578308975325', 'White', 'M', 4000),
    variant('70363670131782789336', 'Pepper', 'L', 4000),
    variant('16137931557312790554', 'White', 'L', 4000),
    variant('16051297533979693400', 'Pepper', 'XL', 4000),
    variant('17213148526525402832', 'White', 'XL', 4000),
    variant('11509912476288226527', 'Pepper', '2XL', 4600),
    variant('16070588157043079755', 'White', '2XL', 4600),
    variant('15821101448867881005', 'Pepper', '3XL', 5400),
    variant('43890473666588574235', 'White', '3XL', 5400),
  ] },
  { id: '6b170dd9c195ccefc101fbc3', name: "Heavyweight Logo Tee", variants: [
    variant('66580539862731194335', 'Black', 'S', 3400),
    variant('45879445681761537209', 'White', 'S', 3400),
    variant('33056782659687883150', 'Faded Black', 'S', 3400),
    variant('10617110779982320036', 'Black', 'M', 3400),
    variant('11442746464200219052', 'White', 'M', 3400),
    variant('11392898504587701347', 'Faded Black', 'M', 3400),
    variant('39743178076369394538', 'Black', 'L', 3400),
    variant('20130365097233035093', 'White', 'L', 3400),
    variant('25205878421418776726', 'Faded Black', 'L', 3400),
    variant('21515351787313585379', 'Black', 'XL', 3400),
    variant('25410857264768335923', 'White', 'XL', 3400),
    variant('13867386370511519312', 'Faded Black', 'XL', 3400),
    variant('32070421040772889788', 'Black', '2XL', 3900),
    variant('24998753420242475592', 'White', '2XL', 3900),
    variant('67516536343158125448', 'Faded Black', '2XL', 3900),
    variant('21163752572238824921', 'Black', '3XL', 4000),
    variant('70862455341146690692', 'White', '3XL', 4000),
    variant('17438554340405975201', 'Faded Black', '3XL', 4000),
  ] },
  { id: '6b170d87f01d23ba9d0f2746', name: "Women’s Heavyweight Crop Tee", variants: [
    variant('10693736188522506099', 'Faded Black', 'S', 2300),
    variant('12059687653734666667', 'Faded Bone', 'S', 2300),
    variant('27628840886551523872', 'Faded Bone', 'M', 2300),
    variant('12499661885331360540', 'Faded Black', 'M', 2300),
    variant('26384851277057220098', 'True Black', 'M', 2300),
    variant('59324929922566830505', 'Faded Black', 'L', 2300),
    variant('33979232591976935796', 'Faded Bone', 'L', 2300),
    variant('19455358250837573473', 'True Black', 'L', 2300),
    variant('73729681450710440515', 'Faded Black', 'XL', 2300),
    variant('21212143903486489343', 'Faded Bone', 'XL', 2300),
    variant('27815380470202257861', 'True Black', 'XL', 2300),
    variant('21826733962289535223', 'Faded Black', '2XL', 2600),
    variant('36659898960480390898', 'Faded Bone', '2XL', 2600),
    variant('24441883443983681627', 'True Black', '2XL', 2600),
  ] },
].filter(product => !onQualityHold(product.name));
const variants = new Map(catalog.flatMap(product => product.variants.map(item => ['printify:' + item.sku, {product, item}])));
function isCostAccount(user) {
  const email = user?.email?.trim().toLowerCase();
  if (!email || user.email_verified === false || user.is_verified === false) return false;
  const allowed = (globalThis.Deno?.env.get('MERCH_COST_EMAILS') || '').split(',');
  return allowed.some(address => address.trim().toLowerCase() === email);
}
function supplierPriceMap() {
  const prices = JSON.parse(globalThis.Deno.env.get('MERCH_SUPPLIER_CENTS') || '{}');
  for (const {item} of variants.values()) {
    if (!Number.isSafeInteger(prices[item.sku]) || prices[item.sku] <= 0) throw Error('Supplier pricing unavailable.');
  }
  return prices;
}
export function catalogForSession(user) {
  if (!isCostAccount(user)) return [];
  const prices = supplierPriceMap();
  return catalog.map(product => ({...product, variants:product.variants.map(item => ({...item,cents:prices[item.sku]}))}));
}
export function merchSubtotal(user, items) {
  if (!Array.isArray(items) || !items.length || items.length > 80) throw new Error('Invalid merchandise cart.');
  const costs = isCostAccount(user) ? supplierPriceMap() : null;
  const lines = items.map(({ product_id, quantity }) => {
    const match = variants.get(product_id);
    if (!match || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99)
      throw new Error('Check your merchandise selection and quantity.');
    const {product, item} = match;
    const unitCents = costs ? costs[item.sku] : item.retailCents;
    return { product_id, quantity, title: product.name, color: item.color, size: item.size, unitCents };
  });
  return { ...(costs ? { atCost: true } : {}), items: lines, subtotalCents: lines.reduce((sum, line) => sum + line.quantity * line.unitCents, 0) };
}

export function previewSelections() {
  return catalog.map(({id,name,variants}) => ({id,name,variants:variants.map(({sku,color,size}) => ({sku,color,size}))}));
}
