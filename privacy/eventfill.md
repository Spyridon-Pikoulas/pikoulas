---
layout: page
title: "EventFill: Create & Import Events for Calendar™ — Privacy Policy"
permalink: /privacy/eventfill/
---

# EventFill: Create & Import Events for Calendar™ — Privacy Policy

Last updated: 1 January 2027

EventFill is an add-on for Google Sheets™ that makes Google Calendar™ events from the rows of a
sheet, imports calendars' events into a sheet, and deletes the events of rows when you ask it to. This policy says
what it does with data, including the Google user data it receives.

## What Google user data EventFill accesses

- **The spreadsheet you use it in** (scope `spreadsheets.currentonly`). EventFill reads its
  headings, the first rows of the tab, to suggest what each column is, and the columns you pick. It writes each row's event link
  and result next to them, adds a tab for an import, an hours total, a sample or an empty list when you ask for one, and, when you
  choose Update this tab, writes what changed in your calendar into its rows. It has no access to your other spreadsheets or files.
- **The events of your calendars** (scope `calendar.events`). EventFill:
  - creates the events of the rows you send, and updates the events of rows that changed. It first shows you what will be added and changed.
  - reads an event before it changes it (its title, times, description, place, guests and their answers, color, repeat, reminders, visibility,
    whether it is busy and whether it has a meeting), to show you the change, to keep what the row does not say and to put it back if you choose Undo.
  - reads, before it adds rows, the events of their calendar from the first to the last day of the new rows, to link a row to an event that is there already instead of
    adding it twice.
  - reads, before you send, the events of your rows' calendars from the first to the last of the rows' coming days, to tell you which rows' events were deleted, moved
    or renamed in Calendar.
  - moves an event to another of your calendars when its row names that one.
  - asks Google Calendar for a Google Meet meeting for an event when you tick that option.
  - reads the events of the calendars and days you choose to import, and again when you choose to update that tab.
  - reads, when you look for clashes and agree to it, the events of the calendars you tick, from the first to the last day your rows cover.
  - deletes the events of the rows you choose, only under Remove and after asking you, and the events it has just added when you choose Undo.

  It changes and deletes no other event.
- **The list of your calendars** (scope `calendar.calendarlist.readonly`), to let you pick which to
  add to, import from or compare with and, when your spreadsheet has no time zone, to read your primary calendar's, so that its
  times are placed in that zone. It cannot change your calendars, their settings or who they are
  shared with.
- **Your email address** (scope `userinfo.email`). It is how your purchase or existing subscription
  is found: EventFill looks up the Stripe customer with this email and, when you start a checkout,
  creates one. It is also shown in EventFill so you can check which Google account is used for
  this spreadsheet, calendars, free allowance and billing. EventFill checks that displayed account
  before reading or changing sheet/calendar data or starting checkout.
  Google's installation screen may also say the add-on can 'associate you with your personal info on
  Google'. That is Google's standard sign-in association; EventFill does not request, read or store
  your profile information.
- **Sidebars and menus** (scope `script.container.ui`), to show EventFill inside Sheets™.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe
  (`api.stripe.com`), to check purchases and existing subscriptions, sell one-time unlocks, and
  open the billing portal for existing subscriptions.

## How EventFill uses that data

- **Your cells and events** move between your spreadsheet and your Google Calendar™ inside
  Google's Apps Script. When you choose to email guests, Google Calendar™ sends them the
  invitation, the change or the cancellation. Nothing is sent anywhere else, and EventFill stores none of it outside your
  spreadsheet and calendar, except the tab name and one-way fingerprints in the records below. What Undo needs, the
  events as they were, is held in the open panel only and is gone when you close it.
- **Find clashes** compares your rows with each other in Google's Apps Script and, only if you tick
  calendars, with their events from the first to the last day your rows cover. Before any calendar is
  read, EventFill names the calendars, the days and what it reads, and asks you to agree; it asks again
  each time you open it, and for other calendars or days, and does not keep your answer. It reads those
  events' identifiers (to leave out EventFill's own), times, titles, places, guests and whether they are
  cancelled or busy, and shows you the ones that clash in the sidebar. It changes no event, and keeps
  and sends none of it.
- **Your settings** (your last calendars, days and options, your plan status, your free allowances and
  usage (events, imports and Meet links), and your Stripe customer number) are kept in your own Google account's storage for the
  add-on.
- **What a spreadsheet keeps** is kept in that spreadsheet's own storage for the add-on, which its editors share when they use EventFill in it:
  - for each event sent or imported, short fingerprints of the event, of its calendar's identifier and of each guest address the row held, whether the row had a
    description and a location, and the number of its tab, so that unchanged rows are not sent again and only what you delete from a row is removed;
  - for each tab, its setup when you send: the row of its headings, which column is which with a fingerprint of the heading, the order of its dates and its time zone, and, where you typed
    a text for a field instead of choosing a column, that text;
  - for a tab made by an import, the names and identifiers of its calendars, its days, the words you searched for and its columns, so that it can be brought up to date.
- **Free allowance records** in your Google account's add-on storage keep which allowance applies,
  why, and the day's usage, for events and for imports. The latest request of each adds a random
  identifier, a one-way fingerprint of its source and options, reserved and confirmed counts,
  status and a small response to avoid counting a retry twice. The response can include the output
  tab's identifier and name (an import's is the calendar's name and the days), an opaque Calendar
  continuation token and a generic refusal message; it contains no source rows or event contents.
- **A column setup saved before version 35** keeps a hashed file and tab identifier, a fingerprint of its
  headings, column numbers and a save time in your own Google account's add-on storage. It is read where the
  spreadsheet has no setup of its own. No new ones are made.
- **A count of your runs**: once EventFill is on the Marketplace, the same storage counts the runs that
  did their job, so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the billing details the card needs (before version 27, Checkout also asked for a full billing address); EventFill never sees your card. We can see in Stripe your email, your billing country
  and your purchase or existing subscription, which we need to provide the service and to account
  for tax. Stripe's [Privacy Policy](https://stripe.com/privacy) applies.

EventFill uses Google user data only for the features above. It does not sell or rent it, does not
use it for advertising, and passes it to no one except as those features need: your email to Stripe,
and your invitations to the guests you choose to email. EventFill has no servers of its own. The
contents of your spreadsheets and calendars are never sent to us. EventFill uses no analytics
service; it counts in its own error log how many accounts reach each usage step described below.

EventFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

EventFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who EventFill shares Google user data with

EventFill shares, transfers or discloses Google user data only to these, and only for the purposes given:

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your
  email address, to find your plan and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: no spreadsheet or calendar
  content.
- **The guests you list** in a row are added to its event in your Google Calendar™, and Google
  Calendar shows them the event as it does for any guest; when you choose to email guests, Google
  Calendar sends them the invitation, the change or the cancellation. EventFill adds no one you did not list.
- Your events are otherwise created and read within Google's services, in the calendars you
  choose, and not passed to anyone outside Google.

Nothing else is shared, transferred or disclosed: EventFill does not sell, rent or trade Google user
data, and does not give it to advertisers, data brokers, analytics providers or any other third
party. We would disclose it only if the law required us to, and only what it required.

## How EventFill protects that data

- **Encryption in transit.** Everything EventFill sends or receives travels over HTTPS (TLS):
  between your browser and Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your spreadsheet, your calendars, EventFill's settings and its error
  log are stored by Google, which encrypts the data it stores. Your customer record is stored by
  Stripe, which encrypts it too.
- **Access controls.** EventFill runs inside Google's Apps Script, as you, with only the scopes
  above and only in the spreadsheet you open it in. We have no access to your spreadsheets, your
  calendars or your settings; only EventFill, running as you, reads them. Your customer record
  sits in our Stripe account, which only we can sign in to. EventFill reaches Stripe with a
  restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: the contents of your spreadsheet or your events outside your spreadsheet and
  your calendar, other than the one-way fingerprints and the names and typed texts above, your card details,
  and your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error, or Google
  Calendar's reason for refusing an import or a read) goes to EventFill's error log in Google Cloud™, which
  only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only EventFill
  and the step: the panel opens, the menu's Pro item is chosen, a send or an import starts, one stops at
  the free allowance or a list of clashes at its free first three. The line holds no spreadsheet or calendar content, event title, calendar name,
  email address or file name. Google adds to every line in the log its own key for the account,
  which does not name you, is used only by EventFill and changes every 30 days. We use it only to
  count how many accounts reach each step, and never link it to payments, email addresses or other
  records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- Free allowance records have no automatic expiry. A completed request record can be replaced by
  the next request, and the first of a new day starts the count again. An uncertain request keeps its
  reservation until the day ends; it is not automatically retried.
- Your settings stay in your Google account's storage for EventFill; they contain no source rows
  or event contents.
  Uninstalling EventFill (Extensions > Add-ons > Manage add-ons) stops it; removing it at
  https://myaccount.google.com/connections also ends its access to your account, after which nothing
  reads them. What a spreadsheet keeps stays in it and is deleted with it; Start over, beside a tab's setup, deletes that setup;
  the events EventFill made stay in your calendar until you delete them.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records
  of your payments are kept for five years after the end of the financial year they belong to, as
  Danish bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
