// Standalone entry for the already-deployed merchCheckout function.
import { checkoutMerch } from '../../../base44/functions/resolveShopifyCartPermalink/checkoutMerch.ts';

Deno.serve(async request => checkoutMerch(request, await request.json().catch(() => ({}))));
