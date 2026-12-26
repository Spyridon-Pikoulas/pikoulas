---
layout: page
title: "ColorSum: Count & Sum Colored Cells by Color, in Excel"
permalink: /colorsum/excel/
---

# ColorSum: Count & Sum Colored Cells by Color, in Excel

ColorSum is an add-in for Microsoft Excel that counts, sums and averages cells by their fill or
text color, from a task pane or with formulas. It runs in Excel on the web, Windows and Mac.

- **From the task pane**: select cells and click Count: every color in them, with its number of
  cells and the sum and average of their numbers. Click a color to turn it into a formula.
- **As formulas**: `=COLORSUM.COUNTBYCOLOR(A2:A50, D1)`, `=COLORSUM.SUMBYCOLOR(A2:A50, "#f4cccc")`,
  `=COLORSUM.SUMBYCOLOR(A2:A50, D1, C2:C50)` to sum another column, `AVERAGEBYCOLOR`,
  `MAXBYCOLOR`, `MINBYCOLOR`, the same five by text color (`COUNTBYFONTCOLOR`…), and
  `=COLORSUM.COLOROF(A2)` for a cell's color code. The color is a cell that has it or a hex code.
- **Refreshed when a color changes** (Pro): Excel never recalculates a formula when only a color
  changes. Tick one box and ColorSum recalculates the workbook's formulas when a color changes.
- **No sign-in, nothing uploaded**: ColorSum reads your cells in Excel on your computer.

ColorSum counts colors as Excel shows them, including conditional formatting. Where a version of
Excel cannot report the colors it shows, ColorSum counts the cells' own fill, and its pane says so.

## Plans

- **Free**: 3 counts on each computer, each over up to 25 cells, and color formulas over up to 5
  cells.
- **ColorSum Pro**: US$9 once, plus any tax due, for counts and formulas of any size and refresh
  when a color changes. Bought from inside ColorSum through Stripe; the page after paying shows
  your licence code, which you enter once on each computer. If you switch add-in addresses, enter the same code
  again without paying twice. See the [terms](/terms/colorsum-office/).

Open it from **Home > ColorSum** in any workbook. Click **Create sample sheet** for four colored
amounts in a new sheet.

[Formula reference](https://office.spikoulas.com/colorsum/help.html) ·
[Privacy policy](/privacy/colorsum-office/) · [Terms](/terms/colorsum-office/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)

<small>Microsoft and Excel are trademarks of the Microsoft group of companies.</small>
