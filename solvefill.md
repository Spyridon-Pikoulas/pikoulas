---
layout: page
title: "SolveFill: What-If Analysis, Goal Seek & Solver"
permalink: /solvefill/
theme: addons
---

<div class="product"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/solvefill-icon.webp" width="128" height="128" alt=""><h1>SolveFill: What-If Analysis, Goal Seek &amp; Solver</h1></div><p class="line">What-If Analysis for Google Sheets™: Goal Seek, data tables, scenarios and a linear and integer Solver like Excel's, free; nonlinear free up to 10 variable cells. Every answer checked in your sheet.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/solvefill_whatif_analysis_goal_seek_solv/205852571604">Install free</a></div><p class="links"><a href="/privacy/solvefill/">Privacy policy</a> &middot; <a href="/terms/solvefill/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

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
- **Nonlinear models**: choose Nonlinear for formulas that are not proportional to the variable
  cells, with up to 50 variable cells and 200 constraints. SolveFill searches from the values your
  cells hold now and writes the best it found; it does not show that nothing better exists, and
  other starting values may find a better one.
- **Every answer checked**: SolveFill writes the answer, recalculates your sheet and checks every
  constraint and the objective before showing it. A model that is not linear is named by its cell
  and left as it was, and can be solved as nonlinear. A data table whose formulas would read its own
  results is left as it was.
- **Your values come back if you want them**: keep the solution, the table or the scenario shown, or
  restore your original values. An optional Answer Report on a new sheet shows each constraint's
  status and slack.
- **Sensitivity Report (Pro)**: Excel's report on a new sheet for a Max or Min model without int
  or bin: each variable cell's reduced cost and its objective coefficient's allowable increase and
  decrease, and each constraint's shadow price and its right-hand side's; for a nonlinear model,
  the reduced gradients and Lagrange multipliers.

Not in this version: the Limits report, and nonlinear models with int or bin.

## Plans

- **Free**: Goal Seek, data tables, scenarios and their summaries, and linear and integer solves,
  unlimited; nonlinear solves and Sensitivity Reports on models of up to 10 variable cells,
  unlimited; on larger models, 3 of those Pro runs in total per Google account. A solve that finds
  no answer uses none.
- **SolveFill**: $9 once per Google account for unlimited nonlinear solves and Sensitivity Reports
  at any size. No subscription. Refunds within 14 days. See the [terms](/terms/solvefill/).

**[Install free](https://workspace.google.com/marketplace/app/solvefill_whatif_analysis_goal_seek_solv/205852571604)**

Open it from **Extensions > SolveFill** in
any spreadsheet.

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

Microsoft and Excel are trademarks of Microsoft Corporation. SolveFill is not affiliated with,
sponsored or endorsed by Microsoft.

[Privacy policy](/privacy/solvefill/) · [Terms of service](/terms/solvefill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
