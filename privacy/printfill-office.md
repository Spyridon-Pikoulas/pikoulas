---
layout: page
title: "PrintFill: Bulk QR Code & Barcode Generator, in Excel — Privacy Policy"
permalink: /privacy/printfill-office/
---

# PrintFill: Bulk QR Code & Barcode Generator, in Excel — Privacy Policy

Last updated: 24 December 2026

PrintFill is an add-in for Microsoft Excel that makes QR codes and barcodes from the rows of a
workbook, as pictures in the workbook or as label files. This policy says what it does with data.
It is made by Spyridon Pikoulas.

## What PrintFill reads and writes

- **The cells you load.** PrintFill reads the text of the cells you select, or of the sheet's used
  range when you choose it, as Excel shows it, and draws the codes inside Excel on your computer.
- **What it writes.** When you put codes in cells, PrintFill adds a picture of each code to the
  sheet, with the code's text as the picture's alternative text, a heading over an empty column,
  and, if you choose, new row heights and column width. **Create sample sheet** adds a new sheet of
  made-up rows. It changes no other cell.
- **Nothing about you.** PrintFill has no sign-in and does not read your name, email address or
  Microsoft account.

## What PrintFill keeps

- **In your workbook**: the pictures it put there, which stay until you delete them.
- **On your computer**, in the add-in's storage in Excel: how many codes you have used, a
  fingerprint (a SHA-256 hash) of the last codes made, so that making them again doesn't count
  again, and, once you have Pro, your licence code and when it was last checked. Clearing Excel's
  add-in data or the browser's site data deletes them.
- The rows, the preview and the label files stay in PrintFill's pane and are gone when it closes;
  a file you download is saved where you choose.

## What is sent, and to whom

- **Nothing of your workbook.** Your rows, the codes and the label files are never sent to us or to
  anyone else. The codes are static: scanning one reaches whatever it holds, never us.
- **The licence check.** With Pro, PrintFill sends your licence code, and nothing else, to our
  server at the address the add-in runs from (`office.pikoulas.com` or `office.spikoulas.com`).
  Excel keeps separate local data for each address. Our server asks Stripe whether the purchase
  is paid and not refunded.
  It does so when you enter the code and then at most every six hours while PrintFill is open.
- Our server runs on Cloudflare, which carries the requests to it; the server keeps no log of them
  or of the IP address they come from.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the
  billing details the card needs; PrintFill never sees your card. We can see in Stripe your email, your billing country
  and your purchase, which we need to provide the service and to account for tax. The purchase's
  number is your licence code. Stripe's [Privacy Policy](https://stripe.com/privacy) applies.
- **Microsoft** runs Excel and the store you install PrintFill from, under its own privacy
  statement. We may see Microsoft's install numbers for PrintFill, which do not name you.

We do not sell, rent or trade data, use it for advertising, pass it to analytics services or
data brokers, or use it to train AI models. We would disclose it only if the law required us to,
and only what it required.

## Keeping and deleting

- To have your data at Stripe deleted, write to us and we delete your Stripe customer record. The
  records of your payments are kept for five years after the end of the financial year they
  belong to, as Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).

<small>QR Code is a registered trademark of DENSO WAVE INCORPORATED. Microsoft and Excel are
trademarks of the Microsoft group of companies.</small>
