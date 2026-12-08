import {useEffect, useState} from 'react';
import {base44} from '@/api/base44Client';
import {goodsRequestItems} from '@/lib/bagFulfillment';

export default function useShippedBagQuote(items, address, user) {
  const [result,setResult] = useState(null);
  const [revision,retry] = useState(0);
  const request = items.length && address.street && address.city && address.state && address.zip ?
    JSON.stringify({mode:'quote',items:goodsRequestItems(items),destination:{address1:address.street,
      address2:address.street2 || '',city:address.city,provinceCode:address.state.trim().toUpperCase(),
      zip:address.zip,countryCode:'US'}}) : '';
  const key = JSON.stringify([user?.id,user?.email,request,revision]);
  useEffect(()=>{
    if (!request) return;
    let active=true;
    const timer=setTimeout(async ()=>{
      try {
        const {data}=await base44.functions.invoke('merchCheckout',JSON.parse(request));
        if (!Number.isSafeInteger(data?.quote?.totalCents)) throw Error();
        if (active) setResult({key,quote:data.quote});
      } catch {
        if (active) setResult({key,error:'We couldn’t confirm merchandise shipping to this address.'});
      }
    },350);
    return ()=>{active=false;clearTimeout(timer);};
  },[key,request]);
  return {...(result?.key===key ? result : {}),retry:()=>retry(value=>value+1)};
}
