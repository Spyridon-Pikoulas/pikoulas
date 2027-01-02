---
layout: shopify
manual: true
title: "Stoplist guide – Block buyers at Shopify checkout"
description: "How to block a buyer from an order or chargeback, import a list, change the checkout message, refuse a postcode, country or email domain and find out why a buyer was refused."
permalink: /blocklist/help/
theme: shopify
---

<section class="opening photo manual-top">
<div class="say">
<p class="lockup"><img src="/blocklist/icon.webp" alt="" width="52" height="52"><a href="/blocklist/">Stoplist</a></p>
<h1>How to use Stoplist</h1>
</div>
<picture class="view"><img src="/blocklist/guide.webp" width="2640" height="1000" alt="A shop owner writing in a notebook"></picture>
</section>

- [Choose who to block](#choose-who-to-block)
- [Change the message a blocked buyer sees](#change-the-message-a-blocked-buyer-sees)
- [Import an existing list](#import-an-existing-list)
- [Refuse a postcode or country](#refuse-a-postcode-or-country)
- [Block an email domain on Pro](#block-an-email-domain-on-pro)
- [Refuse disposable email addresses on Pro](#refuse-disposable-email-addresses-on-pro)
- [Let one buyer through your rules](#let-one-buyer-through-your-rules)
- [Turn an entry off](#turn-an-entry-off)
- [Is my list active at checkout?](#is-my-list-active-at-checkout)
- [Why was a buyer blocked?](#why-was-a-buyer-blocked)
- [Compare orders before blocking](#compare-orders-before-blocking)
- [Send orders to Stoplist from Shopify Flow](#send-orders-to-stoplist-from-shopify-flow)
- [Can Shopify Protect block an email domain or a list of emails?](#can-shopify-protect-block-an-email-domain-or-a-list-of-emails)
- [Support](#support)

## Choose who to block

- **From an order**, open it in Shopify and choose **More actions → Add to Stoplist**.
  Or, under **Block a buyer** in Stoplist, choose **Order**, enter the full order name, including
  any prefix or suffix, such as `WEB-1002`, and choose **Find order**. Tick only the masked details you want to
  block, then choose **Block selected details**. Stoplist skips the billing address.
- **From a chargeback**, open **Review chargebacks** to see Shopify Payments chargebacks opened
  in the past 60 days. Under **Blocked from this order**, open the number of details to see up to
  four recent ones, masked, and whether Stoplist or your team added them. Choose **Review buyer** to add others.
- **By hand**, choose **Email or phone** or **Address** under **Block a buyer**. An optional note
  can help you remember why you added it.

A match on any one selected detail stops checkout. If several people share a phone or delivery
address, you can select just the email. Stoplist ignores address line 2, so blocking a shipping
address can affect everyone in a building whose unit numbers are on that line.

Above the button to block, Stoplist shows how many orders from the last 60 days match, with links to up to five
of them, so you can check that you want to refuse these buyers. It compares at most the latest 2,500 orders.
Orders taken in person and subscription renewals count too, though checkout can’t refuse them. You can block
without waiting for the count, and Stoplist keeps nothing from it.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/order-phone.webp" width="720" height="1290"><img src="/blocklist/order.webp" width="1360" height="1626" loading="lazy" alt="An order’s masked email, phone and shipping address, with only the email ticked, and the three of the 412 other orders that match"></picture></figure>

### What if the order won’t fit on Free?

Free holds 25 entries. With 24 saved, you can add one more detail. If you select two,
Stoplist adds neither. Choose just one or select **Manage your list** to make room.
Stoplist tells you how many entries to remove.

If you see **See Pro and return to this order**, you can approve Pro in Shopify and
choose **Review this order** within 15 minutes. Use the same staff account and store.
Choose the details again and re-enter any note. Upgrading alone blocks nobody.

### Review chargeback blocks

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/chargebacks-phone.webp" width="720" height="928"><img src="/blocklist/chargebacks.webp" width="2000" height="792" loading="lazy" alt="Chargebacks with their order, reason and status. Three of the newest order’s details were blocked automatically"></picture></figure>

**None yet** means that nothing was blocked from that order. Choose **Review buyer** to
see masked details that match entries added by hand or from another order. An exact
domain rule can cover the email even if the address itself is still available to select.

Winning a dispute leaves your list unchanged. To remove an entry saved from the order,
enter the order number in **Search blocked entries** on the home page and choose
**Turn off** or **Remove** beside the matching entry.

New Shopify Payments chargebacks are blocked automatically from the day you install Stoplist. Whatever
the reason for the chargeback, Stoplist adds the order's email, phone and shipping address without
asking you to select them. You can change this in **Settings**:

- **Only for fraud** blocks the buyer only when Shopify gives the reason as fraudulent. The others stay under
  **Review chargebacks**.
- **What to block from the order** leaves out the email, phone number or shipping address if you untick it.
- **Never** leaves every chargeback for you to review.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/automatic-phone.webp" width="720" height="838"><img src="/blocklist/automatic.webp" width="1360" height="966" loading="lazy" alt="The setting for new chargebacks: every one, only for fraud or never, and which of the order’s details to block"></picture></figure>

### What if an automatic block was missed?

Shopify hides orders over 60 days old from apps, even when the chargeback is new. The home page then
tells you how many chargebacks to handle by hand. Choose **Show orders** if there are several, then
**Block the buyer** beside the order.
If Stoplist still can’t read it, choose **Enter the details**. Open the order from there and copy the buyer’s
email, phone and address into the form, leaving out what you don’t want to block. **Block** adds them together.

In **Review chargebacks**, **Block by hand** opens the same form. If there is no link to the order, find
it in Shopify under **Orders** with the filter **Chargeback and inquiry status**.

Dismissing the notices for an order leaves your blocklist unchanged.

## Change the message a blocked buyer sees

Open **Settings** and write your own under **Message shown at checkout**, up to 300 characters.
Or pick a ready-made one: **Standard**, **Friendly**, **Formal** or **Short**. You can edit it
afterwards. None of them tells the buyer which detail matched.

**What the buyer sees at checkout** shows the message as you type. Choose **Save** to use it, or
**Discard** to go back to the one you had. An empty box uses the standard message, and line breaks
become spaces at checkout.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/message-phone.webp" width="720" height="756"><img src="/blocklist/message.webp" width="1360" height="946" loading="lazy" alt="The message in Stoplist’s settings, with a preview of what the buyer sees"></picture></figure>

Some express wallets, such as Google Pay, may stop the order without showing the message.

## Import an existing list

To check a list before you install Stoplist, or to split one with more than 500 contacts, use the
[free blocklist checker](/blocklist/checker/). It finds repeats and invalid lines, then gives you
batches of up to 500 to copy. It runs in your browser and never uploads your list.

Choose **Import a list of emails or phone numbers**. Paste up to 500 contacts at a time,
one per line, without names or a column heading. Use **Preview list** to check masked
contacts against the line numbers in your original list. **Show skipped lines** helps
you find repeats, invalid entries and contacts already on your list.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/import-phone.webp" width="720" height="910"><img src="/blocklist/import.webp" width="1360" height="1112" loading="lazy" alt="A pasted list checked line by line, with the recent orders that match"></picture></figure>

Only new contacts count toward your plan limit. If they won’t fit, choose **Edit list**
to shorten the paste and preview it again. Keep your original list before opening Plans.
Leaving the import clears the paste, so after upgrading you’ll need to paste and preview
it again.

Confirm the new entries within 15 minutes or repeat the preview.
If Stoplist saves the list but can't update checkout, choose **Retry checkout update**.

## Refuse a postcode or country

Under **Block a buyer**, choose **Postcode** or **Country**. The rule refuses every order delivered there, whoever
places it. It takes one place on your list, on either plan.

- **Postcode** needs its country too. End it with `*` to cover every postcode that starts the same way, such as `SW1A*`.
- **Country** asks you to confirm, and warns you if you choose your own.

If an order from a good customer matches, you can [let that buyer through](#let-one-buyer-through-your-rules) before
you choose **Block**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/exception-phone.webp" width="720" height="1538"><img src="/blocklist/exception.webp" width="1360" height="1446" loading="lazy" alt="A rule for every postcode that starts with 606. Three orders match, and the buyer of one of them is let through"></picture></figure>

Both look at the delivery address, not at where the buyer is. An order without a delivery address, such as a
download, isn’t refused. If you never want to sell to a country, leave it out of your markets and shipping zones
in Shopify instead.

## Block an email domain on Pro

If a buyer keeps changing the part before `@`, you can block an exact domain. Check
that you want to refuse **every buyer using that domain**, including legitimate customers.

On Free, choose **Email domain** under **Block a buyer**, open **Block an email domain**, enter the part after `@` and choose
**Check domain** before upgrading. Your browser checks the format and whether
Stoplist protects the provider. It doesn’t check your saved list or block anyone.

To add the rule on Pro, follow these steps.

1. Under **Block a buyer**, choose **Email domain**. Enter the part after `@`, such as `example.org`.
   Use letters A–Z, digits, hyphens and dots.
2. Choose **Review domain** and check the examples. The rule covers `buyer@example.org`
   and `orders@example.org`. It leaves `buyer@shop.example.org` alone.
3. Tick the confirmation and choose **Block this domain**. Find `@example.org` in your
   list to turn the rule off or remove it.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/domain-phone.webp" width="720" height="1168"><img src="/blocklist/domain.webp" width="1360" height="1296" loading="lazy" alt="Reviewing a rule for one email domain, with examples of what it blocks and what it leaves alone"></picture></figure>

The rule works when an email is provided at checkout. Stoplist rejects wildcards and
protects common providers such as Gmail and Outlook. The provider list cannot cover
every shared service. Adding a single email, importing a list or blocking an order
never creates a domain rule.

## Refuse disposable email addresses on Pro

Under **Block a buyer**, choose **Email domain**, then **Refuse them** under **Disposable email addresses**.
**Check recent orders first** shows how many orders from the last 60 days used one.

Stoplist then refuses about 12,700 domains that hand out throwaway addresses, such as `mailinator.com`. Private
addresses from Apple, Firefox and DuckDuckGo still work. The setting takes no place on your list, and it stays on if
you go back to Free until you turn it off.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/rules-phone.webp" width="720" height="804"><img src="/blocklist/rules.webp" width="1360" height="822" loading="lazy" alt="The Email domain tab, with a button to refuse disposable email addresses"></picture></figure>

## Let one buyer through your rules

An exception lets one customer order whatever your postcode, country, email domain and disposable email rules say,
while the rules stay on for everyone else. It works on either plan and takes no place on your list. You can have up to 500.

- **While you add a rule**, choose **Let some of them through** under the matching orders, then **Let this buyer
  through** beside the customer’s order. Stoplist uses the order’s email, or its phone if it has no email.
- **When a rule has refused someone**, enter their email or phone in **Check a saved detail** and choose
  **Let this buyer through**.
- **At any time**, choose **Exceptions** above your list and enter an email or phone.

**Exceptions** also shows everyone you let through, and **Remove** beside each one ends it. The customer has to
use that email or phone at checkout.

An exception doesn’t help a buyer whose own email, phone or address you block, or who has the `blocklist` tag. If
they file a chargeback and automatic blocking is on, Stoplist blocks them like anyone else.

## Turn an entry off

Choose **Turn off** beside an entry to let its buyer order again without losing it. It keeps its place on
your list and blocks nobody until you choose **Turn on**. A new chargeback doesn’t turn it back on. To see
only these entries, choose **Turned off** in the list’s filter.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/blocklist/off-phone.webp" width="720" height="568"><img src="/blocklist/off.webp" width="1360" height="486" loading="lazy" alt="The list with one phone number turned off, and a button to turn it on again"></picture></figure>

## Is my list active at checkout?

1. Open Stoplist. At the top, look for **Blocking on**. It shows only while the checkout
   rule is on and has your latest list and message.
2. Under **Blocked**, choose **Check a saved detail**. Enter an email, phone number
   or shipping address and choose **Check saved list**.

With blocking on, a match means Stoplist should block checkout when
Shopify supplies that detail. Stoplist keeps no checkout history, so a match can’t
tell you whether anyone tried to check out or was blocked in the past.

If you see **Checkout needs an update** or **Couldn’t check the checkout rule**,
choose **Retry checkout update**. If **Blocking is off**, turn on Stoplist in Shopify
under **Settings → Checkout → Checkout rules**. Neither retrying the update nor
turning on automatic blocking for chargebacks enables the rule.

## Why was a buyer blocked?

After [checking the checkout rule](#is-my-list-active-at-checkout), open a recent
order and choose **More actions → Add to Stoplist**. Review matching entries without
selecting anything. Pro can show matches across up to 25 orders at once.

Without a readable order, use **Check a saved detail** for each email, phone or
shipping address. For an address, enter the first line and postcode and choose
the country. Neither check changes your list.

For example, `alex+shop@dispatch.example.org` can match both `alex@dispatch.example.org`
and the domain rule `@dispatch.example.org`. Turning off or removing the individual email leaves
the domain rule in place. Check who else uses that domain before removing it.

Stoplist ignores email `+` tags and dots in Gmail addresses. It compares up to the last
nine digits of a phone number. For addresses it checks the first line, postcode and
country, recognizes abbreviations like “Street” and “St.” and ignores line 2. A shared
number or building can match more than one buyer.

The delivery address can also match a postcode or country rule, and the email a disposable service if you refuse
those. The check shows these too, and lets you [make an exception](#let-one-buyer-through-your-rules) for a good customer.

If none of the details match, look for the `blocklist` tag on the customer in Shopify.
That tag can block checkout even when the buyer isn’t on your saved list, but only while they’re
signed in to your store. To refuse someone either way, block their details.

To unblock a detail, enter the whole email or phone number in **Search blocked entries** and choose
**Turn off** or **Remove**. For an address, use **Check a saved detail**, where you can do the same. You can also search by order number or note.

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

## Support

Write to [support@spikoulas.com](mailto:support@spikoulas.com) with your store's address
(`your-store.myshopify.com`).

[Privacy policy](/privacy/blocklist/)
