---
layout: page
title: "RouteFill: Drive Time & Distance Between Addresses"
permalink: /routefill/
wide: true
theme: addons
---

# RouteFill: Drive Time & Distance Between Addresses

RouteFill fills in the driving distance, the drive time and the cost of every trip in a Google
Sheets™ list, and makes mileage logs, routes and distance tables from it.

<section class="split" markdown="1">
<div markdown="1">

## Two columns of addresses, one click

1. Open your list and choose **Extensions > RouteFill > Distance and time for each row**.
2. Check the two address columns RouteFill picked. Street, city and postcode in separate columns are
   joined, and one address can be typed for the whole list.
3. Click **Work out distances**. The answers land in columns beside your list, as plain numbers you
   can sort and add up.

</div>

![A list of deliveries with distance, drive time, cost and a map link on every row, beside RouteFill's panel](/media/routefill/rows.webp)

</section>

<div class="plans" markdown="1">
<div markdown="1">

### A cost for every trip

Your rate per mile or kilometer plus a fee per trip. One way, there and back, or with a stop on the way.

</div>
<div markdown="1">

### Traffic, tolls and highways

The time in the traffic Google expects now, at an hour you choose, or at the date and time in each
row. Leave out toll roads or highways. By car, bike, foot or transit.

</div>
<div markdown="1">

### Wrong addresses get noticed

Where Google Maps seems to have used another place than the one in your row, or a street comes without
its town, a **Check** column says which place was used.

</div>
</div>

<section class="split" markdown="1">
<div markdown="1">

## A mileage log from a list of visits

Give RouteFill the places you went to and the date of each. It lists every drive of the day in order,
with the ones out from your home or office and back, and totals them by day, week or month. A list with
a From and a To in each row works too: every row is then one drive.

The client, the purpose and any other column you choose come along.

The rate sits in one cell: change it and every amount follows. Commutes can be listed without an amount.

</div>

![A mileage log with date, from, to, miles, time and amount, and totals for each month](/media/routefill/log.webp)

</section>

<section class="split" markdown="1">
<div markdown="1">

## Your stops in a better order

Up to 100 stops on a route, or a route for each driver or day of the list. You get arrival times with
the minutes you spend at each stop, a map, and links that open the route in Google Maps. Scan the code
beside it to have it on your phone; a route of more than 10 drives comes in parts, each with its code.

RouteFill also says how much shorter it is than the order you had.

</div>

![A route of 9 stops with arrival times, its map and a code to scan](/media/routefill/route.webp)

</section>

<section class="split" markdown="1">
<div markdown="1">

## The closest place, or every distance

Which store, depot or technician is closest to each customer by road, in distance or in time, with its
name and address. Up to five for each customer, from a list of up to 1,000.

Or a colored table of every place against every other, up to 10,000 distances.

</div>

![A colored distance table, and the closest store for each customer](/media/routefill/compare.webp)

</section>

<section class="split" markdown="1">
<div markdown="1">

## Or type a formula

`=TRIP_MILES(A2, B2)`, `=TRIP_KM` and `=TRIP_MINUTES` give plain numbers, for one trip or a whole
column at once. Add `"round trip, avoid tolls"`, or a cell with the time you leave. Where your
spreadsheet writes 1,5 for one and a half, put `;` between the parts instead of `,`.

`=TRIP_TABLE`, `=TRIP_CLOSEST`, `=TRIP_DIRECTIONS` and `=TRIP_LINK` do the rest. **Turn into
values** keeps the numbers and drops the formulas.

</div>

![TRIP_MILES filling a column with round trips](/media/routefill/formulas.webp)

</section>

## Free, or $9 once

<div class="plans" markdown="1">
<div markdown="1">

### Free

**30 trips a month** with everything on, in the panel for your Google account, and as many in the
formulas of each spreadsheet. The same trip again is not counted, and neither is the sample.

</div>
<div markdown="1">

### RouteFill Pro, $9 once

No monthly limit, in the panel and in the formulas of the spreadsheets you open RouteFill in. One payment per
Google account, no subscription or renewal, refunds within 14 days. See the [terms](/terms/routefill/).

</div>
</div>

## Questions

<details markdown="1"><summary>What counts as a trip?</summary>

From one address to another, once a month however often you ask for it. There and back is one
trip. In a mileage log every different drive counts, in a table every distance, and in a route every
drive between two stops. Finding the closest place counts one for each address, however long the list it is compared with.
Addresses Google Maps cannot find are not counted.

</details>
<details markdown="1"><summary>How many can I do in a day?</summary>

Google gives every account a daily number of trips that no add-on can raise: about 1,000 on a personal
account and 10,000 on Google Workspace™, shared with your other add-ons and scripts. Finding the closest place
asks Google for several trips per address. When the limit is reached RouteFill says so, keeps
what is done and goes on from there the next day.

</details>
<details markdown="1"><summary>A list is longer than my free trips. What happens?</summary>

RouteFill says so before it starts. The first rows are filled up to the limit, the rest stay as they
are, and running it again next month or with Pro goes on where it stopped. A route is made only when
all of its trips are covered.

</details>
<details markdown="1"><summary>My formulas show an error after a while. Why?</summary>

The 30 free formula trips of that spreadsheet are used this month, or Google's daily limit is. Point at the cell to read
which. RouteFill shows an error instead of a blank so that a total over the column cannot leave trips
out unseen. **Extensions > RouteFill > Unlock Pro** goes on at once, and **Formulas > Work them
out again** the next day or month.

</details>
<details markdown="1"><summary>How sure are the distances?</summary>

They are the routes Google Maps suggests, rounded to a tenth of a mile or kilometer. Google Maps may show
another route at another hour. RouteFill marks addresses that look misread, but it can miss one, so
check the ones that matter. A postcode of digits alone is read in the country of your spreadsheet's
settings, and the panel shows which one. It gives no toll amounts, and traffic only for driving.

</details>
<details markdown="1"><summary>Is it the very best order of stops?</summary>

Google orders up to 25 stops at once. For longer routes RouteFill first lines the stops up by where
they lie and has Google order each part, so it is a good order, not always the shortest possible one.

</details>
<details markdown="1"><summary>Is the mileage log fit for my taxes?</summary>

It lists the date, the places, the distance and the amount at your own rate, with the client, the purpose or
other columns you keep from your list. The rate is yours to set, and which drives you may claim, and what a
record must say, depend on your country.

</details>
<details markdown="1"><summary>Where do my addresses go?</summary>

To Google Maps, through Google's own service in Sheets™, and nowhere else. The [privacy
policy](/privacy/routefill/) says what is kept and for how long.

</details>
<details markdown="1"><summary>I had PacketFill. What now?</summary>

RouteFill takes PacketFill's place on the Google Workspace Marketplace™ on 19 January 2027. A PacketFill purchase unlocks
RouteFill, or is refunded on request.

</details>

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

[Privacy policy](/privacy/routefill/) · [Terms of service](/terms/routefill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
