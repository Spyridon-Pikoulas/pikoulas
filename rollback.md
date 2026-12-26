---
layout: page
title: "Rollback Product Backup & Undo"
description: "Check saved Shopify products and collections before a bulk edit. Undo a price change, compare versions or recreate a deleted product from a backup."
permalink: /rollback/
theme: shopify
---

<div class="product" style="--c:#159f7c"><p class="crumb"><a href="/shopify/">Shopify apps</a></p><div class="title"><img class="icon" src="/media/rollback-icon.webp" width="128" height="128" alt=""><h1>Rollback</h1></div><p class="line">Back up products and collections. Undo a price change or restore a deleted product.</p><div class="foot"><span class="price">Free plan, paid from $5.99 a month</span><a class="buy" href="https://apps.shopify.com/rollback">Install on Shopify</a></div><p class="links"><a href="/privacy/rollback/">Privacy policy</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/rollback-1.webp" width="1280" height="720" alt="Rollback screenshot" loading="lazy"><img class="shot" src="/media/rollback-2.webp" width="1280" height="720" alt="Rollback screenshot" loading="lazy"><img class="shot" src="/media/rollback-3.webp" width="1280" height="720" alt="Rollback screenshot" loading="lazy"><img class="shot" src="/media/rollback-4.webp" width="1280" height="720" alt="Rollback screenshot" loading="lazy"><img class="shot" src="/media/rollback-5.webp" width="1280" height="720" alt="Rollback screenshot" loading="lazy"><img class="shot" src="/media/rollback-6.webp" width="1280" height="720" alt="Rollback screenshot" loading="lazy"></div>


Rollback backs up Shopify products and collections. If a bulk edit changes a price by mistake,
you can undo that price change and keep the new description.

## Before a bulk edit or CSV import

1. In Shopify **Products**, select up to 50 products. Open the **…** menu above the
   selection and choose **Check backups in Rollback** under **Apps**. You can also
   start on Rollback’s home page with **Check products**.
2. Check the names and number of products shown against the ones you plan to edit.
   For a larger selection, work in groups of 50 or fewer.
3. If a backup is missing or out of date, choose **Queue needed backups** when offered.
   Wait a minute and select **Check again**. If your plan is full, skipped products
   won’t be backed up until you have room.
4. Wait until every product shows **Update time matches** before editing. Open
   **History** to see saved versions. Check again if someone edits the products.

Rollback compares Shopify’s product titles and update times with its backup records.
A saved version can be older if the backed-up fields haven’t changed. The check can’t
verify every field or file. Rollback can’t recover an earlier price it never saved.

## Undo just the price

Suppose one edit changed the apron’s description and raised its price from $24 to $29.
Open the product in **Recent changes**. In **History**, find that edit and choose
**Revert** beside **Price**. The restored entry shows $29 → $24. The new description
stays in place. Use **Undo this edit** only if you want to reverse both changes.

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

## What you can recover

- **A deleted product.** Recreate it from a saved version with complete media and metafield
  lists. Rollback includes the saved variants and images it copied. Shopify assigns a new ID.
- **Many products and collections.** Pick a day and preview how many items would change.
  Rollback uses the last available version by the end of that day. It leaves items created later
  alone. Check the date and counts before you restore.

## What the backup covers

Backups start after installation. The app records changes as Shopify reports them
and checks the catalogue daily. Edits made close together can appear as one saved version.

Suppose a price stayed at $20 for six months and you changed it to $18 yesterday.
Even on Free, you can undo the edit if Rollback still has the $20 version.
Rollback keeps the last saved version from before your plan’s history window.
It can appear as **Starting version** or **First backup**, with its original save date.
Rollback can’t recover versions it already removed from history.

- **Inventory** stays at its current level for existing variants. Recreated variants use saved
  quantities for up to five locations that are still active. Stock changes alone don't create
  a new version.
- **Product data** includes up to 50 media items, 50 metafields and 50 manual collection links per
  product. Changes beyond those limits may go undetected. Videos and 3D models can't be
  re-uploaded from a backup.
- **Collections** can recover manual ordering. Rollback shows saved smart collection rules,
  but you'll need to rebuild those rules in Shopify.

If Rollback can't verify a media or metafield list, it stops restores that would replace that
list. You can still undo a price or SKU change on an existing variant. Older backups with
exactly 50 entries can trigger this warning because they don't record whether more entries existed.

## Plans

Shopify handles billing. Paid plans include a 7-day free trial. Your price stays the same for
as long as you keep the plan. Change or cancel any time from the app.

| Plan | Price | Products | History kept |
|------|-------|----------|--------------|
| Free | $0 | 50 | 14 days |
| Starter | $5.99 a month or $59 a year | 1,000 | 90 days |
| Growth | $10.99 a month or $109 a year | 10,000 | 1 year |
| Scale | $19.99 a month or $199 a year | 50,000 | 1 year |

If you have more products than your plan covers, some products will be missing from the backup.

## Support

Write to [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) with your store's address
(`your-store.myshopify.com`).

[Privacy policy](/privacy/rollback/)
