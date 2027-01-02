---
layout: shopify
app: rollback
manual: true
title: "Rollback guide – Back up and restore Shopify products"
description: "How to check backups before a bulk edit, undo just a price, restore a deleted Shopify product, return to an earlier day and get an alert when a price drops by half."
permalink: /rollback/help/
theme: shopify
---

<section class="opening photo manual-top">
<div class="say">
<p class="lockup"><img src="/rollback/icon.webp" alt="" width="52" height="52"><a href="/rollback/">Rollback</a></p>
<h1>How to use Rollback</h1>
</div>
<picture class="view"><img src="/rollback/guide.webp" width="2640" height="1000" alt="Olive suede loafers with a blank price tag on linen"></picture>
</section>

- [The first backup](#the-first-backup)
- [Before a bulk edit or CSV import](#before-a-bulk-edit-or-csv-import)
- [Find what changed](#find-what-changed)
- [Undo just the price](#undo-just-the-price)
- [Restore a deleted product](#what-you-can-recover)
- [Go back to an earlier day](#go-back-to-an-earlier-day)
- [Get an alert when a price drops by half](#get-an-alert-when-a-price-drops-by-half)
- [What the backup covers](#what-the-backup-covers)
- [Plans](#plans)
- [Support](#support)

Rollback saves your Shopify products and collections each time they change. You can put back a
single field, a whole edit, a deleted product or everything as it was at the end of a day.

## The first backup

It starts when you install Rollback, and you can follow it on the app’s home page. From then on,
Rollback saves changes as Shopify reports them and checks all your products and collections once a
day. It can’t recover anything from before the first backup.

## Before a bulk edit or CSV import

1. In Shopify **Products**, select up to 50 products. Open the **…** menu above the
   selection and choose **Check backups in Rollback** under **Apps**. You can also
   start on Rollback’s home page with **Check products**.
2. Check the names and number of products shown against the ones you plan to edit.
   For a larger selection, work in groups of 50 or fewer.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/rollback/missing-phone.webp" width="720" height="834"><img src="/rollback/missing.webp" width="1360" height="384" loading="lazy" alt="Two products whose update times match and one with no backup"></picture></figure>

<ol start="3">
<li>If a backup is missing or out of date, choose <strong>Queue needed backups</strong> when offered.
Wait a minute and select <strong>Check again</strong>. If your plan is full, skipped products
won’t be backed up until you have room.</li>
<li>Wait until every product shows <strong>Update time matches</strong> before editing. Open
<strong>History</strong> to see saved versions. Check again if someone edits the products.</li>
</ol>

Rollback compares Shopify’s product titles and update times with its backup records.
A saved version can be older if the backed-up fields haven’t changed. The check can’t
verify every field or file.

## Find what changed

**Recent changes** on the home page lists the latest edits to your products and collections, with
what changed and when. Choose one to open its history. Older items are under **Products** and
**Collections**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/rollback/changes-phone.webp" width="720" height="754"><img src="/rollback/changes.webp" width="1360" height="638" loading="lazy" alt="Recent changes: a deleted product, a reordered collection and several price changes"></picture></figure>

Edits made close together can appear as one saved version.

## Undo just the price

Suppose one edit gave the loafers a better description and changed their price from $120 to $12.
In **History**, find that edit and choose **Revert** beside **Price**. Use **Undo this edit** only
if you want to reverse both changes.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/rollback/edited-phone.webp" width="720" height="748"><img src="/rollback/edited.webp" width="1360" height="734" loading="lazy" alt="The history of the loafers: an edit to the description and the price, and the first backup"></picture></figure>

The price goes back to $120 and the new description stays. The history shows the restore as a
change of its own, so you can undo that too.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/rollback/undone-phone.webp" width="720" height="278"><img src="/rollback/undone.webp" width="1360" height="274" loading="lazy" alt="The restored price, from 12 back to 120"></picture></figure>

To bring back everything about a product as it was, choose **Restore this version** on an older one.

## Restore a deleted product {#what-you-can-recover}

1. Open **Products** in Rollback and choose **Deleted**.
2. Choose the product, then **Restore the last version**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/rollback/restore-phone.webp" width="720" height="164"><img src="/rollback/restore.webp" width="1360" height="168" loading="lazy" alt="A product deleted on December 15, with the button to restore its last version"></picture></figure>

Rollback creates the product again with its saved variants and the images it copied. Shopify assigns
a new ID, so an app or a link that uses the old ID won’t find it.

## Go back to an earlier day

This puts back many products and collections at once.

1. Open **Restore catalog**, pick a day and choose **See what would change**.
2. Check the date and how many items would go back. Rollback uses the last version saved by the end
   of that day. It leaves items created later alone.
3. Confirm the date and choose **Restore**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/rollback/day-phone.webp" width="720" height="838"><img src="/rollback/day.webp" width="1360" height="784" loading="lazy" alt="Going back to December 14: three changed products, a deleted one and a collection"></picture></figure>

The page shows how many are done, and names any that couldn’t be restored.

## Get an alert when a price drops by half

On any plan, open [Shopify Flow](https://apps.shopify.com/flow) and create a workflow.
Choose Rollback’s **Variant price dropped by 50% or more** trigger. Add **Send internal email**,
enter a staff email address and insert the product number, variant number, previous price
and new price as variables. Review the workflow and turn it on.

If one variant drops from $24 to $12 and another from $20 to $5 in the same saved version,
the alert reports the larger percentage drop, from $20 to $5. Check the current prices
and the product’s history before undoing an edit. The alert never changes a price.

Rollback compares base prices after the first backup of each variant. Versions marked
as restores are excluded. Alerts can arrive late or be missed, including when several
edits happen between backups.

## What the backup covers

Suppose a price stayed at $20 for six months and you changed it to $18 yesterday.
Even on Free, you can undo the edit if Rollback still has the $20 version.
Rollback keeps the last saved version from before your plan’s history window.
It can appear as **Starting version** or **First backup**, with its original save date.
Rollback can’t recover versions it already removed from history.

- **Inventory** stays at its current level for existing variants. Recreated variants use saved
  quantities for up to five locations that are still active. Stock changes alone don’t create
  a new version.
- **Product data** includes up to 50 media items, 50 metafields and 50 manual collection links per
  product. Changes beyond those limits may go undetected. Videos and 3D models can’t be
  re-uploaded from a backup.
- **Collections** can recover manual ordering. Rollback shows saved smart collection rules,
  but you’ll need to rebuild those rules in Shopify.

A product can be recreated only from a version whose media and metafield lists are complete.
If Rollback can’t verify one of these lists, it stops restores that would replace that
list. You can still undo a price or SKU change on an existing variant. Older backups with
exactly 50 entries can trigger this warning because they don’t record whether more entries existed.

## Plans

- **Free** covers 50 products and keeps 14 days of changes.
- **Starter** covers 1,000 products and keeps 90 days, for $5.99 monthly or $59 yearly.
- **Growth** covers 10,000 products and keeps a year, for $10.99 monthly or $109 yearly.
- **Scale** covers 50,000 products and keeps a year, for $19.99 monthly or $199 yearly.

Shopify bills you after a 7-day free trial. Your price stays the same while subscribed. Change or
cancel any time in the app. If you have more products than your plan covers, some will be missing
from the backup.

## Support

Write to [support@spikoulas.com](mailto:support@spikoulas.com) with your store’s address
(`your-store.myshopify.com`).

[Privacy policy](/privacy/rollback/)
