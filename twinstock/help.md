---
layout: shopify
app: twinstock
manual: true
title: "Twinstock guide – Link Shopify stores and sync their stock"
description: "How to link two Shopify stores, compare their stock before syncing, follow the changes, settle a SKU that differs, pause for a stock count and add another store."
permalink: /twinstock/help/
theme: shopify
---

<section class="opening photo manual-top">
<div class="say">
<p class="lockup"><img src="/twinstock/icon.webp" alt="" width="52" height="52"><a href="/twinstock/">Twinstock</a></p>
<h1>How to use Twinstock</h1>
</div>
<picture class="view"><img src="/twinstock/guide.webp" width="2640" height="1000" alt="One mug in a small box beside a carton of six"></picture>
</section>

- [Connect two stores](#connect-two-stores)
- [Check the starting stock](#check-the-starting-stock)
- [After setup](#after-setup)
- [If a SKU needs a starting quantity](#if-a-sku-needs-a-starting-quantity)
- [Pause and resume](#pause-and-resume)
- [If Twinstock pauses automatically](#if-twinstock-pauses-automatically)
- [Add or unlink a store](#add-or-unlink-a-store)
- [Plans](#plans)
- [Support](#support)

Suppose your retail and wholesale stores share ten mugs. A customer buys two in retail, and
eight are left to sell across both stores. Twinstock matches products by SKU, so give stock
you keep apart a SKU of its own.

## Connect two stores

Only exchange codes with stores you trust to update your stock. Linked stores see
each other’s store and selected location names, plus titles, SKUs and stock for shared
products. **Any linked store can start syncing** and replace quantities for shared
SKUs without separate approval from the others.

Joining is free and leaves stock unchanged. If you need Pro, one subscription covers the link.

1. [Install Twinstock](https://apps.shopify.com/twinstock-1) in your first store and
   choose **Start a link**. You can check your SKUs before installing in a second store.
2. Check the location, the number of SKUs ready to compare and up to three examples
   with available stock. To switch locations, choose one under **This store** and
   select **Save location**. Fix missing or duplicate SKUs in Shopify Products, then
   choose **Check SKUs again**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/ready-phone.webp" width="720" height="990"><img src="/twinstock/ready.webp" width="1360" height="546" loading="lazy" alt="Ten SKUs ready to compare in the first store, with three examples and their stock"></picture></figure>

<ol start="3">
<li>Choose <strong>Copy code</strong>. The code works once.</li>
</ol>

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/code-phone.webp" width="720" height="878"><img src="/twinstock/code.webp" width="1360" height="700" loading="lazy" alt="The code for the other store, and what to do with it there"></picture></figure>

<ol start="4">
<li>Open or install Twinstock in your second store. Confirm who sent the code, then
paste it under <strong>Your second store</strong>.</li>
<li>Check <strong>Location to share</strong>. If you have several locations, choose the one that
holds the shared stock. Select <strong>Join</strong>. Twinstock reads both stores again to
find shared SKUs.</li>
</ol>

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/join-phone.webp" width="720" height="926"><img src="/twinstock/join.webp" width="1360" height="872" loading="lazy" alt="The code pasted in the second store, and the location whose stock it shares"></picture></figure>

If you started separate links by mistake, keep the first store’s code. In the second store,
check that only that store is listed, then choose **Unlink this store** and join with the
first code.

## Check the starting stock

**Linked stores** shows how many variants Twinstock found at each location, how many only one
store has, and how many SKUs are used twice. A SKU used twice at a location can’t be matched there.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/linked-phone.webp" width="720" height="836"><img src="/twinstock/linked.webp" width="1360" height="378" loading="lazy" alt="Two linked stores, each with its location and how many variants are stocked there"></picture></figure>

**Before syncing starts** lists the shared SKUs whose quantities differ. Choose
**Review all shared SKUs** to see the rest.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/compare-phone.webp" width="720" height="1552"><img src="/twinstock/compare.webp" width="1360" height="1092" loading="lazy" alt="Three of eight shared SKUs differ. Syncing starts from the first store’s figures"></picture></figure>

If a match is missing, check that both variants track inventory at the chosen locations and
have the same SKU. Twinstock ignores capitalization and spaces at the beginning and end.
After correcting your products, choose **Refresh stock**.

**Starting sync can replace existing quantities.** Here the retail store shows ten mugs
and wholesale shows six, so choosing retail under **Start from the figures of** sets both to ten.
Check the actual stock first. Twinstock never adds the two quantities together. With three or
more stores, a match missing from the starting store waits for you to choose a quantity.

Choose **Start syncing** when the comparison is correct. Twinstock checks stock again.
If a change interrupts setup, review the new comparison. Earlier updates may already have
reached some stores.

## After setup

Sales, restocks and manual inventory adjustments in a linked location change stock in
the others. A refund affects stock only when items return to inventory. Products, prices and
orders stay separate.

**Stores** shows the latest changes, and **Changes** has them all for up to 30 days: the store
a change came from, and what Twinstock did in the others.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/changes-phone.webp" width="720" height="778"><img src="/twinstock/changes.webp" width="1360" height="302" loading="lazy" alt="The latest changes: two mugs sold in the shop, 24 cups restocked, and twelve bowls sold in the wholesale store"></picture></figure>

On **SKUs**, search by SKU or product, or choose **Differing** to see only the SKUs whose
quantities don’t match.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/skus-phone.webp" width="720" height="1124"><img src="/twinstock/skus.webp" width="1360" height="934" loading="lazy" alt="The shared SKUs with the same stock in both stores, all synced"></picture></figure>

### What if both stores sell at once?

Suppose you have ten mugs. Retail sells one while wholesale sells two. Once both
sales sync, each store shows seven available. Updates take time, so two customers
can still buy the last mug before the other store’s stock changes.

## If a SKU needs a starting quantity

A product you add to a second store with no stock takes the quantity the linked store has. If
it already has stock and the numbers differ, Twinstock waits for you to choose.

On **SKUs**, choose **Not synced**. Then choose **Keep** beside the right number, and every linked
store gets it.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/held-phone.webp" width="720" height="884"><img src="/twinstock/held.webp" width="1360" height="670" loading="lazy" alt="A tea towel with 35 in one store and 50 in the other, and a button to keep either"></picture></figure>

### If a SKU says “No stock figure”

Shopify sometimes doesn’t say how much stock a store has for a product. Twinstock doesn’t take
that for zero. It keeps the last known figure, leaves the stock in your stores as it is and tries
again. Once Shopify gives a figure, sales made in the meantime are passed on.

## Pause and resume

Choose **Pause syncing** on **Stores** before a stock count, for example. Each store then
keeps its own quantities, and sales in one no longer reach the others.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/twinstock/resume-phone.webp" width="720" height="278"><img src="/twinstock/resume.webp" width="1360" height="280" loading="lazy" alt="The Resume button, with a note that resuming compares the stores again"></picture></figure>

Reconcile the sales made in the meantime and correct the stock in each store. Then choose
**Resume** to compare the stores again, check the starting store and quantities, and start syncing.

## If Twinstock pauses automatically

Open **Changes** and look for unconfirmed adjustments. A store may have received an
update even if Shopify’s reply never arrived. Check the SKU’s inventory history in each
store before making any corrections. Reconcile any sales and restocks during the pause.
Choose **Resume** to compare locations again, then check the starting store and quantities.

## Add or unlink a store

With Pro you can link up to five stores. Choose **Make a code to link another store** on
**Stores** and join with it in the next one. That stops syncing for all the linked stores until you
review the comparison and start again.

**Unlink this store** takes a store out of the link. Stock stays as it is in every store.

## Plans

Shopify handles billing. Plans cover shared SKUs in SKU order, with one location per store.

- **Free** covers two stores and up to 100 shared SKUs.
- **Pro** covers up to five stores and 10,000 shared SKUs for $11.99 a month or $119 a year
  with a 7-day free trial. One subscription covers all stores on the same link. Your price
  stays the same while you keep the plan. Cancel any time in the app.

## Support

Write to [support@spikoulas.com](mailto:support@spikoulas.com) with your stores’ addresses
(`your-store.myshopify.com`) and, if it’s about a product, its SKU.

[Privacy policy](/privacy/twinstock/)
