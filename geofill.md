---
layout: page
title: "GeoFill: Geocode Address to Lat Long Coordinates"
permalink: /geofill/
theme: addons
---

<div class="product"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/geofill-icon.webp" width="128" height="128" alt=""><h1>GeoFill: Geocode Address to Lat Long Coordinates</h1></div><p class="line">Geocode addresses to latitude &amp; longitude for Google Sheets™: every point with how exact it is. Several address columns, reverse geocoding, postcode zeros kept.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/geofill_geocode_address_to_lat_long_coor/357197783759">Install free</a></div><p class="links"><a href="/privacy/geofill/">Privacy policy</a> &middot; <a href="/terms/geofill/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/geofill-1.webp" width="1280" height="800" alt="GeoFill: Geocode Address to Lat Long Coordinates screenshot" loading="lazy"><img class="shot" src="/media/geofill-2.webp" width="1280" height="800" alt="GeoFill: Geocode Address to Lat Long Coordinates screenshot" loading="lazy"><img class="shot" src="/media/geofill-3.webp" width="1280" height="800" alt="GeoFill: Geocode Address to Lat Long Coordinates screenshot" loading="lazy"></div>


GeoFill is an add-on for Google Sheets™ that turns a column of addresses into latitude, longitude
and a clean formatted address, and coordinates back into addresses, for the whole sheet at once.

- **From a sidebar**: pick the address column (or the latitude and longitude columns) and what to
  fill in: latitude, longitude, the full address, postcode, city, region, country. Each row also
  gets a Match: Exact, Street, Area, Approximate or Not found. Long lists carry on where they
  stopped. After the run GeoFill lists the rows worth checking: in another country than the rest,
  or far from the rest of the list.
- **Split addresses**: combine street, city, state, postcode and country columns in the order you
  choose. Check the joined example before running; empty parts are skipped and your input columns
  are preserved.
- **As a formula**: `=GEOCODE(A2)` or `=GEOCODE(A2:A500, "lat, lng, city")`, and
  `=REVERSE_GEOCODE(B2, C2)`, free up to 250 lookups a day in each spreadsheet.
- **Distance and drive time (Pro)**: `=DISTANCE(A2, B2)` in km or miles and `=DRIVE_TIME(A2, B2)` in
  minutes, or a Distance and Drive time column to one place from the sidebar.
  `=DISTANCE_MATRIX(A2:A11, B1:K1)` gives every origin to every destination, up to 100 pairs. The
  formulas also go by "walking", "bicycling" or "transit".
- **Nearest place (Pro)**: `=NEAREST(A2, D2:D50)` gives the nearest of a list of places, such as
  stores or depots, and how far it is in a straight line; `=NEAREST(A2:A500, D2:D50, 3)` gives the
  nearest three for each address.
- **Narrow access**: GeoFill only reaches the spreadsheet you use it in, never your other files.

It runs on Google's own geocoding service, within your account's daily allowance (1,000 lookups a
day on a personal account, 10,000 on Workspace).

## Plans

- **Free**: 250 address or coordinate lookups a day in the sidebar, and 250 formula lookups a day in
  each spreadsheet. See the [terms](/terms/geofill/).
- **GeoFill Pro**: $9 once per Google account. Removes GeoFill's free caps, adds distance, drive time,
  the distance matrix and the nearest place, and lets you use your own Maps Platform key. Google's quotas still apply; any charges for
  your key are separate.

For a one-time purchase, Pro's formulas need a successful plan check in each spreadsheet at least
every 30 days. Open GeoFill and click **Refresh geocoding formulas** if asked. Reopening the
spreadsheet alone cannot renew the check, and an unavailable billing service cannot extend it.
Existing subscriptions and trials keep their original renewal and cancellation terms. Manage
them from the sidebar; buy once after the existing entitlement ends. Buying once does not
automatically cancel a subscription.

Before filling rows, GeoFill checks which ones still need results. If your remaining free allowance
will not cover the job, choose whether to keep partial results now or cancel. By default,
already processed rows are skipped; empty inputs are always skipped. The preview does not reserve
allowance; each batch checks it again as it runs.

After you start a run, GeoFill remembers that tab's input columns, their order and your selected
options for your Google account. Reopen the sidebar to pick up the remaining rows. If the input
headers change or are ambiguous, choose the columns again. **Forget this tab's saved setup**
removes those saved choices.

[Install it from the Google Workspace™ Marketplace](https://workspace.google.com/marketplace/app/geofill_geocode_address_to_lat_long_coor/357197783759), then open it from **Extensions > GeoFill** in
any spreadsheet.

Starting with an empty tab? Choose **Create sample tab** in GeoFill for two public example
addresses in a new tab, then click **Geocode**. Your existing cells stay as they are. The two
lookups use your normal allowance.

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

[Privacy policy](/privacy/geofill/) · [Terms of service](/terms/geofill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
