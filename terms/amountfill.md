---
layout: page
title: "AmountFill: Spell Number, Money to Words & Rupees — Terms of Service"
permalink: /terms/amountfill/
---

# AmountFill: Spell Number, Money to Words & Rupees — Terms of Service

Last updated: 23 December 2026

These terms are between you and Spyridon Pikoulas, who makes AmountFill, an add-on for Google Sheets™.
Installing or using AmountFill means you accept them.

## The service

AmountFill spells numbers and money in English through `SPELLNUMBER`, `SPELLMONEY` and a sidebar.
It reads stored values, which may differ from the display format. With the Check update, use the
matching currency when spelling or checking text with a currency code or symbol. Plain number uses
the figure without its currency label. AmountFill does not convert currencies.

**Read the words before relying on them, especially on a cheque, invoice or other legal document.**
Money rounds to the currency’s precision. Spelling supports up to 15 whole digits. With the Check
update this limit also applies after rounding. The sidebar supports up to 20,000 rows at a time.

The sidebar writes one live formula or plain text in the first empty column to the right. Formulas
need AmountFill to recalculate. Plain text stays fixed. In version 3, avoid blank results of existing
arrays, as a write there can break the array. With the Check update, AmountFill refuses adjacent
output if it finds a formula from A1 through the bottom right of the output or would need to inspect
more than 250,000 cells. This can include harmless formulas. Choose **New results tab** to write
from A1 on a separate tab. A live formula there refers to the source tab. An interrupted write may
leave an empty tab. Avoid editing during a fill and check the sheet before retrying.

With the Check update you can also compare figures and words in two columns covering the same rows
on the same tab. Checking does not edit your sheet. It can miss mistakes or flag wording it does
not recognize. The sidebar lists the first 300 differences and unreadable rows, marks shortened
text and shows where to continue. A leading Amount / In words heading pair and fully empty rows
are skipped.

## Free use and the one-time purchase

- **Version 3, before Check.** Spelling is free up to 999 by the whole part of each amount.
  Pro unlocks larger supported amounts. Without Pro a formula over that limit shows
  `Needs AmountFill Pro` when it recalculates and the sidebar declines the column.
- **With Check the selected words in the sidebar.** All supported spelling is free. Check the
  first 100 nonempty rows of each selection free. Pro checks up to 20,000 rows at once.
  Earlier Pro messages can remain until formulas recalculate. Use **Spell them again** when offered.

AmountFill Pro costs $9 once per Google account. You pay through Stripe at the price shown before
payment, plus any tax due. There is no subscription or automatic renewal. Google’s service limits
apply to both plans. Existing purchases carry over. With Check, return to the sidebar after payment
and click **Refresh** even if the return page failed. Reselect the columns and run the check again.

Shared Pro access lasts 30 days from the last successful purchase verification in that spreadsheet.
During that time, version 3 formulas can spell larger amounts for anyone who opens the spreadsheet.
With Check, anyone using AmountFill in that spreadsheet can run longer checks. Opening the sheet
or add-on with a cached result does not extend the date. A failed verification does not extend it.
The 30 days apply to access shared in the spreadsheet, not the buyer’s one-time purchase.

PrintFill’s code and label tools retired on 23 December 2026 at 00:00 UTC. A PrintFill purchase on
the same Google account unlocks AmountFill or can be refunded on request. See
[PrintFill’s terms](/terms/printfill/).

Any payment can be refunded within 14 days: write to the address below with the Google account email
used for the purchase. A full refund or a dispute removes the unlock when a later billing check finds
it. Checks are normally cached for six hours, so this is not instant, and a date already given to a
spreadsheet runs until it passes.

## Your part

Use AmountFill lawfully and within Google's terms. Don't try to get around the free limits or the
purchase check.

## Warranty and liability

AmountFill is provided as it is, without warranty of any kind. To the extent the law allows, we are not
liable for indirect or consequential loss, and our total liability is limited to what you paid for
AmountFill in the 12 months before the claim. Nothing here limits rights you have as a consumer that
cannot be limited.

## Changes

We may change these terms or AmountFill's price. A new price applies to future purchases. The date at
the top shows the latest version. Danish law governs these terms.

## Contact

[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
