---
layout: page
title: "SolveFill: What-If Analysis, Goal Seek & Solver"
permalink: /solvefill/
theme: addons
---

<div class="product" style="--c:#3a2f5b"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/solvefill-icon.webp" width="128" height="128" alt=""><h1>SolveFill: What-If Analysis, Goal Seek &amp; Solver</h1></div><p class="line">What-If Analysis for Google Sheets™: Goal Seek, data tables, scenarios and a linear and integer Solver like Excel's, free; nonlinear free up to 10 variable cells. Every answer checked in your sheet.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/solvefill_whatif_analysis_goal_seek_solv/205852571604">Install free</a></div><p class="links"><a href="/privacy/solvefill/">Privacy policy</a> &middot; <a href="/terms/solvefill/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/solvefill-1.webp" width="1280" height="800" alt="SolveFill: What-If Analysis, Goal Seek &amp; Solver screenshot" loading="lazy"><img class="shot" src="/media/solvefill-2.webp" width="1280" height="800" alt="SolveFill: What-If Analysis, Goal Seek &amp; Solver screenshot" loading="lazy"><img class="shot" src="/media/solvefill-3.webp" width="1280" height="800" alt="SolveFill: What-If Analysis, Goal Seek &amp; Solver screenshot" loading="lazy"><img class="shot" src="/media/solvefill-4.webp" width="1280" height="800" alt="SolveFill: What-If Analysis, Goal Seek &amp; Solver screenshot" loading="lazy"><img class="shot" src="/media/solvefill-5.webp" width="1280" height="800" alt="SolveFill: What-If Analysis, Goal Seek &amp; Solver screenshot" loading="lazy"><img class="shot" src="/media/solvefill-6.webp" width="1280" height="800" alt="SolveFill: What-If Analysis, Goal Seek &amp; Solver screenshot" loading="lazy"></div>


SolveFill is an add-on for Google Sheets™ with Excel-style What-If Analysis: Goal Seek, data tables,
scenarios and a solver for linear, integer and nonlinear models, using the fields of the Goal Seek,
Data Table, Scenario Manager and Solver dialogs in Microsoft Excel.

- **Goal Seek**: make a formula cell show the value you want by changing one input cell, usually in
  a handful of recalculations. Free, as often as you like.
- **Data tables**: see what a formula gives for each value of one input, or each pair of values of
  two, laid out as in Excel. SolveFill tries each value in your sheet and writes the results into
  the table as values. Up to 1,000 values per table.
- **Scenarios**: save named sets of values for your changing cells, show any of them in the sheet,
  and make a Scenario Summary on a new sheet with each changing and result cell under each scenario.
- **Linear and integer solver**: maximize, minimize or reach a value with up to 1,000 variable
  cells, constraints with <=, = and >=, and whole-number (int) or yes/no (bin) variables. Models
  are solved by Google's LinearOptimizationService inside Apps Script, and your spreadsheet's
  contents are sent to no service but Google's.
- **Nonlinear models.** For curved relationships such as profit and price, use up to 50
  continuous variable cells and 200 constraints. SolveFill searches from your starting values
  and writes the best answer it finds. Other starting values may give a better answer.
- **Every answer checked.** Solver recalculates the answer and checks the objective and
  constraints in your sheet. Request an Answer Report to see each constraint's status and slack.
- **Sensitivity Report (Pro).** For continuous Max or Min models, see reduced costs, shadow
  prices and allowable changes on a new sheet. Linear reports allow up to 500 constraints.
  Nonlinear reports show reduced gradients and Lagrange multipliers.

## Keep or restore your values

SolveFill tries values in your cells. Let the run finish before editing the model or switching
tabs. **Saved original values** shows what was there before. Editors share one recovery record,
and the next run can replace it.

- **Keep** leaves the cells as they are and discards the record for everyone.
- **Restore original values** checks the sheet and the written values. It refuses to overwrite
  formulas, even if they show the same number. If it stops partway through, check each range.
- **After an interruption**, reopen SolveFill in the same spreadsheet. Allow six minutes for
  saved originals to appear. For an unfinished write or an older record, put back any values
  you need by hand before choosing **Keep current values**. If the record is damaged, use
  **File > Version history** and contact support.

A stale or expired step needs a fresh run. Check the cells first. A failed report may leave a
new tab open, so return to the model tab before retrying. Direct edits between checks and
changes to other cells used by your formulas can go undetected.

## Plans

- **Free**: Goal Seek, data tables, scenarios and their summaries, and linear and integer solves,
  unlimited. Nonlinear solves and Sensitivity Reports are free up to 10 variable cells. On
  larger models they share three free runs in total per Google account. You use none if a
  solve finds no answer or a failed report rolls back the answer.
- **SolveFill**: $9 once per Google account for unlimited nonlinear solves and Sensitivity Reports
  within the model limits. No subscription. Refunds within 14 days. See the [terms](/terms/solvefill/).

**[Install free](https://workspace.google.com/marketplace/app/solvefill_whatif_analysis_goal_seek_solv/205852571604)**

Open it from **Extensions > SolveFill** in
any spreadsheet.

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

Microsoft and Excel are trademarks of Microsoft Corporation. SolveFill is not affiliated with,
sponsored or endorsed by Microsoft.

[Privacy policy](/privacy/solvefill/) · [Terms of service](/terms/solvefill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
