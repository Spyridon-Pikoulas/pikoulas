---
layout: page
title: "SolveFill: What-If Analysis, Goal Seek & Solver — Terms of Service"
permalink: /terms/solvefill/
---

# SolveFill: What-If Analysis, Goal Seek & Solver — Terms of Service

Last updated: 7 December 2026

These terms are between you and Spyridon Pikoulas, who makes SolveFill, an add-on for Google
Sheets™. Installing or using SolveFill means you accept them.

## The service

SolveFill finds values for cells of your spreadsheet and shows what your formulas give for other
inputs. Goal Seek changes one cell until a formula cell shows the value you ask for. The solver
finds the variable cells' values that maximize, minimize or reach a value of an objective cell
within your constraints, for linear and integer models. With the nonlinear method it searches from
the values those cells hold and writes the best values it found. It does not show that no better
ones exist, and other starting values may give another answer. A data table puts each value you list
into an input cell and writes what your formulas show for it. Scenarios save named sets of values
for cells, put them back in, and summarize them. Its fields are those of the Goal Seek, Data Table,
Scenario Manager and Solver dialogs in Microsoft Excel. Check results that matter before you rely on
them.

SolveFill writes into the cells you name as the ones to change. While it reads a model, searches a
nonlinear one, fills a data table or makes a Scenario Summary, it changes them and puts them back. A
solve then writes the answer there, and showing a scenario writes its values. You keep these or
replace them with your original values using Restore, as long as the cells still hold what was
written.

An answer that fails its check in the sheet is not kept: the original values are put back. A data
table's results are written into the table as values, which Restore also takes back. If the table's
own formulas change once the results are in, the results are not kept. The optional Answer Report,
the Scenario Summary, the sample model and, from version 18, the Sensitivity Report are written to new sheets.

Microsoft and Excel are trademarks of Microsoft Corporation. SolveFill is not affiliated with,
sponsored or endorsed by Microsoft.

## If a run is interrupted

Before a Goal Seek, solve, data table, scenario shown or Scenario Summary first changes a cell, SolveFill keeps a copy of the original values in the
spreadsheet's own storage for SolveFill, until you choose Keep or Restore. A solve or data table runs on Google's servers in steps, and each step puts the cells back before it ends, so closing the
sidebar or losing your connection leaves your values as they were, or with the answer written.
If the sidebar closed after an answer was written, the next time you open SolveFill in that
spreadsheet it offers Keep or Restore.

If Google stops a step before it ends (for example, when it runs past Google's time limit), the
cells can be left holding values SolveFill was trying. The next time you open SolveFill in that
spreadsheet, at least six minutes later, it names those cells and offers to restore the copy over
whatever they hold then, or to keep them as they are; it changes no cells until you choose.
This cannot always be done automatically: if the copy could not be kept, SolveFill changes nothing,
and if the copy was lost or you want values from before later edits, use **File > Version
history** in Sheets to see and restore earlier versions.

## Free use and the one-time purchase

Goal Seek, data tables, scenarios and their summaries, and linear and integer solves are free and
unlimited. From 26 November 2026, each Google account gets **3 nonlinear solves free in total**,
whatever runs it used before. From version 18, a solve with the Sensitivity Report, linear or not, uses one of the same 3. From 7 December 2026, a nonlinear solve or Sensitivity Report on a model of up to 10 variable cells is free and uses none of them. One is used when its answer is written and checked in the sheet. A
solve that finds no answer, or that SolveFill refuses before writing, uses none. A request with an
uncertain outcome keeps its reserved solve unavailable; it is not automatically refunded or
repeated. If that happens, write to us and we will restore it.

After that, SolveFill is a $9 one-time unlock per Google account for unlimited nonlinear solves (from version 18, and Sensitivity Reports) at any size,
paid through Stripe at the price shown before you pay, plus any tax due. Accounts that bought
SolveFill before 26 November 2026 have them. There is no subscription or automatic renewal. Models
of up to 1,000 variable cells (with the nonlinear method, 50, and 200 constraints) and 10,000 cells
read, and data tables of up to 1,000 values to try and 10,000 cells, are supported, and Google's
service limits apply to free and paid use.

Any payment can be refunded within 14 days: write to the address below with the Google account
email used for the purchase. A full refund or dispute removes the unlock when a later billing
check finds it; checks are normally cached for six hours, so this is not instant.

## Your part

Use SolveFill lawfully and within Google's terms. Don't try to get around the free limit or the
purchase check.

## Warranty and liability

SolveFill is provided as it is, without warranty of any kind. To the extent the law allows, we are
not liable for indirect or consequential loss, and our total liability is limited to what you paid
for SolveFill in the 12 months before the claim. Nothing here limits rights you have as a consumer
that cannot be limited.

## Changes

We may change these terms or SolveFill's price. A new price applies to future purchases. The date
at the top shows the latest version. Danish law governs these terms.

## Contact

[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
