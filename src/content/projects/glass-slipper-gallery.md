---
title: "Glass Slipper Gallery"
description: "A worn-out Android tablet turned into an offline photo frame, with an 8-bit storybook clock whose carriage becomes a pumpkin at midnight."
stack: ["Ubuntu Touch", "QML", "Clickable", "Bash", "Python", "Claude Code"]
status: shipped
startDate: 2026-12-15
repoUrl: "https://github.com/ladoyle/glass-slipper-gallery"
draft: false
cover:
  src: ../../assets/covers/glass-slipper-gallery-cover.webp
---

An old tablet can still be a good gift using some modern software tricks.
My tablet is a Lenovo Tab M10 HD which I wanted to gift to a family member in time for Christmas.
It now runs Linux and launches a single app at start-up:
The Glass Slipper Gallery - a digital photo frame with a Cinderella themed pixel-art clock between photos.

## Spark

I wanted a photo frame for someone who loves Cinderella, and I wanted it to keep working
without anyone looking after it. That meant no account, no cloud album and no network
connection needed to show a picture.

The tablet already had what a frame needs: a decent screen, storage and a charger. A tired
battery hardly matters on something that stays plugged in. What it didn't need was the rest
of Android.

## Approach

I replaced Android with Ubuntu Touch, which has an official port for this exact model, and
wrote a small full-screen app for it. The app shows 12 shuffled photos for 10 seconds each,
then gives the screen to the clock for a minute, then starts again. The photos live on the
tablet, and the app opens by itself after a restart once the PIN is entered.

The clock is where the frame gets its character. A white carriage and two horses cross in
front of a castle under a twinkling sky. If you're watching when midnight strikes, the
carriage turns into a pumpkin and the horses turn into mice.

I built it with Claude Code, which let me spend my time on the parts that needed taste. I
handled the tablet itself and judged everything by eye. The title screen began as a pixel
glass slipper and ended up as the name in big pixel letters, and the clock's digits, castle
and carriage all changed after I saw them mocked up.

It took from a Tuesday evening to the Saturday night, about 102 hours on the calendar with
sleep and breaks included.

## Stack

The app is pure QML, packaged with Clickable, so there is nothing to compile. A Python
script draws the clock's castle, carriage, pumpkin and mice, and QML animates them.

A Bash script handles the photos from my PC. It converts iPhone HEIC files to JPEG, turns
them upright, shrinks them to the tablet's 1280px screen and skips duplicates before copying
them over. A systemd user service opens the app on boot.

## What was hard

Getting Android off the tablet was harder than writing the app. The device page linked to an
unlock guide that no longer exists, so I relied on a forum post from someone with the same
firmware build. Windows had no driver for the tablet's bootloader mode. Then the installer
lost its connection partway through, probably because I pressed a button on the tablet while
files were still copying. The second time I kept my hands off it and it finished.

The photos had their own surprise. The real folder held 165 files, and many were copies of
the same picture under different names. Matching on file name would have missed those and
could have dropped different photos that shared a name. The script now compares what the
pictures look like, using a tiny fingerprint of each one. It skipped 111 files, and the frame
ended up with 60 photos.

Midnight was the fun one to test. Nobody wants to wait up for a bug, so I ran copies of the
app with the clock faked to just before twelve.

## Moving into the Future

I'd design for the person adding photos sooner. Today that takes a PC, a cable and a script,
which suits me and nobody else. The next version should let the owner scan a code on the
frame and send photos straight from their phone over home Wi-Fi. That is planned, not built.

I'd also check what was actually installed before debugging it. I spent time on a screen that
kept turning off after I had already built the fix, because the new version had never made it
onto the tablet.
