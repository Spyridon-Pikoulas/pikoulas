---
layout: page
title: "GeoFill: Geocode Address to Lat Long Coordinates — Terms of Service"
permalink: /terms/geofill/
---

# GeoFill: Geocode Address to Lat Long Coordinates — Terms of Service

Last updated: 21 December 2026

These terms are between you and Spyridon Pikoulas, who makes GeoFill, an add-on for Google Sheets™.
Installing or using GeoFill means you accept them.

## The service

GeoFill geocodes addresses and coordinates in your spreadsheets through Google's geocoding
service. The number of lookups Google allows each day (1,000 on a personal Google account and
10,000 on Google Workspace™, at the time of writing) is set by Google, not by GeoFill.

Results come from Google Maps™. Your use of them is subject to the
[Google Maps/Google Earth Additional Terms of Service](https://maps.google.com/help/terms_maps/)
and the [Google Privacy Policy](https://policies.google.com/privacy). Geocoding is not always
right: check results that matter, and see each row's Match column. The list of rows worth checking
is a help, not a check of every row.

## Free plan and GeoFill Pro

From 25 November 2026, every account gets **250 address or coordinate lookups a day** free in the
sidebar, in place of the 25 or 100 in total and the 100 a day of before. Unused lookups do not
carry over. A result from GeoFill's shared cache still counts against this sidebar allowance.

From version 29 (5 December 2026), everyone using a spreadsheet shares **250 free lookups
a day** for `=GEOCODE()` and `=REVERSE_GEOCODE()` in that spreadsheet. A cached answer
uses no Google Maps quota and does not count against this formula allowance. Results
can stay in the shared cache for up to six hours.
Before version 29, those two formulas are part of GeoFill Pro.

GeoFill Pro removes the free caps and adds the `=DISTANCE()`, `=DRIVE_TIME()`, from version 29
`=DISTANCE_MATRIX()` and from version 31 `=NEAREST()` formulas, distance and drive time in the sidebar, and the use of your own Maps
Platform key. Distances and times are Google's routes, by car or, from version 29, the way of travel
a formula gives (walking, bicycling or transit), without traffic, and are estimates.
`=NEAREST()` measures in a straight line between the coordinates Google's geocoder returns, not
along roads, and is an estimate too.
New purchases are a $9 one-time unlock per Google account, paid through Stripe at the price shown
before you pay, plus any tax due. The one-time purchase has no subscription or automatic renewal.
Google's own quotas still apply; any Maps Platform charges for your key are separate.

For a one-time purchase, Pro formula access in each spreadsheet needs a successful plan
check at least every 30 days. Open GeoFill and use **Refresh geocoding formulas** if asked.
A successful check can renew the date. Reopening the spreadsheet alone or a billing outage
cannot extend it. When it expires, the free allowance for `=GEOCODE()` and
`=REVERSE_GEOCODE()` still applies. Pro formulas may ask for a new check when they next
recalculate. Existing displayed results may remain until then. There is no renewal charge.

Existing monthly or yearly subscriptions and seven-day trials keep their original price,
scheduled billing and cancellation terms. They renew automatically until cancelled through
Manage subscription in the sidebar. Cancel before a trial ends to avoid its first charge; a
cancelled paid subscription runs to the end of its paid period. Legacy formulas retain their
existing three-day grace after the subscription or trial period ends. A one-time purchase is
available after the existing entitlement ends; it does not cancel a subscription. If both exist,
recurring billing stays visible and manageable in the sidebar.

Any payment can be refunded within 14 days: write to the address below with the email you paid
with. A full one-time refund or a disputed payment removes that purchase's account access when
a successful Stripe check detects it; a partial refund does not. Plan checks are normally cached
for up to six hours, and an unavailable billing service can delay detecting a refund. Formulas
already verified in a spreadsheet can keep working until their existing 30-day date expires.
No source data or formulas are deleted when access expires.

## Your part

Use GeoFill lawfully and within Google's terms. Don't try to get around the free plan's limit or
the plan check.

## Warranty and liability

GeoFill is provided as it is, without warranty of any kind. To the extent the law allows, we are
not liable for indirect or consequential loss, and our total liability is limited to what you paid
for GeoFill in the 12 months before the claim. Nothing here limits rights you have as a consumer
that cannot be limited.

## Changes

We may change these terms or GeoFill's prices. A new price applies to new purchases; existing
subscriptions follow their original price-change terms, with notice before their next billing
period. The date at the top shows the latest version. Danish law governs these terms.

## Contact

[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
