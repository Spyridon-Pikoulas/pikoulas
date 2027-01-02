---
layout: page
title: "SolveFill: What-If Analysis, Goal Seek & Solver — Terms of Service"
permalink: /terms/solvefill/
---

# SolveFill: What-If Analysis, Goal Seek & Solver — Terms of Service

Last updated: 22 December 2026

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

SolveFill tries values in your cells while it calculates. Avoid editing the model or switching
tabs during a run. Ask other editors to wait too. SolveFill normally puts temporary values back
and leaves the answer, table results or scenario you requested. It tries to undo changes if a
check fails. An error or simultaneous edit can leave some cells changed. Tables contain values,
so fill them again when inputs or formulas change. Reports, summaries and examples use new tabs.

Microsoft and Excel are trademarks of Microsoft Corporation. SolveFill is not affiliated with,
sponsored or endorsed by Microsoft.

## Keep, Restore and interruptions

Editors share one recovery record per spreadsheet. A new run can replace it. **Keep** leaves
the cells as they are and discards the record for everyone. **Restore** writes saved originals
back to the cells. Check for later edits first. Closing the sidebar does not stop a running
step. Reopen SolveFill in the same spreadsheet. If a step was interrupted, allow six minutes
for the record to become available. Cells may still contain trial values.

- **Version 22.** Restore can overwrite later edits, including a formula showing the same
  value or any edit after an interrupted write. A table interrupted during its final write
  can lack a saved copy of the previous results. Reopen an old sidebar before using Keep
  or Restore. If unsure, check **File > Version history** and recover the values by hand.
- **From version 23.** Restore checks the current record, the sheet and the written values.
  It refuses formulas even when the displayed value matches. It can stop partway through if
  cells change. Reopen a stale sidebar. For an interrupted write or an older record without a
  checksum, review **Saved original values**, put back any values you need by hand, then choose
  **Keep current values**. In recovery-only mode, use **Review saved values** for the same
  manual process. If cleanup was interrupted, reopen SolveFill. A damaged record blocks Keep,
  Restore and replacement. Use version history and contact support.

A step can expire or be replaced. Check the cells and any report tab, return to the model tab
and start again. A failed report may leave its new tab open. SolveFill cannot prevent direct
edits between checks or detect every change to cells used indirectly by a formula.

## Free use and the one-time purchase

Goal Seek, data tables, scenarios and their summaries, and linear and integer solves are free and
unlimited. From 26 November 2026, each Google account gets **3 nonlinear solves free in total**,
whatever runs it used before. From version 18, a solve with a Sensitivity Report uses one
of the same three runs. Since 7 December 2026, models with up to 10 variable cells use none.

On larger models, a nonlinear solve or Sensitivity Report counts once when the answer is
written and checked. A solve with no answer or a refusal before writing uses none. In version
22 a nonlinear solve can count even if a report then fails. From version 23 a failed report
that rolls back the answer uses none. A request with an
uncertain outcome keeps its reserved solve unavailable; it is not automatically refunded or
repeated. If that happens, write to us and we will restore it.

After that, a one-time $9 payment per Google account unlocks unlimited nonlinear solves and
Sensitivity Reports within the model limits. Accounts that bought SolveFill before 26 November
2026 already have this access. You pay through Stripe at the price shown before you pay, plus
any tax due. There is no subscription or automatic renewal.

The same limits apply to free and paid use. Linear and integer models allow up to 1,000
variable cells. Nonlinear models allow up to 50 continuous variable cells and 200 constraints.
SolveFill reads up to 10,000 model output cells. Sensitivity Reports require a continuous Max
or Min model. Linear Sensitivity Reports allow up to 500 constraints. Data tables allow up to
1,000 settings and 10,000 cells. Google's service limits also apply.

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
