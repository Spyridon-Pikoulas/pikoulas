---
layout: shopify
app: leakwatch
manual: true
title: "LeakWatch guide – Find and stop leaked Shopify discount codes"
description: "How to check coupon sites for your Shopify discount codes, replace a leaked one or shut it off, mark codes you share on purpose and add pages to watch."
permalink: /leakwatch/help/
theme: shopify
---

<section class="opening photo manual-top">
<div class="say">
<p class="lockup"><img src="/leakwatch/icon.webp" alt="" width="52" height="52"><a href="/leakwatch/">LeakWatch</a></p>
<h1>How to use LeakWatch</h1>
</div>
<picture class="view"><img src="/leakwatch/guide.webp" width="2640" height="1000" alt="A torn paper ticket above a new one on gray linen"></picture>
</section>

- [The first check](#the-first-check)
- [When a code has leaked](#when-a-code-has-leaked)
- [Codes you share on purpose](#shared-on-purpose)
- [If your store isn’t found](#if-your-store-isnt-found)
- [Watch another page](#watch-another-page)
- [Shut codes off automatically](#automatic-shut-off)
- [Jumps in use](#jumps-in-use)
- [What it can and can’t find](#good-to-know)
- [Try it with a sample code](#try-it)
- [Plans](#plans)
- [Support](#support)

LeakWatch looks for your store’s discount codes on coupon sites. It isn’t in the Shopify App Store
yet, so this guide shows what you’ll be able to do once it is.

## The first check

Open LeakWatch from your Shopify admin. It reads your active discount codes and looks for them on
nine coupon sites while you watch. The **Leaks** page then lists each code it found, the sites that
have it and since when.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/leakwatch/found-phone.webp" width="720" height="1166"><img src="/leakwatch/found.webp" width="1360" height="712" loading="lazy" alt="Two codes found on coupon sites, each with buttons to replace it, shut it off or mark it as shared on purpose"></picture></figure>

After that it checks by itself, every week on Free and every day on Pro. Choose **Check now** if you
don’t want to wait.

## When a code has leaked

Choose one of these beside the code:

- **Replace** gives the discount a new code, which is the old one and four more characters. Its value,
  dates and limits stay as they are, and the leaked code stops working.
- **Shut off** ends the discount if the leaked code is its only one. If it has several, only the
  leaked code is deleted.
- **Shared on purpose** leaves the code alone.

A replaced or shut-off code moves to **Dealt with**, where you can look up the new one.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/leakwatch/replaced-phone.webp" width="720" height="438"><img src="/leakwatch/replaced.webp" width="1360" height="250" loading="lazy" alt="MAYA20 is replaced with MAYA20-JY6T"></picture></figure>

Send the new code to the people the old one was for. LeakWatch doesn’t write to them. The old code
may stay on the coupon site for a while, but it no longer gives a discount.

## Codes you share on purpose {#shared-on-purpose}

A welcome code can be on a coupon site because you want it there. Open **Codes** and choose **Shared
on purpose** beside it, and LeakWatch stops looking for it. **Watch again** turns that back.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/leakwatch/codes-phone.webp" width="720" height="670"><img src="/leakwatch/codes.webp" width="1360" height="858" loading="lazy" alt="Five codes with their uses. WELCOME15 is marked as shared on purpose."></picture></figure>

## If your store isn’t found {#if-your-store-isnt-found}

Coupon sites list a store under its web address or its brand name. LeakWatch takes both from your
store’s main address. If **Settings** shows **No page for your store** beside a site that does list
you, change the address or the name there and choose **Save**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/leakwatch/names-phone.webp" width="720" height="620"><img src="/leakwatch/names.webp" width="1360" height="600" loading="lazy" alt="Settings with the store’s web address and its name on coupon sites"></picture></figure>

The name is the part a site uses in its links, in small letters. It can have digits and dashes.

## Watch another page

On Pro you can add any page that might list your codes, such as a forum thread or a deals site.

1. Open **Settings** and go to **Pages watched**.
2. Paste the page’s address under **Add a page** and choose **Add**.
3. Go to **Leaks** and choose **Check now**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/leakwatch/pages-phone.webp" width="720" height="892"><img src="/leakwatch/pages.webp" width="1360" height="1276" loading="lazy" alt="The nine coupon sites and two added pages, with the status of each and the number of codes found"></picture></figure>

The list shows whether each page could be read and how many of your codes are on it.

## Shut codes off automatically {#automatic-shut-off}

This is part of Pro, and it’s off until you turn it on. In **Settings**, check **Shut a code off as
soon as it’s found on a coupon site** and choose **Save**.

<figure class="shown"><picture><source media="(max-width: 640px)" srcset="/leakwatch/auto-phone.webp" width="720" height="338"><img src="/leakwatch/auto.webp" width="1360" height="306" loading="lazy" alt="Automatic shut-off is on"></picture></figure>

First mark the codes you share on purpose, because LeakWatch leaves only those alone. It shuts a code
off without giving the discount a new one. What it did is under **Dealt with**.

## Jumps in use

**Codes** shows how often each code has been used, in all and in the last 7 days. A code gets the
label **Usage spike** when a day brings at least 10 uses and 3 times its usual daily use. That is
often the first sign that it has leaked on a site LeakWatch doesn’t check. It needs a few days of use to
compare with.

A flagged code isn’t shut off. If you didn’t expect the jump, look at the code’s orders in Shopify.

## What it can and can’t find {#good-to-know}

- LeakWatch checks SimplyCodes, DontPayFull, WeThrift, HotDeals, Coupons.com, PromoCodes.com, Honey,
  CouponChief and DealDrop.
- Some coupon sites hide their codes behind a click or refuse automated checks. LeakWatch can’t read
  those.
- A code without a digit is found only in capitals or as you wrote it. So the code `WELCOME`
  isn’t mistaken for the word “Welcome” in a sentence.
- Codes under four characters aren’t looked for.
- A discount with more than 50 codes is left out, as those are usually made for one customer each.
- LeakWatch can’t stop a browser extension from trying codes at checkout. On Shopify, only Plus
  stores can block those.

## Try it with a sample code {#try-it}

A development store’s codes aren’t on any coupon site, so [LeakWatch’s page](/leakwatch/) has three for it
to find: `LEAKWATCH-TEST10`, `LEAKWATCH-TEST20` and `LEAKWATCH-TEST30`.

1. In Shopify, create a discount with one of these codes.
2. In LeakWatch, open **Settings** and add `https://spikoulas.com/leakwatch/` under **Add a page**.
   This needs Pro, which Shopify doesn’t bill on a development store.
3. Go to **Leaks** and choose **Check now**.

## Plans

- **Free** checks the coupon sites every week. You can replace codes, shut them off and see jumps in use.
- **Pro** checks every day, watches the pages you add and can shut codes off automatically. It’s
  $7.99 a month or $79 a year.

Pro is free for the first 7 days, and Shopify bills you after that. Your price stays the same for as long
as you keep the plan. You can cancel any time under **Plan**. The checks then go back to every week, the
pages you added are no longer checked and automatic shut-off turns off.

## Support

Write to [support@spikoulas.com](mailto:support@spikoulas.com) with your store’s address
(`your-store.myshopify.com`).

[Privacy policy](/privacy/leakwatch/)
