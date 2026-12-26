---
layout: page
title: "GeoFill: Geocode Address to Lat Long Coordinates"
permalink: /geofill/
theme: addons
---

<div class="product" style="--c:#10937d"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/geofill-icon.webp" width="128" height="128" alt=""><h1>GeoFill: Geocode Address to Lat Long Coordinates</h1></div><p class="line">Geocode addresses for Google Sheets™. Get latitude, longitude and a match rating, reverse geocode coordinates, or calculate driving distances with Pro.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/geofill_geocode_address_to_lat_long_coor/357197783759">Install free</a></div><p class="links"><a href="/privacy/geofill/">Privacy policy</a> &middot; <a href="/terms/geofill/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/geofill-1.webp" width="1280" height="800" alt="GeoFill: Geocode Address to Lat Long Coordinates screenshot" loading="lazy"><img class="shot" src="/media/geofill-2.webp" width="1280" height="800" alt="GeoFill: Geocode Address to Lat Long Coordinates screenshot" loading="lazy"></div>


GeoFill for Google Sheets™ turns addresses into latitude and longitude and coordinates back
into addresses. Choose **Extensions > GeoFill > Geocode addresses** to work on a list.

- **Set up your list.** Give the input columns unique headings in row 1. Select one address
  column or combine street, city, postcode and country in order. Check the joined example.
  GeoFill skips empty parts and reads address text as displayed, including leading zeros.
  For reverse geocoding, select your latitude and longitude columns.
- **Choose results.** Get coordinates, a formatted address, postcode, city, region, country
  or country code. Match shows Exact, Street, Area, Approximate or Not found. Some matches
  are partial. After the run, GeoFill can flag rows in another country or far from the rest.
- **Free formulas.** Enter `=GEOCODE(A2)` for a pair of coordinates, or
  `=GEOCODE(A2:A20, "lat, lng, city")` for several rows. `=REVERSE_GEOCODE(B2, C2)`
  gives an address. Everyone using the spreadsheet shares 250 free formula lookups a day.
  Cached answers do not count against this allowance. If you reach the limit, use
  **Refresh geocoding formulas** the next day.
- **Distance and drive time (Pro)**: `=DISTANCE(A2, B2)` in km or miles and `=DRIVE_TIME(A2, B2)` in
  minutes, or a Distance and Drive time column to one place from the sidebar.
  `=DISTANCE_MATRIX(A2:A11, B1:K1)` gives every origin to every destination, up to 100 pairs. The
  formulas also go by "walking", "bicycling" or "transit".
- **Nearest place (Pro)**: `=NEAREST(A2, D2:D50)` gives the nearest of a list of places, such as
  stores or depots, and how far it is in a straight line; `=NEAREST(A2:A500, D2:D50, 3)` gives the
  nearest three for each address.
- **Narrow access**: GeoFill only reaches the spreadsheet you use it in, never your other files.

## Filling and updating rows

GeoFill reuses matching result headings and adds missing ones. Keep Match, the selected
fields and any route columns together. Capitalization does not distinguish headings.
If an input already uses a result heading, the result gets a name such as **City (GeoFill)**.
A blank Match needs empty result cells. Formula cells, merged cells and cells you cannot
edit can block a run. To preserve your own columns or start fresh, rename the old result
headings, including Match, then choose **Use the current sheet**.

GeoFill checks for conflicts before offering to fill part of a list with your remaining
allowance. You can continue with those rows or cancel. The preview reserves no lookups.
Each batch checks the sheet and allowance again. Avoid sorting or editing until the run stops.

**Pick up where you stopped.** Run Geocode again to fill unfinished rows. Empty inputs
are skipped. A recognized Match, including Not found, still counts after an input edit.
GeoFill remembers the tab's input columns and order, selected fields, mode, region and
language for your Google account. Check the restored choices. If headings changed, choose
**Use the current sheet** and reselect the inputs. **Forget this tab's saved setup** removes
the tab's choices.

**Replace matched results.** Under **More options**, choose **Redo** and select all
previous result fields. Check **Start Redo at row** (normally 2). Each run asks before
replacing the selected results, including any manual edits. A recognized Match cannot
tell GeoFill who entered the data. If a replacement stops, the open sidebar keeps the next
starting row. After reopening, choose Redo and enter the starting row again. Check it if
rows moved.

**Add a route with Pro.** Enter one destination for all addresses and confirm it also
applies to any existing routes. GeoFill cannot verify previous destinations. To switch,
rename the old result headings and start a fresh set. Use Redo to add a route to matched
rows or to finish an incomplete route. Re-enter the destination and units when you resume.
GeoFill gets the address and route together before replacing that row.

## Plans

- **Free**: 250 sidebar lookups per account per day and 250 geocoding formula lookups
  per spreadsheet per day. Cached results save Google Maps quota but still count against
  the sidebar allowance. See the [terms](/terms/geofill/).
- **GeoFill Pro**: $9 once per Google account. Removes GeoFill's free caps, adds distance, drive time,
  the distance matrix and the nearest place, and lets you use your own Maps Platform key. Google's quotas still apply; any charges for
  your key are separate.

For a one-time purchase, Pro's formulas need a successful plan check in each spreadsheet at least
every 30 days. Open GeoFill and click **Refresh geocoding formulas** if asked. Reopening the
spreadsheet alone cannot renew the check, and an unavailable billing service cannot extend it.
Existing subscriptions and trials keep their original renewal and cancellation terms. Manage
them from the sidebar; buy once after the existing entitlement ends. Buying once does not
automatically cancel a subscription.

[Install it from the Google Workspace™ Marketplace](https://workspace.google.com/marketplace/app/geofill_geocode_address_to_lat_long_coor/357197783759), then open it from **Extensions > GeoFill** in
any spreadsheet.

Starting with an empty tab? Choose **Create sample tab** in GeoFill for two public example
addresses in a new tab, then click **Geocode**. Your existing cells stay as they are. The two
lookups use your normal allowance.

[Add-on will not open or uses the wrong Google account?](/google-workspace-add-on-wrong-account/)

[Privacy policy](/privacy/geofill/) · [Terms of service](/terms/geofill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
