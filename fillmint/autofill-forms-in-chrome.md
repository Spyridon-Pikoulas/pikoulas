---
layout: page
title: "How to autofill forms in Chrome"
description: "Chrome fills names, addresses and cards for free. Here is how to use it, where it stops, and how to fill the rest of a form in one click."
permalink: /fillmint/autofill-forms-in-chrome/
theme: extensions
---

# How to autofill forms in Chrome

Fillmint is retired. Its steps below remain for existing installations; new Web Store
installations are not available while its listing is unpublished. Existing Pro rights remain.
See [retirement and support](/fillmint/).

## 1. Use Chrome's own autofill

Chrome saves addresses, payment cards and passwords and offers them when you click a matching field.

1. Open Chrome's menu, then **Settings**, then **Autofill and passwords**.
2. Under **Addresses and more**, add your name, email, phone and address. Payment cards and
   passwords have their own sections there.
3. On a form, click the first name or address field and choose your saved address from the list.
   Chrome fills the fields it recognises.

It is free and already installed. It fills the fields it recognises as name, contact, address or
card fields, from one saved entry at a time. Questions that are particular to a site (a
membership number, "How did you hear about us?", checkboxes, a custom dropdown) are left to you.

## 2. Fill whole forms with an extension

A form-filler extension saves every field of a particular form, including the site's own questions,
and fills them together. Before choosing one, check:

- Whether the free plan has a daily cap on fills.
- Whether it fills custom dropdowns, radio buttons and checkboxes, not only text boxes.
- Whether forms built with React or Vue keep the values when you submit. Some fillers write text the
  page then throws away.
- Whether it wants an account or a Google sign-in, and where your saved values go.

## 3. Fillmint

Fillmint is free for saved forms and site rules, with no cap, account or ads. This guide is written
by its developer.

1. Fill the form in by hand once, then click Fillmint's toolbar button and **Save this form**
   (Alt+Shift+S). Passwords are left out.
2. Next time, click **Fill**, press Alt+Shift+F, or right-click and choose **Fillmint**, **Fill this page**. To fill
   as the page opens, set the form's **Fill on page load** to **Yes**.
3. For a form that spans several pages, press **Record**, go through it, and press **Stop & save**.
   The fills, clicks and choices are kept in order.
4. In the form's steps, a value can be fixed text, a variable such as `{@email}`, a date such as
   `{date+7d:DD/MM/YYYY}`, or test data such as `{fake:email}` for a new made-up person each time.

After each fill, the toolbar button lists every step: filled, not on this page, or why it failed,
with the choices a dropdown offered when your value was not one of them. To keep a site out of
reach, list it under **Never fill on** in Settings.
