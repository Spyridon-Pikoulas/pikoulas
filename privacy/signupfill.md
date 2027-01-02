---
layout: page
title: "SignupFill: Sign Up Form with Appointment Slots — Privacy Policy"
permalink: /privacy/signupfill/
---

# SignupFill: Sign Up Form with Appointment Slots — Privacy Policy

Last updated: 30 December 2026

SignupFill is an add-on for Google Forms™ that gives each choice in a form a number of places and closes
it when they are taken. This policy says what it does with data, including the Google user data it receives.

## If you are answering a form

You are using Google Forms™. Your answer goes to the person whose form it is, as with any form. If that person has turned mail
on and the form collects your email address, SignupFill mails you your place from their account. It never sends your answer
anywhere else. That person decides what the form asks and who sees the answers. SignupFill reads the
answers, inside Google, to count the places and to show that person who has which one. Ask them if you want your answer
changed or deleted.

## What Google user data SignupFill accesses

- **The form you use it in** (scope `forms.currentonly`). SignupFill reads its title, its choice questions, its answers
  with their times and, for the list of who signed up, the answers to the question for a name that you choose
  and the email addresses the form collects. It changes the choices of the questions you give places, the line
  about places left under them, the confirmation message and the message of a closed form, and it closes and opens
  the form, as you set. It adds a question when you ask it to. It has no access to your other forms or files.
- **Running while the form is closed on your screen** (scope `script.scriptapp`). When you turn SignupFill on, it
  sets up a trigger in that form, which runs it with your account at each new answer, so that a choice can close
  while you are away. A second one runs it every hour, only while times are still to leave the form once they have started or mail waits for the
  next day. Turning it off deletes both.
- **Sending mail** (scope `script.send_mail`), only if you turn mail on, and from your address. SignupFill then mails people who
  gave their email address in the form what they chose, whether they have the place, your note, a calendar file for a day and a time, and the
  form's title and link. If you ask for it, it mails you which choices are full and the names and email addresses of those who came
  too late. It can only send: it cannot read or change your mail. Without this permission everything else works.
- **Your email address** (scope `userinfo.email`). It is how your purchase is found: SignupFill looks up
  the Stripe customer with this email and, when you start a checkout, creates one. It is also shown in
  SignupFill so you can check which Google account is used, and kept in the form as the account SignupFill runs with. Google's
  installation screen may also say the add-on can 'associate you with your personal info on Google'.
  That is Google's standard sign-in association; SignupFill does not request, read or store your profile
  information.
- **Windows and menus** (scope `script.container.ui`), to show SignupFill inside Google Forms™.
- **Connections to outside services** (scope `script.external_request`), to exactly two: Stripe
  (`api.stripe.com`), to check purchases and sell the one-time unlock, and Google Forms™ itself
  (`docs.google.com/forms`), to open the form's own public page when a question first gets places and see whether its
  choices have pictures.

## How SignupFill uses that data

- **Counting.** At each new answer, and when the form or SignupFill's window opens, SignupFill reads the answers again and
  counts who holds each place. This happens in Google's Apps Script.
- **In the form's own storage** SignupFill keeps your settings: the questions and choices with their places, your messages
  and words, which choices it took off, your time zone, and the email address of the Google account it runs with. For each choice it keeps
  the order of those who took a place, as short one-way hashes of Google's own answer numbers, and when it last counted; with mail on, by the
  same hashes, who is still to get a mail, whose mail could not be sent and who was told there was no place. It keeps no
  copy of the names, email addresses or answers themselves. Anyone who can edit the form and opens SignupFill in it sees these settings,
  with that email address, and the names.
- **In your Google account's storage for the add-on** it keeps short one-way hashes of your free forms' numbers, up to two, and
  your purchase status and Stripe customer number.
- **What DedupeFill stored.** SignupFill takes the place of DedupeFill. The first time SignupFill opens for your account
  it deletes the job record, the free allowance records, the count of runs and the billing cache DedupeFill kept there, and
  notes that it has done so. A DedupeFill purchase is found again through Stripe and unlocks SignupFill. The tabs DedupeFill
  made stay in your spreadsheets; SignupFill cannot reach them.
- **A count of your uses**: once SignupFill is on the Marketplace, your account storage counts how often you turned it on,
  so that after one or more it can ask you, at most twice, whether you would review it.
  Once it has asked, the storage may also keep the date, so that at least a week passes before it asks
  again. It is used for nothing else.
- **Payments** are made on Stripe's checkout page. Stripe receives your email, card and the billing
  details the card needs; SignupFill never sees your card. We can see in Stripe your email, your billing country and
  your purchase, which we need to provide the service and to account for tax. Stripe's
  [Privacy Policy](https://stripe.com/privacy) applies.

SignupFill uses Google user data only for the features above. It does not sell or rent it, does not use
it for advertising, and passes it to no one except your email to Stripe and, with mail on, each person's own place to that person, as
those features need. SignupFill has no servers of its
own, and the contents of your form and its answers are never sent to us. SignupFill uses no analytics service; it counts in its own
error log how many accounts reach each usage step described below.

SignupFill does not use Google user data, including data received from Google Workspace™ APIs, to
develop, improve or train AI or machine-learning models, generalized or personalized.

SignupFill's use and transfer of information received from Google APIs adheres to the
[Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy),
including the Limited Use requirements.

## Who SignupFill shares Google user data with

- **Stripe** (our payment processor, [Privacy Policy](https://stripe.com/privacy)) receives your email
  address, to find your purchase and, when you buy, to create your customer record and take the
  payment. Stripe receives nothing else of your Google user data: nothing from your form or its answers.
- **The people who answer your form**, when you turn mail on: each gets the mail about their own answer, through Google's mail service.

Nothing else is shared, transferred or disclosed: SignupFill does not sell, rent or trade
Google user data, and does not give it to advertisers, data brokers, analytics providers or any other
third party. We would disclose it only if the law required us to, and only what it required.

## How SignupFill protects that data

- **Encryption in transit.** Everything SignupFill sends or receives travels over HTTPS (TLS): between
  your browser and Google, and from Apps Script to Google Forms™ and to Stripe.
- **Encryption at rest.** Your form and its answers, SignupFill's settings and its error log are stored
  by Google, which encrypts the data it stores. Your customer record is stored by Stripe, which encrypts
  it too.
- **Access controls.** SignupFill runs inside Google's Apps Script, with the account that uses it or turned it on, with only the scopes above and
  only in the form it is opened in. We have no access to your forms, answers, mails or settings.
  Your customer record sits in our Stripe account, which only we can sign in to. SignupFill reaches
  Stripe with a restricted key that stays on Google's servers and never reaches your browser.
- **Never stored**: your card details, and your Google password or sign-in tokens.
- **Errors**: when something fails, its error message (such as a Stripe error) goes to SignupFill's
  error log in Google Cloud™, which only we can read. SignupFill's own messages name no person and no answer.
- **Usage steps**: each of these steps adds one line to the same error log, naming only SignupFill and
  the step: the window opens, it opens in a form without choices, the Pro offer shows, Unlock Pro is chosen, a form is turned on,
  the free limit is reached. The line holds no form content, answer, email address or
  file name. Google adds to every line in the log its own key for the account, which does not name you,
  is used only by SignupFill and changes every 30 days. We use it only to count how many accounts reach
  each step, and never link it to payments, email addresses or other records.

## Keeping and deleting

- The error log, usage steps included, is deleted after 30 days.
- What SignupFill keeps in the form's storage stays with the form, also when you turn SignupFill off, so that your numbers are
  there if you turn it on again. It is deleted with the form. The list of mails still to send is deleted when you turn SignupFill off.
- Mails sent are in your Gmail™ account's Sent folder and with those who got them, and are yours to delete.
- The hashes of your free forms and your purchase status stay in your Google account's storage for SignupFill. Turn SignupFill off in
  your forms before you uninstall it (Extensions > Add-ons > Manage add-ons).
  Removing it at https://myaccount.google.com/connections ends its access to your account, after which it no longer runs in your
  forms and nothing reads what is stored.
- To have your data at Stripe deleted, write to us and we delete your Stripe customer. The records of
  your payments are kept for five years after the end of the financial year they belong to, as Danish
  bookkeeping law requires, and deleted after that.

## Contact

Questions about this policy or your data: [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
