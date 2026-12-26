---
layout: page
title: "Stockfeed – Update Shopify inventory from a supplier CSV"
description: "Update Shopify inventory by SKU from a supplier CSV link or Google Sheets. Preview changes and schedule daily updates without overwriting product titles."
permalink: /stockfeed/
theme: shopify
---

<div class="product" style="--c:#ef980b"><p class="crumb"><a href="/shopify/">Shopify apps</a></p><div class="title"><img class="icon" src="/media/stockfeed-icon.webp" width="128" height="128" alt=""><h1>Stockfeed</h1></div><p class="line">Sync inventory by SKU from supplier CSV files or Google Sheets. Preview stock and price changes.</p><div class="foot"><span class="price">Free plan, paid from $11.99 a month</span><a class="buy" href="https://apps.shopify.com/stockfeed">Install on Shopify</a></div><p class="links"><a href="/privacy/stockfeed/">Privacy policy</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/stockfeed-1.webp" width="1280" height="720" alt="Stockfeed screenshot" loading="lazy"><img class="shot" src="/media/stockfeed-2.webp" width="1280" height="720" alt="Stockfeed screenshot" loading="lazy"><img class="shot" src="/media/stockfeed-3.webp" width="1280" height="720" alt="Stockfeed screenshot" loading="lazy"><img class="shot" src="/media/stockfeed-4.webp" width="1280" height="720" alt="Stockfeed screenshot" loading="lazy"></div>


Stockfeed updates existing Shopify variants by SKU from a supplier CSV, text file,
shared Google Sheet or Dropbox link. Each run sets available stock at one location.
For example, if the file says 12 and your safety buffer is two, Stockfeed sets stock
to 10. Orders reduce that quantity until the next run reads the supplier's figure again.

## Will a supplier CSV overwrite my product titles?

No. If the supplier calls SKU **MUG-01** “White mug” and your store calls it
“Porcelain coffee cup”, your title stays. Leave price updates off to change stock alone.

## Set up a supplier feed

Choose **Add a feed** and paste a download link that works without signing in.
The first line should name the columns. Use one row per SKU and keep the file
under 30 MB.

1. Choose the location, then **Save and read the file**. A new feed starts paused.
2. Check the suggested columns. If there are several possible matches, choose the
   column that matches your Shopify SKUs and the quantity available to sell.
   To limit updates to one supplier, enter the vendor name as it appears in Shopify.
   Save your choices before previewing.
3. Choose **Preview**. Check how many different file SKUs matched, how many Shopify
   variants they matched and the first 200 proposed changes. Variants need tracking
   and stock set up at the chosen location for inventory updates.

### What if my supplier emails a CSV?

Stockfeed can’t read email attachments. For scheduled updates, you can send your
supplier this request.

> Could you provide a direct HTTPS download link for a CSV with just our Shopify
> SKUs and the quantities available to sell? Please keep the link the same when
> you update the file. It needs to work without signing in.

Keep the link private. If the supplier requires a login, don’t put credentials in
the address or share the file without permission.

### What if I only have a spreadsheet?

Use Google Sheets only if you can share the SKUs and quantities with anyone who has
the link. Create a **new spreadsheet** for these two columns. Anyone with the link
can see the whole file, [including data on hidden tabs](https://support.google.com/docs/answer/1218656?hl=en).

1. Put `SKU` in A1 and `Stock` in B1. Set column A to **Plain text** before entering
   SKUs so that `00124` keeps both leading zeros. Enter one row per SKU with the
   number available to sell. For example, enter `00124` in A2 and `12` in B2.
2. In [Share](https://support.google.com/drive/answer/2494822?hl=en), set **General access**
   to **Anyone with the link** and **Viewer**. Allow downloads and choose **Copy link**.
3. Add a feed or pause the existing schedule before switching files. Paste the link
   into **File address**. Choose the location, leave missing products unchanged and
   turn off price updates. Save, check both columns and choose **Preview**.
4. For a one-time update, check the matches and choose **Make these changes**.
   Stockfeed reads the spreadsheet again. After the run finishes, you can restrict
   access again. Leave scheduling off unless the file stays current and accessible.

### How can one SKU match two variants?

Suppose your file lists **MUG-01** and **MUG-2**. Two Shopify variants use **MUG-01**
and a third uses **MUG-02**. The preview shows **one of two file SKUs matched**
and **two matching variants**. Both variants with **MUG-01** can receive the same
stock figure. The extra zero in **MUG-02** prevents a match with **MUG-2**.
If you chose **Set their stock to 0** for missing products, Stockfeed could
set **MUG-02** to zero.

Check leading zeros, punctuation and the vendor filter. If two variants should
have different stock, give them different SKUs in Shopify and the file. Preview
again before updating. An unmatched SKU can be expected when you sell only part
of a supplier’s catalogue.

### Which stock column should I choose?

In this [sample CSV](https://stockfeed.rollback.workers.dev/sample/available-stock.csv),
the shop uses **NW-201** as its SKU. The supplier has 250 units on the way and 12 ready
to sell. Choose **Shopify SKU** and **Qty Available**. With no safety buffer, that
means 12 for NW-201 and 0 for NW-202. **Incoming Stock** would give 250 and 300.

Stockfeed suggests columns from their headings. Check the values too. **Available**
can mean “In stock” instead of a quantity. Ask for a numeric column if needed.
Pause an active feed before switching to a file that needs new column choices.

## Choose when to update

- **For one update**, choose **Make these changes** after previewing, or **Run now**.
  A paused schedule stays off.
- **For automatic updates**, check a successful preview or run, then choose
  **Start scheduled updates**. The first run is due after one full interval. For
  example, daily updates start 24 hours after approval.
- **For both**, update once, check the result, then start scheduled updates.

Each run downloads the file again, so the results can differ from the preview.
**Pause** stops future scheduled runs. A run already in progress can finish.
To resume, choose **Start scheduled updates**. Preview again if the latest result
no longer matches your settings. Scheduled runs use the saved settings.

**Leave missing products unchanged** for partial files. Use **Set their stock to 0**
only with a complete file for one vendor. A file can look valid even if the supplier
left products out. Check for duplicate SKUs in Shopify, since more than one variant
can match the same row.

## Get an alert when an update fails

If a supplier file fails to download, stock can stay unchanged and a low-stock alert may
never fire. Both Stockfeed plans include a trigger for [Shopify Flow](https://apps.shopify.com/flow).

1. Open [Email staff when a supplier inventory update fails](https://shopify.com/admin/apps/flow/editor/templates/01a2a367-9073-75ea-ab38-dacb62d2a42d)
   or choose **Browse templates** in Flow and filter by **Stockfeed**.
2. Install the template. In **Send internal email**, enter a staff email address.
   The message includes the feed number, run number and what to check next.
3. Review the message and turn on the workflow. If a feed has already failed,
   check it now. The template won’t send past alerts.

Look under **Latest activity** for the run number. If the last update failed,
Stockfeed shows the failure alongside a later preview. Choose the failure to open
the feed. Each feed keeps its ten latest runs, including previews.

Stockfeed sends the first failure for each feed, including one-off and scheduled updates.
A successful update resets the alert. Previews do neither. If Flow is unavailable, Stockfeed
doesn't resend the event. Check the run in Stockfeed for details before retrying an update.

## What if my supplier limits downloads?

An HTTP 429 means the file server refused a download. That attempt didn’t update
stock or prices. Check the stock you’re selling against your supplier’s figures.
A successful preview later shows what could change. It doesn’t update Shopify.

1. Check the retry time on the feed. A scheduled update can be due later than
   that time. If downloads keep failing, choose **Pause** before changing the feed.
2. After two or more consecutive 429s, open **Note for your supplier** on the feed.
   Check which file you used at the time, then choose **Copy note**. It includes the
   latest failure time in UTC, the error code and Stockfeed’s current User-Agent.
   You can send it yourself to ask how often downloads are allowed and request a
   direct CSV link. Keep private download links out of support messages.
3. After the wait, save any changes and choose **Preview**. Check the matches and
   quantities before updating. Each preview and update downloads the file separately.
   To resume, choose **Start scheduled updates** only if the interval fits the
   supplier’s limit.

If a column refresh hit the limit, read the column names again after the wait.
The wait applies across tabs. A failed column refresh doesn’t send a Flow alert.

## Troubleshoot a preview

- **No start button.** Check that the feed fits your plan, the file is within the row
  limit and the preview shows a match that can update stock or a price change. Save
  any changes and preview again.
- **No matching SKUs.** Compare the selected column with the variant SKU in Shopify.
  Stockfeed ignores case and spaces at either end. A barcode works only if it is also the SKU.
- **Outdated preview.** Reload the feed and preview again after a settings change
  or a run in another tab. If the supplier renamed columns, choose **Read the column
  names again when saving** when offered, then check the new headings.

## Plans

- **Free** reads one feed of up to 500 rows daily.
- **Pro** reads up to five feeds of 25,000 rows each, as often as hourly. You can
  set selling prices from supplier costs with a markup and rounding. Shopify bills
  $11.99 monthly or $119 yearly after a 7-day free trial. Your price stays the same
  while subscribed. Cancel any time in the app.

## Try it

In a development store, use a test product with one of these SKUs. Add a feed with
the sample link, check the columns and choose **Preview**. Leave the schedule off.

- [supplier.csv](https://stockfeed.rollback.workers.dev/sample/supplier.csv) uses SF-1001 to SF-1010.
- [northwind.csv](https://stockfeed.rollback.workers.dev/sample/northwind.csv) uses NW-201 to NW-212
  with semicolons and decimal commas.
- [available-stock.csv](https://stockfeed.rollback.workers.dev/sample/available-stock.csv)
  uses NW-201 and NW-202 with two SKU columns and two stock columns.

## Support

Write to [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) with your store's address
(`your-store.myshopify.com`), the feed name and any error message. Keep private download links out of email.

[Privacy policy](/privacy/stockfeed/)
