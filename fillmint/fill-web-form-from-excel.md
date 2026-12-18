---
layout: page
title: "How to fill a web form from an Excel spreadsheet"
description: "Entering spreadsheet rows into a web form one by one? The free ways to do it, what to check before trusting a tool with hundreds of rows, and how Fillmint does it."
permalink: /fillmint/fill-web-form-from-excel/
theme: extensions
---

# How to fill a web form from an Excel spreadsheet

Fillmint is retired. Its steps below remain for existing installations; new Web Store
installations are not available while its listing is unpublished. Existing Pro rights remain.
See [retirement and support](/fillmint/).

You have a spreadsheet of people, orders or products and a website that takes them one form at a
time. Whatever tool you use, the work is the same: match each column to a field, fill the form for
one row, submit, check it saved, and move to the next row.

## 1. Get the spreadsheet ready

- One row per entry, one column per field, and the column names in the first row.
- Write values the way the form offers them: the dropdown's own wording ("United Kingdom", not
  "UK"), and yes/no for checkboxes.
- Add a column for anything that differs per row. A value that is the same every time can live in
  the tool instead.
- Keep a copy. A tool that fills hundreds of rows can submit hundreds of mistakes.

## 2. The free ways

| Option | Useful for | Check before relying on it |
| --- | --- | --- |
| Copy and paste | A handful of rows | Slow and easy to slip a row |
| Your browser's own autofill | Name, email and address fields | It fills one saved profile, not spreadsheet rows |
| Desktop automation, such as Power Automate for desktop on Windows | Building your own flow from Excel to a web page | You build and maintain the flow yourself |
| Excellent Data Filler (Chrome) | Rows from Excel or Google Sheets into forms, free, with a scheduler | Its setup and sign-in; read its reviews for your kind of site |
| Auto Clicker - AutoFill (Chrome) | Step automations with a recorder | Google Sheets is in its paid Pro plan |

The extension details come from each publisher's store listing, read on 29 November 2026. This guide
is written by Fillmint's developer.

## 3. One row per click with Fillmint (free)

1. In an existing Fillmint installation, open the form, fill it in by hand once and press
   **Save this form** in Fillmint's toolbar button.
2. In the form's **Spreadsheet** tab, choose your .xlsx or CSV file, paste rows copied from any
   spreadsheet, or paste a Google Sheets link shared as "Anyone with the link". The file stays on
   your computer.
3. Press **Match fields to spreadsheet columns**, or type `{Column name}` into a step's value. The
   preview ticks the columns your steps use and names any they ask for that the sheet lacks.
4. In the toolbar button, **Fill row 1** fills the form from the first row. Check it, submit, and
   the button moves on to row 2.

## 4. Every row by itself, checked (Fillmint Pro)

A run opens the form fresh for each row, fills it, submits and then waits for proof the entry saved:
a new page, a thank-you message, a cleared form, or the text or element you name. If error text you
listed shows ("already exists"), the row fails with that reason. A failed row is tried again, and
the run pauses after several failures in a row instead of working through the rest of your list on
a broken page.

If Chrome closes mid-run, Fillmint offers to resume from the first unfinished row. When the run ends,
**Results CSV** gives your rows back with a status, error, time and number of tries for each, so you
can fix the failed ones and run just those again. Runs can be limited to a row range or rows
matching a filter, skip rows an earlier run saved, and run on a schedule while Chrome is open.

Not affiliated with Microsoft or Google.
