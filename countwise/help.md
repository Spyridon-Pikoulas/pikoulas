---
layout: shopify
app: countwise
manual: true
title: "Countwise guide – Count Shopify inventory by barcode"
description: "How to start a count, scan with several phones or a barcode scanner, count by name, review the differences, apply them to Shopify and export the results."
permalink: /countwise/help/
theme: shopify
---

<section class="opening photo manual-top">
<div class="say">
<p class="lockup"><img src="/countwise/icon.webp" alt="" width="52" height="52"><a href="/countwise/">Countwise</a></p>
<h1>How to use Countwise</h1>
</div>
<picture class="view"><img src="/countwise/guide.webp" width="2640" height="1000" alt="Folded wool throws on wooden shelves"></picture>
</section>

- [Start a count](#start-a-count)
- [Count Shopify inventory with several phones](#count-shopify-inventory-with-several-phones)
- [Review and finish](#review-and-finish)
- [What changes in Shopify](#what-changes-in-shopify)
- [What if a scan fails?](#what-if-a-scan-fails)
- [What if my list is too large for Free?](#what-if-my-list-is-too-large-for-free)
- [Count products selected in Shopify](#count-products-selected-in-shopify)
- [What is the counted stock worth?](#what-is-the-counted-stock-worth)
- [Export individual items on Pro](#export-individual-items-on-pro)
- [Email staff about stock reductions](#email-staff-about-stock-reductions)
- [Can my team count stock without Shopify logins?](#can-my-team-count-stock-without-shopify-logins)
- [How do I replace Stocky for monthly barcode counts?](#how-do-i-replace-stocky-for-monthly-barcode-counts)
- [Plans and selection limits](#plans-and-selection-limits)
- [Support](#support)

## Start a count

Choose **New count** and check the location. Pick what to count.

- **Scanned items only** starts empty. Scan a unique barcode or type a unique SKU to
  add a variant. **Count every unit of that variant at the location**, including other
  shelves and the stockroom. Unscanned variants stay unchanged. Undoing the last scan
  of a variant removes it from the count and frees its slot.
- **Every product**, **Vendor**, **Product type** and **Tag** start with a list. Choose
  one of these if you need to find items by name or check what you missed. Scanning
  a tracked variant outside the list adds it to the count.

If Shopify gives no stock level for a variant, the count leaves it out, names it under
**left out** and doesn't change its stock. If Shopify stops answering while the list is
read, choose **Continue this count**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/countwise/setup-phone.webp" width="720" height="700"><img src="/countwise/setup.webp" width="1360" height="732" loading="lazy" alt="A new count with its name, its location and what to count"></picture></figure>

Scan again to add one more unit, or enter a quantity for a box. Check the item name
and total after each scan. Use **Latest scans** to undo a mistake.

For missing or shared codes, choose **Count by name** in Shopify admin. Search the
original list and check the inventory item number if two variants look alike.
Choose **Select**, enter **Units to add** and choose **Add units**. If you've already
counted three and find two more, enter two.

## Count Shopify inventory with several phones

1. Start one count for the location. Give each person a different area, including
   the stockroom, so nobody counts the same shelf twice.
2. Choose **Scan with a phone**. Have each teammate scan the same QR code and check
   the count number and location. Keep the link private. Anyone with it can add scans
   to the open count without signing in to Shopify.
3. On each phone, tap **Start the camera** and allow camera access. For a box of
   six identical mugs, set **Quantity** to 6 before scanning one barcode. If a
   teammate finds two more mugs elsewhere, they add 2. The count now includes 8.
4. Wait for **Sending** to clear and check for warnings on every phone. Check
   the item name and quantity against what you scanned.
5. In Shopify admin, open **Countwise → Counts**. Choose the number shown on the
   phones, even if several counts have the same name. Check the combined tally
   and choose **Review count**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/countwise/code-phone.webp" width="720" height="946"><img src="/countwise/code.webp" width="1360" height="508" loading="lazy" alt="The count’s QR code for phones"></picture></figure>

<figure class="shown"><img src="/countwise/phone.webp" width="1600" height="1280" loading="lazy" alt="A phone that has just scanned the barcode of a wool throw, with a green frame around the camera"></figure>

## Review and finish

Ask everyone to finish scanning, then choose **Review count** beside the tally.
Check the location and the units to add or remove. The totals cover every page.
For a product list, check the uncounted variants too.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/countwise/review-phone.webp" width="720" height="866"><img src="/countwise/review.webp" width="1360" height="584" loading="lazy" alt="Five products whose count differs from the stock on hand, with the difference in units and at cost"></picture></figure>

Choose **Back to counting** to correct a mistake. A scan or undo on any device
means you need to review the count again.

Choose **Apply to inventory** to make the adjustments. If all counted quantities
match and you're leaving uncounted items alone, choose **Finish count without
changes**. Countwise saves the count in your history and leaves stock unchanged.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/countwise/confirm-phone.webp" width="720" height="724"><img src="/countwise/confirm.webp" width="1360" height="674" loading="lazy" alt="The last step of a count: what will be added and removed, with the buttons Apply to inventory and Back to counting"></picture></figure>

## What changes in Shopify

Suppose Shopify shows ten mugs on hand when you first count them, and you count eight.
Countwise applies a correction of minus two. If a mug sells after you count it, that sale
still reduces available stock. Undoing every scan of a product resets its starting figure
for the next scan.

**Leave uncounted items unchanged for a partial count.** Only select **Set the variants
not counted to 0** after checking every shelf for the products in your selection.
Countwise skips items it can't safely set to zero, including changed quantities and
stock reserved for orders. Check the skipped items after applying.

A positive count for an item that isn't stocked at the location can activate it there.
If an update stops midway, check what was applied before retrying. If Countwise can no
longer confirm an earlier adjustment, check the stock in Shopify and recount affected items.
Shopify shows adjustments as cycle counts.

## What if a scan fails?

The frame around the camera shows what happened to each scan. **Gray** means the
barcode was detected but isn't saved yet. **Green** means the scan is saved, and
**Last saved** shows the item and its total. Phones that support it also vibrate.
**Red** means the scan was rejected or couldn't be confirmed. Read the notice below
the camera to see which.

On a phone or in Shopify admin, a failed scan or undo stays visible in that tab
even after the next scan succeeds. Check the notices before leaving or reloading
the page. Other devices can’t see them.

**Unconfirmed** means the change may already be saved. Check **Latest scans**
and the variant’s total in Countwise before trying again. Countwise won’t retry
automatically. **Dismiss** clears the notice without changing the count.

## What if my list is too large for Free?

If Countwise finds more than 100 tracked variants, it stops building the list.
Nothing has been counted and your inventory hasn’t changed.

- **Choose a smaller list** to count one vendor, product type or tag at a time.
  You can still review missed items in each list. Avoid counting the same product
  twice if your tags overlap.
- **Start with scanned items only** for a spot check. Without a starting list,
  Countwise can’t tell you which items you missed.
- **Review Pro plans** to keep the selection together. After approving the plan
  in Shopify, choose **Reopen setup**. Check the location and selection, then choose
  **Start counting**. Countwise builds a fresh list. The initial selection must
  have fewer than 25,000 variants, including those without inventory tracking.

## Count products selected in Shopify

In Shopify **Products**, select up to 50 products. Open the **…** menu above the
selection and choose **Count in Countwise** under **Apps**. Check the names and
location, then choose **Start counting**. Opening the selection doesn’t change inventory.

Countwise lists every tracked variant of those products so you can spot missed sizes
at review. Scans of other products won’t enter this count. Count each variant across
the whole location, including the stockroom.

Ten shirts with twelve tracked sizes and colors each make 120 variants. To stay
within Free’s 100-variant limit, select fewer shirts in Shopify Products.

## What is the counted stock worth?

On Pro, open **Review count** or a finished count and look for **Counted stock at saved cost**.
Choose **Export cost summary CSV** to download the totals.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/countwise/worth-phone.webp" width="720" height="1406"><img src="/countwise/worth.webp" width="1360" height="618" loading="lazy" alt="Counted stock at saved cost, with the units and the value over and under"></picture></figure>

Suppose you expected 30 dotted notebooks and 26 lined ones. You count 28 of each.
At 3.20 per notebook, the 56 you counted are worth 179.20 at cost. The net difference
is zero, but **Under** shows 6.40 for the missing dotted notebooks and **Over** shows
6.40 for the extra lined ones.

Countwise uses the unit cost saved when each variant joined the count. Subtotals
exclude units without a cost. If any difference lacks a cost, the net amount stays blank.
The summary includes counted items even if Shopify skipped an adjustment. It excludes
uncounted items, including any you chose to set to zero.

## Export individual items on Pro

Finish scanning on all devices, open the count and choose **Export CSV**. Keep the
page open until the download starts. If someone changes the count during export,
refresh the page and export again.

Import **SKU** and **Barcode** as text in your spreadsheet to keep leading zeros.
Use **Inventory item ID** to tell similar variants apart. A blank **Counted** cell
means nobody counted that variant. Its on-hand figure comes from the original list.
For counted variants, **Difference** compares the count with stock at the first scan.
Check **Skipped reason** before using the file to reconcile stock. An uncounted
variant stays blank in the CSV even if you chose to set its stock to zero.

You can remove finished counts from your history.

## Email staff about stock reductions

On either plan, open [Shopify Flow](https://apps.shopify.com/flow), create a workflow
and select Countwise’s **Count reduced inventory** trigger. Add **Send internal email**.
Enter a staff address and insert the count number, units removed, units added and
skipped variants. Review the workflow before turning it on.

For example, Countwise removes eight blue mugs and adds eight green mugs. The total
stays the same, but the trigger still runs. To flag only counts with both increases
and decreases, add a condition that **Units added** is not equal to `0` before the email.

Find the count number in **Counts** to check the adjustments and skipped variants.
Removals include uncounted items you chose to set to zero. The trigger runs only
after a count finishes applying. Delivery can fail, so check Countwise directly
if you’re waiting for a result.

## Can my team count stock without Shopify logins?

Yes. For a year-end stocktake, one trusted helper can scan the shop floor while another
scans the stockroom. Both use the same private QR code on their phones. You review
the combined tally in Shopify admin. [Countwise Free](https://apps.shopify.com/countwise)
covers up to 100 tracked variants at your primary location.

Countwise doesn’t identify individual helpers. If you need to see who entered each
quantity or exclude a product for a recount before approval, consider
[Shopify’s built-in stock counts](https://help.shopify.com/en/manual/inventory-and-locations/inventory-counts/performing-and-reviewing-counts).

## How do I replace Stocky for monthly barcode counts?

[Shopify retired Stocky](https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky)
on August 31, 2026. Countwise covers the stocktake. It doesn’t import Stocky history
or manage purchase orders.

Start a fresh count for each location each month. Name it **January – Main Street**,
for example, and share that count’s QR code only with staff at Main Street. Check
the location and review the combined tally in Shopify admin before applying changes.
Use Pro to count at locations other than your primary one.

## Plans and selection limits

- **Free** covers up to 100 tracked variants per count at your primary location.
- **Pro** lets you choose a location, see counted stock and differences at cost and export
  CSV files. It costs $11.99 a month or $119 a year with a 7-day free trial. Shopify
  handles billing. Cancel any time in the app.

An initial list must have fewer than 25,000 variants, including those without inventory
tracking. For a larger catalog, use **Scanned items only** or split the list by vendor,
product type or tag. The form shows up to 50 locations and 250 options for each filter.
Only tracked variants enter the count. Pro holds up to 50,000 tracked variants
including products added by scanning.

## Support

Write to [support@spikoulas.com](mailto:support@spikoulas.com) with your store's address
(`your-store.myshopify.com`) and, if it's about a count, its number.

[Privacy policy](/privacy/countwise/)
