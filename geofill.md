---
layout: page
title: "GeoFill: Geocode Address, Map Lat Long Coordinates"
permalink: /geofill/
theme: addons
---

<div class="product" style="--c:#10937d"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/geofill-icon.webp" width="128" height="128" alt=""><h1>GeoFill: Geocode Address, Map Lat Long Coordinates</h1></div><p class="line">Geocode addresses for Google Sheets™: latitude, longitude and a match rating for every row. Reverse geocoding too, and distances with Pro.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/geofill_geocode_address_to_lat_long_coor/357197783759">Install free</a></div><p class="links"><a href="/privacy/geofill/">Privacy policy</a> &middot; <a href="/terms/geofill/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/geofill-1.webp" width="1280" height="800" alt="GeoFill: Geocode Address, Map Lat Long Coordinates screenshot" loading="lazy"><img class="shot" src="/media/geofill-2.webp" width="1280" height="800" alt="GeoFill: Geocode Address, Map Lat Long Coordinates screenshot" loading="lazy"></div>


An add-on for Google Sheets™ that turns a list of addresses into coordinates, tells you which answers to look at twice, and puts the
list on a Google map. It works the other way too, from coordinates to addresses.

[Install GeoFill free](https://workspace.google.com/marketplace/app/geofill_geocode_address_to_lat_long_coor/357197783759) from Google Workspace™ Marketplace.

![A list of places in Google Sheets, and the same places on GeoFill's map, colored by kind](/media/geofill/preview.webp)

## From a list to a map

1. Open your spreadsheet, then **Extensions > GeoFill > Geocode addresses**. No list yet? Choose **Try it on a sample**.
2. Check the address column. If the address is split over street, town and postcode columns, GeoFill joins them and shows you how
   the first one reads.
3. Choose what to fill in, then **Get coordinates**. The answers go into columns beside your list. Nothing of yours is written over.
4. Look at what is under **Check**, then open the **Map**.

You can stop at any time and go on later, on another day too. Rows that are finished are not looked up again unless you ask.

## What you can get for each address

Latitude, longitude, the full address, street, neighborhood, city, postcode, county, region, country, country code, both coordinates in one cell, the place ID and a Google
Maps™ link. Names of regions and countries can come in the language you choose. For coordinates you get the address and the same parts.

Each row also gets a **Match**:

| Match | What it means |
| --- | --- |
| Exact | The address itself was found |
| Street | The place along the street is worked out from the house numbers around it |
| Area | The middle of a street, a park or a district |
| Approximate | A town, a postcode or a region |
| ... (partial) | Google read only a part of what the row says |
| Not found | Google has no place for it |
| Checked | You put it right or confirmed it |

## The rows worth a second look

A geocoder always answers something, even for a mistyped address. **Check** lists the rows that were not found, were read only in part, ended up on another street, or lie in another
country or far from the rest of your list, and says why.

Choose **Put it right**, correct the address, and pick the place you meant from Google's own readings. Or keep the row as it is. No later run writes
over a row that you have settled.

![The Check tab, where "100 Main St, Chatham" was found in another state and is put right](/media/geofill/check.webp)

## The map

**Map** shows the tab's places on a Google map, in a window over your spreadsheet. You need no API key.

- **Color by** any column, such as a status or a salesperson, and click a color to hide or show it.
- **Pins**, **Groups** with their number, or a **Heat** map. Road map, satellite or terrain.
- Click a pin for its row, or search the list. Drag a pin that is off, and its row is put right.
- **What is near a place?** draws a circle around an address or a pin, and can write how far each row is into the sheet.
- Keep it as a picture in the spreadsheet or a PNG, or as a KML or GeoJSON file.

**To share the map**, open the KML file in [Google My Maps](https://www.google.com/mymaps) under **Import**. The map is then yours, and you choose who sees it. GeoFill puts
no map of yours on the web.

![The places within 4 miles of Times Square](/media/geofill/near.webp)

## Formulas

| Formula | What it gives |
| --- | --- |
| `=GEOCODE(A2)` | Latitude and longitude, in two cells |
| `=GEOCODE(A2:A20, "city, region, postcode")` | Any of the parts, for one address or a column of them |
| `=GEOCODE(A2, "latitude, longitude", "de")` | The same, with one country preferred |
| `=REVERSE_GEOCODE(B2, C2)` | The address at a point |
| `=DISTANCE(A2, B2, "mi")` and `=DRIVE_TIME(A2, B2)` | Road distance and minutes (Pro). Add `"walking"`, `"bicycling"` or `"transit"` for another way of travel |
| `=DISTANCE_MATRIX(A2:A11, B1:K1)` | Every place to every other, up to 100 pairs (Pro) |
| `=NEAREST(A2, D2:D50, 3)` | The nearest three of a list and how far they are in a straight line (Pro) |

**Turn into values** keeps the answers and removes the formulas, so that they are never worked out again. If formulas show an error for a used-up limit, choose
**Work them out again** the next day.

## Free, or $9 once

| | Free | GeoFill Pro |
| --- | --- | --- |
| Lookups in the panel | 250 a day | No daily limit from GeoFill |
| Lookups in formulas | 250 a day in each spreadsheet | No daily limit from GeoFill |
| Places on a map | 100 | 5,000 |
| Distance and drive time, nearest places | | Included |
| Your own Google Maps key, for lists past Google's daily limit | | Included |
| Everything else | Included | Included |

Pro is **$9 once** per Google account: no subscription, no renewal. Refunds within 14 days. The free lookups start again at midnight UTC. A
repeated address and one that anyone looked up within the last six hours use none.

Google has limits of its own for both plans: 1,000 lookups a day on a personal account and 10,000 on Workspace. A longer list goes on the next day, or with your own Google Maps key,
which Google bills to you.

After a one-time purchase, the Pro formulas need GeoFill opened in the spreadsheet once every 30 days. If you have a monthly or yearly subscription or a trial from before, it
keeps its price and terms, and **Manage subscription** in the panel cancels it. Buy once after it ends, so that you don't pay twice.

## If something looks wrong

- **Places are in the wrong country or state:** under **More options**, choose the country or add a text to every address, such as `Austin, TX, USA`. Then tick
  **Look finished rows up again**.
- **Your headings are not in row 1:** choose their row in the panel.
- **A column of mine has the same name as a result:** GeoFill leaves it alone and puts its own beside it, such as **City (GeoFill)**.
- **"Google's limit of lookups for your account is used for today":** go on tomorrow, or with your own Google Maps key; the finished rows stay.
- **An address is exact, but mail does not arrive:** a match says where a place is, not that mail can be delivered there.
- [The add-on will not open, or uses the wrong Google account](/google-workspace-add-on-wrong-account/)

## Your list stays yours

GeoFill opens only the spreadsheet you use it in. The addresses go to Google's Maps service to be looked up, and we never receive them. Stripe takes the payment
and receives your email address, nothing from your sheet.

[Privacy policy](/privacy/geofill/) · [Terms of service](/terms/geofill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
