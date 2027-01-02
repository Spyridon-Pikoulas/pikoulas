---
layout: page
title: "ColorSum: Count & Sum Colored Cells by Color"
permalink: /colorsum/
theme: addons
---

<div class="product" style="--c:#514cb2"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/colorsum-icon.webp" width="128" height="128" alt=""><h1>ColorSum: Count &amp; Sum Colored Cells by Color</h1></div><p class="line">Count and sum cells by color for Google Sheets™. See paid and due invoice totals by fill or text color. Count free, sum up to 100 cells per formula and refresh with a click.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/colorsum_count_sum_colored_cells_by_colo/987280063396">Install free</a></div><p class="links"><a href="/privacy/colorsum/">Privacy policy</a> &middot; <a href="/terms/colorsum/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/colorsum-1.webp" width="1280" height="800" alt="ColorSum: Count &amp; Sum Colored Cells by Color screenshot" loading="lazy"><img class="shot" src="/media/colorsum-2.webp" width="1280" height="800" alt="ColorSum: Count &amp; Sum Colored Cells by Color screenshot" loading="lazy"><img class="shot" src="/media/colorsum-3.webp" width="1280" height="800" alt="ColorSum: Count &amp; Sum Colored Cells by Color screenshot" loading="lazy"></div>


ColorSum is an add-on for Google Sheets™ that counts, sums and averages cells by their fill or text
color, from a sidebar or with formulas that stay up to date.

- **Sidebar counts** are free as often as you like. Select up to **100,000 cells at a time
  on either plan**. See a count, sum and average for each color.
- **One result on one tab** is free for counts over any range and sums over up to 100 cells.
  Try `=COUNTBYCOLOR(A2:A50, D1)` or `=SUMBYCOLOR(A2:A50, "#f4cccc")`.
  Use `=SUMBYCOLOR(A2:A50, D1, C2:C50)` to sum another column.
  Other formulas include `AVERAGEBYCOLOR`, `MAXBYCOLOR`,
  `MINBYCOLOR` (Pro), the same five by text color (`COUNTBYFONTCOLOR`…), and `=COLOROF(A2)` for a
  cell's color code (Pro); `FILTERBYCOLOR` and `FILTERBYFONTCOLOR` (Pro): the rows of a color. The color is a cell that has it or a hex code; the ranges are ordinary
  references you can copy down. Or click a color in the sidebar, choose Sum and enter a separate
  numbers range from the same sheet, or select the amount cells and click **Use selected cells**.
- **Across tabs**, total the same cells with an ordinary formula such as `=SUM(Jan!B5,Mar!B5)`.
  This is free over up to 3 tabs. Pro adds longer totals and color totals across tabs such as
  `=SUMBYCOLOR(B2:B50, D1, "Jan", "Dec")`.
- **To update an ordinary total**, select it and click **Check the selected totals**. Review
  the changes and click **Update** for that cell if offered. Only new tabs between the first
  and last tabs in the formula are added. A Jan to Mar total picks up Feb inserted between them
  and skips Apr after Mar.
- **One result per row or column** is free for up to 3 rows or 3 columns. For example,
  `=BYCOLORPERROW(B2:H4, J1)` returns three counts down a column and
  `=BYCOLORPERCOLUMN(B2:D20, J1, "sum")` returns three sums across a row. More results require Pro.
- **Refreshed when a color changes** (Pro): Google Sheets™ never recalculates a formula when only a
  color changes. Tick one box and ColorSum refreshes its formulas each time a color changes in the
  spreadsheet, including after an edit changes a rule's colors; or refresh them from the menu when
  you like.
- **Narrow access**: ColorSum only reaches the spreadsheet you use it in, never your other files.

ColorSum counts colors as Google Sheets™ shows them, including colors set by conditional
formatting. Alternating colors are not seen: those cells count by their own fill. Formulas over
colors a rule sets from other cells (a custom formula or a color scale) update at the next refresh,
or automatically with Pro.

## Plans

- **Free** includes sidebar counts up to 100,000 cells per selection and manual refresh.
  On one tab, a single count by color has no ColorSum size cap and a single sum by color is
  free over up to 100 cells. Formulas by row or column are free for up to 3 results.
  Ordinary totals across up to 3 tabs are also free. See the [terms](/terms/colorsum/).
- **ColorSum Pro** costs $9 once per Google account for automatic refresh, larger sums,
  averages, largest and smallest, rows filtered by color, more than 3 results by row or column,
  color codes, color totals across tabs and ordinary totals across any number of tabs.
  The sidebar selection limit stays at 100,000 cells. Pro's formulas need a successful purchase check in each spreadsheet at least every 30 days; open ColorSum or click
  **Refresh color formulas** if asked. Reopening the spreadsheet alone
  does not renew the check, and a billing outage cannot extend it.

Existing subscriptions and trials keep their original renewal and cancellation terms. Manage
those from the sidebar. A new one-time purchase is available after the existing entitlement ends;
it does not automatically cancel recurring billing.

[Install it from the Google Workspace™ Marketplace](https://workspace.google.com/marketplace/app/colorsum_count_sum_colored_cells_by_colo/987280063396), then open it from **Extensions > ColorSum** in
any spreadsheet.

Want a small example first? The sample button adds **five new tabs** each time. One has
four colored amounts, three hold monthly data and one totals the months. Your existing cells
stay as they are.

## Try a manually colored table

[Download the Expenses workbook (XLSX)](/media/examples/colorsum/colorsum-example.xlsx).
In a blank Google Sheets™ spreadsheet choose **File > Import > Upload** and insert it as a new
sheet. Select **Expenses!B2:B5** without the heading.

Open ColorSum, keep **Fill color** selected and click **Count the selected cells**. The three
pink amounts total **35** and the one green amount is **7**. The colors are manual. Changing a
status won't repaint the amount. Count again after editing the amounts or fills.

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

[Privacy policy](/privacy/colorsum/) · [Terms of service](/terms/colorsum/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)


Guides: [ColorSum: Count & Sum Colored Cells by Color, in Excel](/colorsum/excel/)
