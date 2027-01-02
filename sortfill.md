---
layout: page
title: "SortFill: Auto Sort When Data Changes for Sheets™"
permalink: /sortfill/
wide: true
theme: addons
---

# SortFill: Auto Sort When Data Changes for Sheets™

SortFill keeps a table in Google Sheets™ in order. Add a row or change a date, and the row goes to its
place by itself, whoever typed it.

<section class="split" markdown="1">
<div markdown="1">

## Three clicks, then it stays sorted

1. Click a cell in the column that decides the order.
2. Choose **Extensions > SortFill > Keep a table sorted**.
3. Look at the first rows in their new order and press **Keep it sorted**.

It goes on while the spreadsheet is closed on your screen: a colleague's edit or a form answer is sorted too.

</div>

![An order list sorted by due date, a row typed at the end now in its place, and SortFill's panel beside it](/media/sortfill/sorted.webp)

</section>

<div class="plans" markdown="1">
<div markdown="1">

### Each row in one piece

Notes, comments, links, colours, dropdowns, tick boxes and pictures go along with their row.

</div>
<div markdown="1">

### Filters stay on

Rows that a filter hides are sorted too, and stay hidden. So do rows you hid by hand.

</div>
<div markdown="1">

### One click back

**Undo last sort** puts the rows back as they stood, and **What was sorted** lists when and why rows moved.

</div>
</div>

<section class="split" markdown="1">
<div markdown="1">

## Checked before a single row moves

SortFill tells you what it found: the title above the headings, the total that stays at the bottom, the
running balance that is worked out again in the new order.

If a sort would break one of the table's own formulas, or cannot get past a merged cell or rows that a formula
brings in, it names the cell and does not start.

</div>

![A budget before and after the sort, its total still at the bottom, and the check in SortFill's panel](/media/sortfill/checked.webp)

</section>

<section class="split" markdown="1">
<div markdown="1">

## Your own order

High, Medium, Low, or any list you write, taken from a dropdown if the column has one. Then by a second column, up to five.

Dates, numbers, names, tick boxes, birthdays by month and day, and fill colours. A date or an amount that was
pasted as text is put in the right place too.

</div>

![A task list sorted High, Medium, Low and then by date, and the order in SortFill's panel](/media/sortfill/order.webp)

</section>

<section class="split" markdown="1">
<div markdown="1">

## Several tables in one tab

Each has its own order, side by side or one above the other, and stays apart when someone writes in the empty row or column between. **Same on other tabs** repeats an order on
every tab that has the same headings.

</div>

![Two tables in one tab, each sorted in its own way, with a card for each in SortFill's panel](/media/sortfill/tables.webp)

</section>

<section class="split" markdown="1">
<div markdown="1">

## When it suits you

About 10 seconds after an edit, when nobody has typed for 15 seconds, once an hour, or only when you press **Sort now**.

A new row waits until the cells are filled in that your other rows have, so it does not move away while you type. One left half filled is sorted with the next edit after 10 minutes.

</div>

![SortFill's panel with the sort column, when to sort and the check, beside an order list](/media/sortfill/setup.webp)

</section>

## When several people type at once

What someone has entered goes along with its row. A cell somebody is **still typing in** is different: Google Sheets™ leaves
that text where it was typed, and after a sort another row may stand there. SortFill waits for a pause in typing, which makes this less likely. It
also looks for such cells after a sort, lists the ones it notices with the row they may have been meant for, and moves each there in one click.

For a list that several people type in, choose **When nobody has typed for 15 seconds**. It leaves everyone more time to finish a cell.

## Free, or $9 once

<div class="plans" markdown="1">
<div markdown="1">

### Free

**One table of up to 200 rows** that stays sorted, with every feature, for as long as you like. You can make another table the
free one at any time. **Sort now** is free for any number of tables of any size. No trial, no card.

</div>
<div markdown="1">

### SortFill Pro, $9 once

Any number of tables that stay sorted, of any size. One payment per Google account, no subscription or renewal, refunds
within 14 days. See the [terms](/terms/sortfill/).

</div>
</div>

## Questions

<details markdown="1"><summary>How fast is it, and how large may a table be?</summary>

A row is in its place 10 to 15 seconds after the edit, most of which is Google telling SortFill about it and the 5 seconds without typing it
waits for. If typing goes on, it sorts after a minute all the same, or after 4 minutes with the 15-second choice. Tables of 20,000 rows and 10 columns are sorted in the same way, a few seconds slower.

</details>
<details markdown="1"><summary>In how many spreadsheets can I have it on?</summary>

Google gives an account 20 automatic runs for an add-on. A spreadsheet takes one, however many tables it has, a second one if a form
is linked to a sorted tab, and a third one if you ask for a look every hour. So it is 20 spreadsheets, or fewer with those.
SortFill shows how many are in use before you turn a table on, and where. **Sort now** needs none.

</details>
<details markdown="1"><summary>Can a busy spreadsheet use up a limit?</summary>

Google lets automatic runs work 90 minutes a day for a personal account and 6 hours for a Workspace account. With the pause before it, a sort
takes about 12 seconds of that, or 20 with the 15-second choice: some 350 or 200 sorts a day on a personal account. Edits close together share one sort. When most of the time is used, SortFill sorts once an hour until
Google gives new time, and says so in its panel. It also sorts when you open the spreadsheet, and **Sort now** always works.

</details>
<details markdown="1"><summary>Who can use it in a spreadsheet I share?</summary>

It runs with the account of the person who turned it on, so everybody's edits are sorted, with or without SortFill. Another editor who opens
SortFill there can change the order, pause it, or have it run with their own account instead.

</details>
<details markdown="1"><summary>How do I learn that a table is no longer sorted?</summary>

When something gets in the way, such as a merged cell or a free table that has grown past 200 rows, the person it runs with sees a message in the open
spreadsheet. Everyone who has SortFill sees one when they open the spreadsheet, and the panel gives the reason. People without SortFill see neither.

</details>
<details markdown="1"><summary>What happens to my formulas?</summary>

Formulas that read their own row go along with it. A running total is worked out again in the new order, and new rows get its formula too. A formula
that reads another tab or a cell outside the table goes on reading the same cell.

A formula outside the table that reads one cell or only some rows of it, as in `=Orders!D5` or `=SUM(Orders!D2:D5)`, reads whatever rows stand there after a
sort. SortFill counts the ones it finds before you turn a table on. A lookup such as XLOOKUP, or a range over all the rows, stays right.

</details>
<details markdown="1"><summary>My sort column is a formula. Does it notice?</summary>

It does when a cell is edited. When a result changes by itself, as with TODAY() or an import, Google tells no add-on, so SortFill
offers to look once an hour as well.

</details>
<details markdown="1"><summary>What does not move?</summary>

Row heights, protected ranges, named ranges and conditional formatting set on single cells belong to the place, not to the row. An empty column ends a table: cells past it stay where they are
unless you add them. Rows in a closed group and cells merged over several rows cannot be sorted, and SortFill says so.
Google's own tables work too, but a filter set in the headings of such a table stops the sorting until you clear it.

</details>
<details markdown="1"><summary>Where does my data go?</summary>

Nowhere. Google's own sort moves the rows inside your spreadsheet, and SortFill has no server. The [privacy policy](/privacy/sortfill/) says what is kept.

</details>
<details markdown="1"><summary>I had AppendFill. What now?</summary>

SortFill takes AppendFill's place on the Google Workspace Marketplace™ on 23 February 2027. An AppendFill purchase unlocks
SortFill, or is refunded on request. The tabs AppendFill made stay in your spreadsheets.

</details>

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

[Privacy policy](/privacy/sortfill/) · [Terms of service](/terms/sortfill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
