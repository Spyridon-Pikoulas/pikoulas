---
layout: page
title: "QRFill: Form QR Code Generator for Google Forms™ — Privacy Policy"
permalink: /privacy/qrfill/
---

# QRFill: Form QR Code Generator for Google Forms™ — Privacy Policy

Last updated: 31 December 2026

QRFill is an add-on for Google Forms™ that makes QR codes for the form you open it in, and posters, cards and other
pages with them. This policy says what it does with data, including the Google user data it receives.

## What Google user data QRFill accesses

- **The form you use it in** (scope `forms.currentonly`). When it opens, QRFill reads the form's title and description,
  its link, whether it is published and accepting responses, and the titles, types and choices of its questions. For a
  set it asks Forms for a link with your answers filled in, and for a short link it asks Forms for Google's own
  (`forms.gle`); no response is submitted.
- **The form's responses, only when you click Count the answers so far.** QRFill then reads the answers to the questions
  you chose, counts how many there are for each code and shows you the numbers. The answers are not kept, not logged and
  not sent to anyone; the counts are gone when you close QRFill.
- **Changes to the form, only when you click.** **Add it to my form** adds the dropdown question you typed, and **Add to
  my form** adds the code as a picture, both at the end. QRFill does not change what is already there, and it does not
  open any other form.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: QRFill looks up the Stripe customer
  with this email and, when you start a checkout, creates one. It is also shown in QRFill so you can check which Google
  account is used for your free tries and purchase. Google's installation screen may also say the add-on can 'associate
  you with your personal info on Google'. That is Google's standard sign-in association; QRFill does not request, read
  or store your profile information.
- **Dialogs and menus** (scope `script.container.ui`), to show QRFill inside Forms.
- **Connections to outside services** (scope `script.external_request`), to exactly one: Stripe (`api.stripe.com`), to
  check purchases and sell the one-time unlock.

QRFill is used by the form's editor. It collects nothing from the people who scan the codes, and nobody counts the scans.

## How QRFill uses that data

- **The codes and pages** are drawn in the dialog, in your browser, from the form's links, its title and your words. The
  PNG, SVG, PDF and ZIP files are made there and saved by your browser; printing goes to your browser's print window.
  They are not sent to us or to anyone else. The answers of a set go to Google Apps Script, where QRFill runs, only to
  get their links from Forms. A code you add to your form is sent there to be placed in it.
- **Something else** (links, Wi-Fi, contacts, emails, phone numbers): what you type stays in your browser and is never
  kept.
- **The free tries.** When you make a set, a code with a logo or something to print, your browser sends Apps Script a
  one-way fingerprint of what the codes hold. The codes themselves cannot be read from it.
- **What QRFill keeps for you.** After you make something, QRFill keeps in your own Google account's storage for the
  add-on: your last design (colors, shapes, sizes and a small copy of your logo) and, for up to eight of your latest
  forms, the words you typed, the questions and answers of your set and the form's short link. They are there when you
  open QRFill again. **Help > Forget them** deletes all of this at once.
- **Your plan** (your purchase status and your Stripe customer number) is kept in the same storage.
- **Free allowance records** in the same storage keep which allowance applies to your account, why, how many tries you
  have used, a one-way fingerprint of your latest codes so that they are free again, and for newer accounts a random
  identifier and status for them. A set saved before 30 November 2026 may also have a count of the codes and a
  fingerprint that covers labels, colors and logo until the next one replaces it.
- **A count of your runs**: the same storage counts the downloads and prints that worked, so that QRFill can ask you, at
  most twice and at least a week apart, whether you would review it. It keeps the date it asked. It is used for nothing
  else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and billing address; QRFill never
  sees your card. We can see in Stripe your email, your billing country and your purchase, which we need to provide the
  service and to account for tax. Stripe's [Privacy Policy](https://stripe.com/privacy) applies.

QRFill uses Google user data only for the features above. It does not sell or rent it, does not use it for advertising,
and passes it to no one except as those features need: your email to Stripe. QRFill has no servers of its own and uses
no analytics service; it counts in its own error log how many accounts reach each usage step described below.

QRFill does not use Google user data, including data received from Google Workspace™ APIs, to develop, improve or train
AI or machine-learning models, generalized or personalized.

QRFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who QRFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email address, to find
  your purchase and, when you buy, to create your customer record and take the payment. Stripe receives nothing else of
  your Google user data: no form content, answers, links or codes.
- **People you give the codes to** get your form's link, with the answers you filled in for a set, as they would from
  the form's own Send button. A set's codes show those answers to whoever scans them, so think before you put a person's
  private details in one.

Nothing else is shared, transferred or disclosed: QRFill does not sell, rent or trade Google user data, and does not
give it to advertisers, data brokers, analytics providers or any other third party. We would disclose it only if the law
required us to, and only what it required.

## How QRFill protects that data

- **Encryption in transit.** Everything QRFill sends or receives travels over HTTPS (TLS): between your browser and
  Google, and from Apps Script to Stripe.
- **Encryption at rest.** Your form, what QRFill keeps for you and its error log are stored by Google, which encrypts the
  data it stores. Your customer record is stored by Stripe, which encrypts it too.
- **Access controls.** QRFill runs inside Google's Apps Script, as you, with only the scopes above, in the form you open
  it in. We have no access to your forms or to what QRFill keeps for you. Your customer record sits in our Stripe
  account, which only we can sign in to. QRFill reaches Stripe with a restricted key that stays on Google's servers and
  never reaches your browser.
- **Never stored**: the responses to your form, what you type under Something else, your card details, and your Google
  password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Forms or Stripe error) goes to QRFill's error log in
  Google Cloud™, which only we can read.
- **Usage steps**: each of these steps adds one line to the same error log, naming only QRFill and the step: the dialog
  opens, Unlock Pro is chosen, codes are made, the free tries are used up. The line holds no form content, code, logo,
  email address or file name. Google adds to every line in the log its own key for the account, which does not name you,
  is used only by QRFill and changes every 30 days. We use it only to count how many accounts reach each step, and never
  link it to payments, email addresses or other records.

## Keeping and deleting

- Your last design and the words and answers of your latest forms stay until you choose **Help > Forget them**, or until
  newer ones replace them.
- A question or picture QRFill added stays in your form until you delete it there.
- The free allowance records have no automatic expiry. They hold no words, answers or images.
- The error log, usage steps included, is deleted after 30 days.
- Uninstalling QRFill stops it; removing it at https://myaccount.google.com/connections also ends its access to your
  account.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of your payments are
  kept for five years after the end of the financial year they belong to, as Danish bookkeeping law requires, and
  deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
