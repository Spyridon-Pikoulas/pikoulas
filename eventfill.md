---
layout: page
title: "EventFill: Create & Import Events for Calendar™"
permalink: /eventfill/
theme: addons
---

<div class="product" style="--c:#5a1e3c"><p class="crumb"><a href="/addons/">Workspace add-ons</a></p><div class="title"><img class="icon" src="/media/eventfill-icon.webp" width="128" height="128" alt=""><h1>EventFill: Create &amp; Import Events for Calendar™</h1></div><p class="line">Turn sheet rows into events for Google Calendar™. Add or update 200 free each day.</p><div class="foot"><span class="price">Pro $9.00 once</span><a class="buy" href="https://workspace.google.com/marketplace/app/eventfill_create_import_events_for_calen/788813805407">Install free</a></div><p class="links"><a href="/privacy/eventfill/">Privacy policy</a> &middot; <a href="/terms/eventfill/">Terms of service</a> &middot; Support: <a href="mailto:spyridwn.pd@gmail.com">spyridwn.pd@gmail.com</a></p></div>

<div class="shots"><img class="shot" src="/media/eventfill-1.webp" width="1280" height="800" alt="EventFill: Create &amp; Import Events for Calendar™ screenshot" loading="lazy"><img class="shot" src="/media/eventfill-2.webp" width="1280" height="800" alt="EventFill: Create &amp; Import Events for Calendar™ screenshot" loading="lazy"><img class="shot" src="/media/eventfill-3.webp" width="1280" height="800" alt="EventFill: Create &amp; Import Events for Calendar™ screenshot" loading="lazy"><img class="shot" src="/media/eventfill-4.webp" width="1280" height="800" alt="EventFill: Create &amp; Import Events for Calendar™ screenshot" loading="lazy"></div>


An add-on for Google Sheets™ that puts a list of dates into Google Calendar™ and keeps the two in step. You see every change
before it is made, and you can take it back.

[Install EventFill free](https://workspace.google.com/marketplace/app/eventfill_create_import_events_for_calen/788813805407) from Google Workspace™ Marketplace.

![A course list in Google Sheets, and EventFill's panel with each event it will add](/media/eventfill/preview.webp)

## From a list to your calendar

1. Open your spreadsheet, then **Extensions > EventFill > Open EventFill**. No list yet? Choose **Try a sample** or
   **Empty event list**.
2. Choose the calendar and check what each column is. EventFill has worked most of it out from your headings.
3. Choose **See what will change**. You see each new event, each change and each row to fix. Nothing is sent yet.
4. Choose **Add events**. Each row gets a link to its event.

Changed something? Edit the row and send again: only its event is updated.

![The same list in Google Calendar](/media/eventfill/calendar.webp)

## What your columns can say

| Column | What you can write |
| --- | --- |
| Date | `2027-03-04`, `3/4/2027`, `4.3.2027`, `March 4, 2027`, or a date cell, with or without a time |
| Time | `9:30`, `9.30 pm`, `14h30`, or both times together: `9:00-10:30`. No time makes an all-day event |
| End | An end date, an end time, or a length such as `90 min` or `1:30` |
| Repeat | `every week until 2027-06-01`, `every 2 weeks on Mon, 10 times`, `monthly` |
| Reminder | `30 min`, `1 day, email 1 week`, `none` |
| Guests | Email addresses. They are emailed only if you tick **Email the guests** |
| Color | `Tomato`, `Sage`, `Blueberry`, ... or 1 to 11 |
| Calendar | The name of one of your calendars, where a row goes to another one |
| Time zone | `Europe/Paris` or `New York`, where a row is in another zone |

There are also columns for the place, description, busy or free, and private or public. For any of them you can type a text instead of
choosing a column, with headings in it: `{Client}: {Service}`.

**Is 3/4 March or April?** EventFill goes by the other dates in the column, then by your spreadsheet's language. If it can't be sure, it shows you how
it reads them and lets you switch.

## Nothing twice, nothing by surprise

- An event that is in the calendar already, with the same title and times, is linked to its row, not added again.
- An event that you deleted, moved or renamed in Google Calendar stays that way. The preview tells you, and puts the event back or changes the row only if you ask.
- If the sheet is edited between your look and your click, nothing is sent and you see the new preview.
- **Undo** puts back what the last run did. It works while the panel is open. An email that went to a guest can't be taken back.
- **Remove** deletes the events of the rows you select, or of the whole tab, after asking you. The rows stay, and Undo restores the events.
- Guests keep their answers when you edit a row, and guests, descriptions and places added in Google Calendar stay. A new date or start
  time asks guests to answer again, as it does in Google Calendar.
- Two people can send the same list at the same time: each row still has one event.

## From your calendar to a sheet

Under **Import**, choose one or more calendars and the days. The events arrive in a new tab with their dates, times, hours, place,
description, guests and color. **More columns** adds the guests' answers, who created an event and when, its last change, its link and more.

- **Update this tab** brings in later changes and new events. Rows you edited stay as they are.
- **Add up the hours** by title, guest, day, week, month or calendar.
- Edit the rows and send them back: the same events are updated.

![Events of two calendars in a sheet, with the hours added up](/media/eventfill/import.webp)

## Clashes

**Clashes** shows which rows overlap, and which overlap an event in the calendars you tick: with the same guest or place, or any two.
It names the calendars and days and asks before it reads them.

![Two lessons in the same room at the same time](/media/eventfill/clashes.webp)

## Free, or $9 once

| | Free | EventFill Pro |
| --- | --- | --- |
| Events added or updated | 200 a day | No daily limit |
| Events imported | 5,000 a day | No daily limit |
| Google Meet™ links | The first 3 | Every event |
| Clashes | The count and the first 3 | Up to 500 listed |
| Everything else | Included | Included |

Pro is **$9 once** per Google account: no subscription, no renewal. Refunds within 14 days. The free events start again at midnight UTC.
Rows that did not change, Undo and Remove use none. Google's own limits on Calendar still apply.

If you have a monthly or yearly subscription or a trial from before, it keeps its price and terms, and **Manage subscription** in the
panel cancels it. Buy once after it ends, so that you don't pay twice.

## If something looks wrong

- **Times are off by some hours:** the panel shows the time zone your times are read in. Change it there, or under **File > Settings** in your spreadsheet.
- **A row was not sent:** its **Calendar sync** cell and the panel give the reason.
- **"Not in the calendar":** the row's event was deleted, or is in another calendar. The preview offers to add it again.
- **You copied a linked row:** once you edit the copy, it gets an event of its own. For a whole copied tab, the preview offers to add its rows as new events.
- **Google says it is taking no more changes:** send again later. Rows that were sent are passed.
- [The add-on will not open, or uses the wrong Google account](/google-workspace-add-on-wrong-account/)

You can try it on two rows first: [download the practice workbook](/media/examples/eventfill/eventfill-example.xlsx), import it with
**File > Import**, set the spreadsheet's time zone to UTC and choose **See what will change**. It shows two new events, one of them all day, and nothing is
added until you say so.

## Your list and your calendar stay yours

EventFill opens only the spreadsheet you use it in. Your rows and events move between your sheet and your calendar inside Google, and we never
receive them. Stripe takes the payment and receives your email address, nothing from your sheet or calendar.

[Privacy policy](/privacy/eventfill/) · [Terms of service](/terms/eventfill/) · Support:
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com)
