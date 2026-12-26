---
layout: page
title: "Stoplist – Block email domains and buyers at Shopify checkout"
description: "Block an exact email domain on Stoplist Pro or import a list of emails and phone numbers. Review masked entries before blocking buyers at Shopify checkout."
permalink: /blocklist/
theme: shopify
---

<div class="product" style="--c:#e13542"><p class="crumb"><a href="/shopify/">Shopify apps</a></p><div class="title"><img class="icon" src="/media/blocklist-icon.webp" width="128" height="128" alt=""><h1>Stoplist</h1></div><p class="line">Review chargebacks. Block customers at checkout by email, phone or shipping address.</p><div class="foot"><span class="price">Free plan, paid from $7.99 a month</span><a class="buy" href="https://apps.shopify.com/stoplist">Install on Shopify</a></div><p class="links"><a href="/privacy/blocklist/">Privacy policy</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/blocklist-1.webp" width="1280" height="720" alt="Stoplist screenshot" loading="lazy"><img class="shot" src="/media/blocklist-2.webp" width="1280" height="720" alt="Stoplist screenshot" loading="lazy"><img class="shot" src="/media/blocklist-3.webp" width="1280" height="720" alt="Stoplist screenshot" loading="lazy"><img class="shot" src="/media/blocklist-4.webp" width="1280" height="720" alt="Stoplist screenshot" loading="lazy"><img class="shot" src="/media/blocklist-5.webp" width="1280" height="720" alt="Stoplist screenshot" loading="lazy"><img class="shot" src="/media/blocklist-6.webp" width="1280" height="720" alt="Stoplist screenshot" loading="lazy"></div>


Stoplist blocks checkout when a buyer's email, phone number or shipping address matches an entry
on your list. The buyer sees your message before payment, including at express checkout.

## Can Shopify Protect block an email domain or a list of emails?

During early access, [Shopify Protect: Rule Builder](https://help.shopify.com/en/manual/payments/fraud-prevention/shopify-protect-rule-builder/conditions-and-lists)
accepts one full email address per condition. You can group several conditions under
**Match any**. Domain rules and saved email lists are unavailable.
Shopify has paused new installs of [Fraud Control](https://help.shopify.com/en/manual/payments/fraud-prevention/fraud-control-app).
Stores that already have it can keep using it.

If you already know the addresses, [import your list](#import-an-existing-list) into
Stoplist. Paste up to 500 contacts at a time. Free holds 25 entries and Pro holds
6,000. Stoplist doesn't transfer rules from other apps.

If the part before `@` keeps changing, [block an exact domain on Pro](#block-an-email-domain-on-pro)
only if you want to stop everyone using it. The rule needs an email at checkout.
It won't prevent abandoned carts.

## Choose who to block

- **From an order**, open it in Shopify and choose **More actions → Add to Stoplist**.
  Or enter the full order name in Stoplist, including any prefix or suffix, such as
  `WEB-1002`, and choose **Find order**. Tick only the masked details you want to
  block, then choose **Block selected details**. Stoplist skips the billing address.
- **From a chargeback**, open **Review chargebacks** to see Shopify Payments chargebacks opened
  in the past 60 days. Expand an order’s saved count to see up to four recent masked entries
  and whether Stoplist or your team added them. Choose **Review buyer** to add others.
- **By hand**, enter an email, phone number or shipping address. An optional note can help
  you remember why you added it.

A match on any one selected detail stops checkout. If several people share a phone or delivery
address, you can select just the email. Stoplist ignores address line 2, so blocking a shipping
address can affect everyone in a building whose unit numbers are on that line.

### What if the order won’t fit on Free?

Free holds 25 entries. With 24 saved, you can add one more detail. If you select two,
Stoplist adds neither. Choose just one or select **Manage your list** to make room.
Stoplist tells you how many entries to remove.

If you see **See Pro and return to this order**, you can approve Pro in Shopify and
choose **Review this order** within 15 minutes. Use the same staff account and store.
Choose the details again and re-enter any note. Upgrading alone blocks nobody.

### Review chargeback blocks

**0 saved** means no entries were saved from that order. Choose **Review buyer** to
see masked details that match entries added by hand or from another order. An exact
domain rule can cover the email even if the address itself is still available to select.

Winning a dispute leaves your list unchanged. To remove an entry saved from the order,
enter the order number in **Search blocked entries** on the home page and choose
**Remove** beside the matching entry.

Automatic blocking for new Shopify Payments chargebacks is separate. When on, it adds all
available email, phone and shipping address details without asking you to select them.
Turn it off in **Settings** if you prefer to review each chargeback yourself.

### What if an automatic block was missed?

Shopify can limit access to orders over 60 days old. If Stoplist couldn’t read an order,
choose **Show orders** on the home page. Stoplist groups notices for the same order together.
Open the order in Shopify, then use **Check a saved detail** before adding anything by hand.
Dismissing the notices for an order leaves your blocklist unchanged.

## Compare orders before blocking

In Shopify **Orders**, select 2–25 recent orders and choose **Actions > Review in Stoplist**.
Shopify may hide orders over 60 days old.

On **Free**, choose **Compare selected orders** to count repeated emails, phone numbers
and shipping addresses. On **Pro**, expand **Which orders share a detail?** to see
the order numbers and whether each shared detail is already on your list.

For example, orders #1002, #1014 and #1025 might use three emails at one shipping
address. Pro groups those order numbers together and flags the different emails.
This doesn’t prove fraud. Stoplist ignores address line 2, which can include apartment
numbers. The comparison saves nothing and blocks nobody.

To block from one order, open it on either plan. On **Pro**, you can choose new masked
details across several orders at once. Check each order before selecting what to block.

Upgrading from this screen? Choose **See Pro plans**. After you approve Pro in Shopify,
choose **Review these orders**. The selection is available for up to 15 minutes to the
same staff member in the same store. Stoplist checks the orders again and leaves all
boxes unticked. If the selection expires, select the orders again in Shopify.

Repeated details count once. Stoplist saves each under the first order in the list where
you selected it. Check the total and choose **Block selected details** within 15 minutes.
If an order changes, review the selection again.

## Send orders to Stoplist from Shopify Flow

If your team cancels orders for suspected fraud, you can have Shopify Flow put them
in a review queue. This works on both plans. Queuing an order never blocks anyone.

1. Open [Queue an order for review when it’s canceled for fraud](https://shopify.com/admin/apps/flow/editor/templates/01a2a367-ba93-7059-b33e-a367c741cd66)
   or choose **Browse templates** in Shopify Flow and filter by **Stoplist**.
2. Install the template, review the workflow and turn it on.
3. When canceling an order for fraud, select **Fraud** as the cancellation reason.
   A high risk rating alone won’t send the order to Stoplist.

In Stoplist, choose **Check the queue** when orders arrive. Open the order in Shopify
to check why it was canceled. Choose **Review** to see masked details on Free. On Pro,
you can select up to 25 orders for review together.

Orders stay in the queue for seven days, even after review. Choose **Dismiss** when
you’re done. Dismissing an order leaves your blocklist unchanged.

## Import an existing list

Choose **Import a list of emails or phone numbers**. Paste up to 500 contacts at a time,
one per line, without names or a column heading. Use **Preview list** to check masked
contacts against the line numbers in your original list. **Show skipped lines** helps
you find repeats, invalid entries and contacts already blocked.

Only new contacts count toward your plan limit. If they won’t fit, choose **Edit list**
to shorten the paste and preview it again. Keep your original list before opening Plans.
Leaving the import clears the paste, so after upgrading you’ll need to paste and preview
it again.

Confirm the new entries within 15 minutes or repeat the preview.
If Stoplist saves the list but can't update checkout, choose **Retry checkout update**.

## Is my list active at checkout?

1. Open Stoplist. Under **Block a buyer**, look for **Checkout rule on** and
   **List and message in sync**. If you see **List and message sent to Shopify**
   after setup, reopen Stoplist to verify the update.
2. Under **Blocked**, choose **Check a saved detail**. Enter an email, phone number
   or shipping address and choose **Check saved list**.

With the rule on and in sync, a match means Stoplist should block checkout when
Shopify supplies that detail. Stoplist keeps no checkout history, so a match can’t
tell you whether anyone tried to check out or was blocked in the past.

If you see **Checkout needs an update** or **Couldn’t check the checkout rule**,
choose **Retry checkout update**. If **Blocking is off**, turn on Stoplist in Shopify
under **Settings → Checkout → Checkout rules**. Neither retrying the update nor
turning on automatic chargeback additions enables the rule.

## Block an email domain on Pro

If a buyer keeps changing the part before `@`, you can block an exact domain. Check
that you want to refuse **every buyer using that domain**, including legitimate customers.

On Free, open **Block an email domain**, enter the part after `@` and choose
**Check domain** before upgrading. Your browser checks the format and whether
Stoplist protects the provider. It doesn’t check your saved list or block anyone.

To add the rule on Pro, follow these steps.

1. Choose **Block an email domain**. Enter the part after `@`, such as `example.org`.
   Use letters A–Z, digits, hyphens and dots.
2. Choose **Review domain** and check the examples. The rule covers `buyer@example.org`
   and `orders@example.org`. It leaves `buyer@shop.example.org` alone.
3. Tick the confirmation and choose **Block this domain**. Find `@example.org` in your
   list to remove the rule.

The rule works when an email is provided at checkout. Stoplist rejects wildcards and
protects common providers such as Gmail and Outlook. The provider list cannot cover
every shared service. Adding a single email, importing a list or blocking an order
never creates a domain rule.

## Why was a buyer blocked?

After [checking the checkout rule](#is-my-list-active-at-checkout), open a recent
order and choose **More actions → Add to Stoplist**. Review matching entries without
selecting anything. Pro can show matches across up to 25 orders at once.

Without a readable order, use **Check a saved detail** for each email, phone or
shipping address. For an address, enter the first line, postcode and two-letter
country code. Neither check changes your list.

For example, `alex+shop@dispatch.example.org` can match both `alex@dispatch.example.org`
and the domain rule `@dispatch.example.org`. Removing the individual email leaves
the domain rule in place. Check who else uses that domain before removing it.

Stoplist ignores email `+` tags and dots in Gmail addresses. It compares up to the last
nine digits of a phone number. For addresses it checks the first line, postcode and
country, recognizes abbreviations like “Street” and “St.” and ignores line 2. A shared
number or building can match more than one buyer.

If none of the details match, look for the `blocklist` tag on the customer in Shopify.
That tag can block checkout even when the buyer isn’t on your saved list.

To unblock a detail, find the entry by its masked label, order number or note in the
list and choose **Remove**.

## Plans

Billed by Shopify.

- **Free** holds up to 25 blocked emails, phones and addresses.
- **Pro** adds email domain rules and multi-order review. It holds up to 6,000 entries
  for $7.99 a month or $79 a year, with a 7-day free trial. Each domain uses one entry. Your price stays
  the same while you keep the plan. Cancel any time from the app. Existing domain
  rules stay in effect until you remove them, even after you switch to Free.

[View Stoplist on the Shopify App Store](https://apps.shopify.com/stoplist)

## Support

Write to [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) with your store's address
(`your-store.myshopify.com`).

[Privacy policy](/privacy/blocklist/)
