---
layout: page
title: "AmountFill: Spell Number, Money to Words & Rupees"
permalink: /amountfill/
theme: addons
---

<div class="product" style="--c:#4a3f12"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/amountfill-icon.webp" width="128" height="128" alt=""><h1>AmountFill: Spell Number, Money to Words &amp; Rupees</h1></div><p class="line">Check amounts against words for Google Sheets™. Free spelling. Check 100 nonempty rows free per selection.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/amountfill_spell_number_money_to_words_r/789591823130">Install free</a></div><p class="links"><a href="/privacy/amountfill/">Privacy policy</a> &middot; <a href="/terms/amountfill/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/amountfill-1.webp" width="1280" height="800" alt="AmountFill: Spell Number, Money to Words &amp; Rupees screenshot" loading="lazy"><img class="shot" src="/media/amountfill-2.webp" width="1280" height="800" alt="AmountFill: Spell Number, Money to Words &amp; Rupees screenshot" loading="lazy"><img class="shot" src="/media/amountfill-3.webp" width="1280" height="800" alt="AmountFill: Spell Number, Money to Words &amp; Rupees screenshot" loading="lazy"></div>


**Check the figures against the words before printing a cheque.** Beside 0.25, the words
“Twenty Dollars and Five Cents” say 20.05. AmountFill for Google Sheets™ links to the cell
so you can compare it with the original invoice.

## Check two columns

1. Select the same rows in two columns on the same tab. They can be apart.
2. Choose the currency, or **Plain number** to compare the figures without currency names.
3. Click **Check the selected words**. The check leaves the sheet unchanged. Click a result to
   select its cell.

The sidebar lists the first 300 differences and unreadable rows. It marks shortened text and tells
you where to continue. A leading **Amount / In words** heading pair and fully empty rows are skipped.
A match only means the words were read as the same amount. Check the original before relying on it.

## Spell a column

Select a column and click **Spell the selected amounts**. One live formula fills down, or you can
write plain text that stays fixed. The words go in the first empty column to the right.
If another formula could be filling it or the area is too large to inspect, choose **New results tab**.
The words then start at A1 on a separate tab. A live formula there refers back to the original tab.
To check results against amounts, put both columns on the same tab.

- For **20.05** in A2, `=SPELLMONEY(A2, "USD", "cheque")` gives Twenty and 05/100 Dollars.
- For **150000**, `=SPELLMONEY(A2, "INR")` gives Rupees One Lakh Fifty Thousand Only.
- For **150000**, `=SPELLNUMBER(A2, "indian")` gives One Lakh Fifty Thousand.

Use semicolons between arguments in spreadsheets with a decimal comma. To spell a range,
try `=SPELLMONEY(A2:A100, "USD")`. Leave room for all the results.

- **36 currencies.** Money rounds to the currency’s precision. Use the matching currency for text
  like ₹1,50,000.00. Without a code, SPELLMONEY uses a recognized symbol or code in the text, then
  the spreadsheet’s country. It does not convert currencies.
- **English wording.** Choose lakh and crore, million and billion, letter case, “and”, “Only” or cheque
  wording. Plain number uses the figure without its currency label.
- **Stored values.** AmountFill reads the cell value, which may differ from the displayed format.
  Changing the spreadsheet’s locale alone may leave a formula showing the earlier currency.

## Plans

- **Free** spelling up to 15 whole digits after rounding. Check the first 100 nonempty rows
  of each selection free. The sidebar supports up to 20,000 rows at a time.
- **AmountFill Pro** checks up to 20,000 rows at once for $9 once per Google account. No subscription
  or renewal. Refunds within 14 days. See the [terms](/terms/amountfill/).

After paying, return to AmountFill and click **Refresh**, even if the return page failed. Reselect
both columns and check again. Anyone using the spreadsheet gets Pro in it for 30 days from the last
successful purchase verification in that spreadsheet. Opening with a cached result does not extend it.

If cells still show an earlier Pro message, use **Spell them again** when offered. Check the results
afterwards, especially in protected ranges.

PrintFill’s code and label tools retired on 23 December 2026 at 00:00 UTC. A PrintFill purchase on
the same account unlocks AmountFill or can be refunded on request. [PrintFill details](/printfill/).

**[Install free](https://workspace.google.com/marketplace/app/amountfill_spell_number_money_to_words_r/789591823130)**

Open it from **Extensions > AmountFill** in any spreadsheet.

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

[Privacy policy](/privacy/amountfill/) · [Terms of service](/terms/amountfill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
