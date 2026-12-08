function shopifyClientSecrets() {
  const names = [
    'SHOPIFY_CLIENT_SECRET',
    'SHOPIFY_API_SECRET_KEY',
    'SHOPIFY_API_SECRET',
    'SHOPIFY_APP_SECRET',
    'SHOPIFY_SHARED_SECRET',
  ];
  const seen = new Set<string>();
  return names.flatMap((name) => {
    const value = Deno.env.get(name) || '';
    if (!value || seen.has(value)) return [];
    seen.add(value);
    return [{ name, value }];
  });
}

async function shopifyAccessToken(storeHost: string) {
  const clientId = Deno.env.get('SHOPIFY_CLIENT_ID') || '';
  const clientSecrets = shopifyClientSecrets();
  if (clientId && clientSecrets.length > 0) {
    let lastStatus = 400;
    for (const candidate of clientSecrets) {
      const response = await fetch(`https://${storeHost}/admin/oauth/access_token`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: candidate.value,
          grant_type: 'client_credentials',
        }),
      });
      lastStatus = response.status;
      if (!response.ok) continue;
      const payload = await response.json().catch(() => ({}));
      if (!payload?.access_token) continue;
      return {
        ok: true,
        token: String(payload.access_token),
        authFlow: 'client_credentials',
        credentialSource: candidate.name,
      } as const;
    }
    return { ok: false, status: lastStatus, error: 'shopify_client_credentials_exchange_failed' } as const;
  }

  const staticToken = Deno.env.get('SHOPIFY_API_TOKEN') || '';
  if (staticToken) return { ok: true, token: staticToken, authFlow: 'legacy_static_token', credentialSource: null } as const;
  return { ok: false, status: 500, error: 'shopify_credentials_not_configured' } as const;
}

export async function merchShopifyClient() {
    const host = (Deno.env.get('SHOPIFY_STORE_URL') || '').trim().replace(/^https?:\/\//,'').replace(/\/$/,'');
    if (!['nuvira-juice-company.myshopify.com','j01hk0-yw.myshopify.com'].includes(host)) throw Error('Unverified Shopify store');
    const auth = await shopifyAccessToken(host);
    if (!auth.ok) throw Error('Shopify authentication unavailable');
    const graphql = async (query,variables) => {
      const response = await fetch(`https://${host}/admin/api/2026-07/graphql.json`, {
        method:'POST', headers:{'Content-Type':'application/json','X-Shopify-Access-Token':auth.token},
        body:JSON.stringify({query,variables}),signal:AbortSignal.timeout(10000)
      });
      if (!response.ok) throw Error('Shopify HTTP '+response.status);
      const payload = await response.json();
      if (payload.errors?.length) {
        const error = payload.errors[0];
        throw Error('Shopify '+(error.extensions?.code || 'query error')+' at '+(error.path || []).join('.'));
      }
      return payload.data;
    };
    return graphql;
}
