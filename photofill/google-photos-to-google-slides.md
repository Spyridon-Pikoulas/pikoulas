---
layout: page
title: "How to add Google Photos™ to Google Slides™ in bulk"
permalink: /photofill/google-photos-to-google-slides/
description: "Google Slides™ has no button to import an album from Google Photos™. What its own panel does, a free script for a folder of photos, and an add-on that does hundreds at once."
---

# How to add Google Photos™ to Google Slides™ in bulk

A slideshow for a wedding, a memorial, a graduation or a school year usually starts as a few hundred
photos in Google Photos™, and Google Slides™ has no button to import an album. There are three ways
to get them onto slides.

## 1. Slides' own panel (no setup, a few photos)

In the presentation, Insert > Image > Drive & Photos opens a panel on the right. Its Google Photos™
tab lists your photos by date. Clicking a photo puts it on the slide you are on, sized to fit the
slide.

That is one photo per click, all on the current slide. For a photo per slide, add a slide (Ctrl+M)
before each click. It works for ten photos, but it is slow for three hundred.

## 2. Download them, then a script (free, some setup)

1. In Google Photos™, open the album, then its menu (⋮) > Download all. You get a zip file.
2. Unzip it and upload the folder to Google Drive™.
3. In the presentation, go to Extensions > Apps Script and replace everything in `Code.gs` with the
   code below.
4. Put your folder's ID in place of `FOLDER_ID`. The ID is the last part of the folder's URL in
   Drive.
5. Click Run, and allow the access it asks for: it reads your Drive to find the folder.
```js
function imagesToSlides() {
  var folder = DriveApp.getFolderById('FOLDER_ID');
  var deck = SlidesApp.getActivePresentation();
  var files = [];
  var it = folder.getFiles();
  while (it.hasNext()) {
    var f = it.next();
    if (/^image\/(png|jpeg|gif)$/.test(f.getMimeType())) files.push(f);
  }
  files.sort(function (a, b) { return a.getName().localeCompare(b.getName(), undefined, { numeric: true }); });
  var W = deck.getPageWidth(), H = deck.getPageHeight();
  files.forEach(function (f) {
    var img = deck.appendSlide(SlidesApp.PredefinedLayout.BLANK).insertImage(f.getBlob());
    var k = Math.min(W / img.getWidth(), H / img.getHeight());
    img.setWidth(img.getWidth() * k).setHeight(img.getHeight() * k);
    img.setLeft((W - img.getWidth()) / 2).setTop((H - img.getHeight()) / 2);
  });
}
```

It adds one slide per image at the end of the presentation, with each image scaled to fit and
centered. The slides follow the file names, with numbers in numeric order, so IMG_9 comes before
IMG_10. That is not always the order the photos were taken in.

Slides takes only PNG, JPEG and GIF images up to 50 MB and 25 megapixels:

- The script skips iPhone HEIC photos, so convert them to JPEG first.
- A larger image stops the script with an error, so shrink it first.

Apps Script also stops any run after 6 minutes. For a very large folder, split it into a few smaller
ones.

## 3. PhotoFill (20 photos every six hours free, any number for $9 once)

I built [PhotoFill](/photofill/) for this, so no download and no Drive copy are needed.

1. In the presentation choose **Extensions > PhotoFill > Open PhotoFill**, then **Google Photos**. Google's own window opens in a tab.
2. Open the album, click its first photo, then Shift-click its last one, and click **Done**. Google lets an add-on see only the photos you pick,
   so an album is always picked this way.
3. The photos appear beside your presentation, oldest first. Drag them into another order, or take some out.
4. Choose a layout and a style, leaf through the slides, and press **Add**.

One, two or four photos on a slide are free, with a title slide and with dates, file names or your own words as captions. Pro also has six and nine on a
slide, collages, an album layout that fits photos together by their shapes, more styles, and a slide for each day or month.

A few hundred photos take one to three minutes. If you close the window, open PhotoFill again in the same presentation and the rest is added, with no photo twice. A photo that
can't be added is named.

[Install PhotoFill from the Google Workspace™
Marketplace](https://workspace.google.com/marketplace/app/photofill_insert_import_photos_for_slide/714992365817)
