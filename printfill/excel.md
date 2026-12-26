---
layout: page
title: "PrintFill: Bulk QR Code & Barcode Generator, in Excel"
permalink: /printfill/excel/
---

# PrintFill: Bulk QR Code & Barcode Generator, in Excel

PrintFill is an add-in for Microsoft Excel that makes a QR code or a Code 128 barcode for each row
you select, all at once: as pictures beside your data, or as labels to print. It runs in Excel on
the web, Windows and Mac.

- **Codes in cells**: choose the column the codes hold and where they go. Each code is a picture
  over its row's cell, with the rows and the column sized to fit. Putting the codes in again
  replaces them; they are pictures, so after changing a row, put its code in again.
- **Labels to print**: FS21 (A4, 21 labels) or OL875 (US Letter, 30 labels), each code with a
  one-line caption. You get a PDF to print and a ZIP with a PNG of each label, named from a column,
  and `manifest.json`. Start from any label of a partly used sheet.
- **Exactly what your cells show**: IDs keep their leading zeros. QR codes hold any text or link,
  up to 2,000 characters that fit in one; Code 128 holds printable ASCII. A row that can't be made is named, and
  nothing is made until it can.
- **Static codes, nothing uploaded**: the codes hold your own text, with no redirect, tracking or
  scan limit. They are drawn inside Excel, and your rows are never sent anywhere.

Print labels at 100% (Actual size) with Fit to page off, on a plain sheet first, and scan a code
before printing many.

## Plans

- **Free**: the preview, and 10 codes in total on each computer, in cells and on labels together.
  Putting in or making the same codes again does not count again.
- **PrintFill Pro**: US$9 once, plus any tax due, for any number of codes. Bought from inside
  PrintFill through Stripe; the page after paying shows your licence code, which you enter once on
  each computer. If you switch add-in addresses, enter the same code
  again without paying twice. See the [terms](/terms/printfill-office/).

Open it from **Home > PrintFill** in any workbook. Click **Create sample sheet** for eight rows of
IDs, links and captions in a new sheet.

[Privacy policy](/privacy/printfill-office/) · [Terms](/terms/printfill-office/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)

<small>QR Code is a registered trademark of DENSO WAVE INCORPORATED. OL875 and FS21 are product
codes of their owners; PrintFill is independent and not endorsed by them. Microsoft and Excel are
trademarks of the Microsoft group of companies.</small>
