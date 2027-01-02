---
layout: shopify
app: kitstock
manual: true
title: "Kitstock guide – Sync bundle inventory in Shopify"
description: "How to set up a bundle, preview its stock, find the part that limits it, reuse parts for more sets, plan several bundles and share blank T-shirts between designs."
permalink: /kitstock/help/
theme: shopify
---

<section class="opening photo manual-top">
<div class="say">
<p class="lockup"><img src="/kitstock/icon.webp" alt="" width="52" height="52"><a href="/kitstock/">Kitstock</a></p>
<h1>How to use Kitstock</h1>
</div>
<picture class="view"><img src="/kitstock/guide.webp" width="2640" height="1000" alt="A shelf with soap, bottles of body wash, gift boxes and one last brush"></picture>
</section>

- [Set up a bundle](#set-up-a-bundle)
- [What changes during sync](#what-changes-during-sync)
- [Which part should I restock?](#which-part-should-i-restock)
- [Set up a similar bundle](#set-up-a-similar-bundle)
- [Set up gift sets that differ by one part](#set-up-gift-sets-that-differ-by-one-part)
- [Do I have enough parts for several bundles?](#do-i-have-enough-parts-for-several-bundles)
- [How can several Shopify T-shirt designs share blank inventory?](#how-can-several-shopify-t-shirt-designs-share-blank-inventory)
- [Email staff when a bundle stops syncing](#email-staff-when-a-bundle-stops-syncing)
- [If Kitstock pauses automatically](#if-kitstock-pauses-automatically)
- [Plans](#plans)
- [Good to know](#good-to-know)
- [Support](#support)

## Set up a bundle

Suppose you sell soap bars individually and in pairs. With ten bars at one location, you
can sell five pairs. Sell a single bar and nine are left, enough for four pairs. Kitstock
keeps both numbers right.

1. On **Bundles**, choose **Add a bundle**. Pick an existing product variant for the bundle.
   It keeps its SKU, images, price and sales channels. Kitstock leaves your storefront
   and checkout alone.
2. Choose **Add parts** and set how many of each go into one bundle. Several bundles can
   share a part. You can also include packaging you track in Shopify.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/bundle-phone.webp" width="720" height="402"><img src="/kitstock/bundle.webp" width="1360" height="412" loading="lazy" alt="The product picked as the bundle, and how many more bundles there is room for"></picture></figure>

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/parts-phone.webp" width="720" height="752"><img src="/kitstock/parts.webp" width="1360" height="982" loading="lazy" alt="The four parts of the bath gift set, each with how many go into one bundle"></picture></figure>

<ol start="3">
<li>Choose <strong>Save</strong> to preview stock at each location. Check <strong>Bundle after start</strong>. A missing
part can set the bundle’s available quantity to zero at that location. The bundle and all
its parts must share at least one stocking location.</li>
<li>Choose <strong>Start syncing</strong> when the figures look right. Kitstock checks the parts,
quantities and locations again. If they changed, review the new preview.</li>
</ol>

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/preview-phone.webp" width="720" height="1248"><img src="/kitstock/preview.webp" width="1360" height="716" loading="lazy" alt="The preview of the bath gift set: 14 at the warehouse and 5 at the shop after the start"></picture></figure>

**Bundles** then shows the bundle as **Syncing**, with its stock at each location.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/bundles-phone.webp" width="720" height="650"><img src="/kitstock/bundles.webp" width="1360" height="730" loading="lazy" alt="Three syncing bundles with their parts and their stock at each location"></picture></figure>

**Count sets you’ve already packed only if their parts are missing from your inventory totals.**
If your ten bars already include the contents of two packed pairs, select **Use component
quantities as they are**. Counting those pairs again would add four extra bars. If you have
ten loose bars plus two separately tracked pairs, choose **Add preassembled bundles to
component quantities**, which brings the total to fourteen. Review the change and tick the
confirmation box before starting.

Removing a bundle leaves its stock in Shopify. Kitstock remembers previous starts to prevent
double counting, but older removals may be missing from its history. Check the totals before
adding a bundle back.

## What changes during sync

- Selling a bundle takes its parts off your stock. Selling a part updates the bundles that use it.
- Restocking a bundle adds its parts back. A refund affects inventory only if you restock
  the items. A manual adjustment to bundle inventory also changes its parts.
- **Changes** shows recent inventory adjustments. Kitstock reads stock levels and doesn't
  identify individual orders.
- Pause sync to review quantities. When you resume, review the new preview for each bundle.
  Removing a bundle or uninstalling Kitstock leaves stock where it is.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/changes-phone.webp" width="720" height="908"><img src="/kitstock/changes.webp" width="1360" height="460" loading="lazy" alt="The latest changes: a gift set sold takes its parts with it, a brush sold lowers the gift set, and ten brushes restocked raise it by ten"></picture></figure>

## Which part should I restock?

On **Bundles**, choose **Stock breakdown** under a syncing bundle. For each location,
**Makes** shows how many whole bundles each part can supply. The lowest number sets
the limit. **For one more** shows which parts you need and how many.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/stock-phone.webp" width="720" height="882"><img src="/kitstock/stock.webp" width="1360" height="782" loading="lazy" alt="The bath gift set at the shop: three brushes limit it to three sets, and one more brush makes a fourth"></picture></figure>

Here the shop has enough soap for seven gift sets but only three brushes, so it can sell
three. One more brush makes a fourth.

Check the other bundles listed below the breakdown before ordering. If your shower sets
use the same soap, each one sold leaves less for the gift sets.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/shared-phone.webp" width="720" height="830"><img src="/kitstock/shared.webp" width="1360" height="584" loading="lazy" alt="Two other bundles that use the same body wash and soap"></picture></figure>

The breakdown uses the last quantities Kitstock saved. Recent sales may still be
syncing. If quantities are updating or unknown, check Shopify inventory before
restocking.

## Set up a similar bundle

To make a set of three from a pair, choose **Reuse parts** beside the pair on **Bundles**.
Pick the variant for the set of three and change the number of bars from two to three.
You can also add or remove parts. The original bundle keeps its recipe.

**Add a bundle** and **Reuse parts** show how many more bundles you can save.
With four saved on Free, the set of three uses your last slot. Check before picking
parts because leaving the page clears unsaved choices.

Saving opens a separate stock preview. Once both bundles sync, selling either one
reduces the stock of soap available to both.

## Set up gift sets that differ by one part

Suppose your bath gift set has two bars of clay soap, a brush, a body wash and a box.
You also sell it with sage or lavender soap.

1. Beside the clay set, choose **Reuse parts**, then **Set up related variants**.
2. Under **Which part changes?**, choose the clay soap.
3. Choose **Pick bundle variants** and select the sage and lavender gift sets from your
   existing Shopify variants.
4. Choose **Pick part** on each row and pick the matching soap. The quantities stay the
   same as in the clay set. Choose **Save for review**.
5. Preview and start each set separately. Saving alone leaves inventory unchanged.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/swap-phone.webp" width="720" height="498"><img src="/kitstock/swap.webp" width="1360" height="540" loading="lazy" alt="The clay soap chosen as the part that changes, and the parts every new set shares"></picture></figure>

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/related-phone.webp" width="720" height="1032"><img src="/kitstock/related.webp" width="1360" height="640" loading="lazy" alt="The sage and lavender gift sets, each with the soap of its color"></picture></figure>

You can add up to five sets at once. Each counts toward your plan. If a set needs
different quantities, use **Reuse parts** to set it up on its own.

## Do I have enough parts for several bundles?

Twenty bath gift sets need 40 bars of clay soap. Sixteen shower sets need another 16. With 48
in the warehouse, you can fill either request on its own, but you need eight more bars to
fill both.

On Pro, open **Plan a bundle mix** on **Bundles** when at least two bundles are syncing.
Choose one location, add up to five syncing bundles and enter how many of each you want
to pack.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/targets-phone.webp" width="720" height="942"><img src="/kitstock/targets.webp" width="1360" height="970" loading="lazy" alt="Twenty bath gift sets and sixteen shower sets to pack at the warehouse"></picture></figure>

Choose **Check saved stock** to see how many of each part you need and what’s short.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/kitstock/mix-phone.webp" width="720" height="940"><img src="/kitstock/mix.webp" width="1360" height="746" loading="lazy" alt="Both bundles together need 56 bars of soap. There are 48, so eight more are needed"></picture></figure>

Change a quantity to try another mix. **Refresh saved stock** uses the latest quantities
Kitstock has saved, which may lag recent sales. The planner leaves inventory unchanged,
reserves nothing and forgets your targets when you leave.

### Get an alert when a shared part runs low

Suppose your bundles need 14 brushes, and you stock them at one location. Install [Shopify Flow’s low-stock email template](https://shopify.com/admin/apps/flow/editor/templates/6078af13-af76-49e5-aeda-c9c1ee11eea1).

1. Open **Condition**. Change both 20s to **13**. Keep **Inventory quantity** less
   than or equal to 13 and **Inventory quantity prior** greater than 13.
2. Add an **AND** condition. Set **Product variant → SKU** equal to the brush’s unique SKU.
3. In **Send internal email**, enter a staff email address. Turn on the workflow.

A drop from 14 brushes to 13 triggers the alert. A further drop to 12 doesn’t.
Open **Stock breakdown** to see which bundles share the brush.

These quantities cover the whole store. If you stock the brush at several locations,
[check the inventory level for the location you want to monitor](https://help.shopify.com/en/manual/shopify-flow/reference/triggers/product-variant-inventory-quantity-changed).

## How can several Shopify T-shirt designs share blank inventory?

Suppose you print shirts to order and have 20 small white blanks at one location.
Three designs can use those same 20 shirts. After you sell one and Kitstock syncs,
each design shows 19 available. You have **19 shirts in total** across the three designs.

1. In Shopify, track each size and color of blank as a separate variant. Stock the
   blank and the designs at the same location and turn on **Track quantity** for each.
2. [Install Kitstock](https://apps.shopify.com/kitstock). Set up the first design’s
   small white variant as a bundle with one small white blank as its only part.
3. Choose **Save**. If Kitstock asks about the bundle’s own stock, choose
   **Use component quantities as they are**. Check the preview and choose **Start syncing**.
4. Choose **Reuse parts** beside the first design, then **Set up related variants**.
   Under **Which part changes?**, select the small white blank.
5. Choose **Pick bundle variants** and select up to five more variants. On each row,
   choose **Pick part** and select the blank for that size and color. You can pick
   the original blank again. Choose **Save for review**, then preview and start
   each variant separately.

Free covers five design variants. Three designs in two sizes use six bundles and
need Pro. After saving the first small shirt, you can set up the other two small
shirts and all three medium shirts in one batch.

**Keep printed returns separate.** Restocking a linked design adds a blank back to
the shared stock. Only do that if you can reuse the shirt for any of the designs.

## Email staff when a bundle stops syncing

Kitstock can stop syncing a bundle even if Shopify still shows stock. For example,
if someone deletes a brush used in three syncing gift sets, all three can stop.

On either plan, create a workflow in [Shopify Flow](https://apps.shopify.com/flow).
Choose Kitstock’s **Bundle inventory sync stopped** trigger and **Send internal email**.
Enter a staff address, add **Bundles stopped** to the message and review the workflow
before turning it on.

Each stock check can report how many bundles stopped because a component was deleted,
quantity tracking was turned off or location stock couldn’t be verified. Look for
**Stopped** in Kitstock. Check the parts and tracking, reconcile the stock at each
location and review a fresh preview before starting sync again.

The alert excludes edits, failed starts, pauses and plan changes. Inventory updates take
priority. If Kitstock runs out of API calls or Flow doesn’t respond, the alert can
be missed. Check Kitstock directly if stock looks wrong.

## If Kitstock pauses automatically

Open **Changes** and look for unconfirmed adjustments. Shopify may have processed a
change even if Kitstock never received confirmation. Check inventory history for the
bundle and its components at the affected location before making any corrections.
Reconcile sales and restocks during the pause, then choose **Resume** and review each
bundle before starting it again.

## Plans

Billed by Shopify.

- **Free** covers up to 5 bundles and includes the stock breakdown for each one.
- **Pro** covers up to 1,000 bundles and includes the bundle planner.
  It costs $7.99 a month or $79 a year, with a 7-day free trial.
  Your price stays the same for as long as you keep the plan. Cancel any time from the app.

A bundle can have up to 20 parts.

## Good to know

- The bundle and its parts need "Track quantity" on in Shopify. A bundle can't be a part of
  another bundle.
- Kitstock supports up to 250 stocked locations per item. If it can't verify all locations,
  it stops the affected bundle and asks you to check stock again.
- Starting a bundle can adjust up to 250 item and location pairs at once. For larger changes,
  reconcile preassembled units in Shopify first.
- Kitstock leaves product details, prices and orders as they are.
- Bundles made with Shopify Bundles work out their own stock, so they can't be added.
- The Changes page shows up to 200 recent entries from the last 30 days.

## Support

Write to [support@spikoulas.com](mailto:support@spikoulas.com) with your store's address
(`your-store.myshopify.com`) and, if it's about a bundle, its name.

[Privacy policy](/privacy/kitstock/)
