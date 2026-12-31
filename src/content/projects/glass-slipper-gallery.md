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

The idea started with two things: a tablet I already had, and someone in the family who
loves Cinderella. I wanted to turn one into a gift for the other.

An old tablet already has what a photo frame needs: a decent screen, storage and a charger.
The battery on mine holds a little over half of what it did new, but that hardly matters on
something that stays plugged in. What it didn't need was the rest of Android.

I also wanted a gift that didn't come with chores. That meant no account, no cloud album and
no network connection needed to show a picture. The Cinderella theme gave the project its
name, and it gave me the idea I liked most: a clock where something happens at midnight.

## Approach

I replaced Android with Ubuntu Touch, a version of Linux with an official port for this exact
tablet, and built one small full-screen app for it. The app shows 12 shuffled photos for 10
seconds each, gives the screen to the clock for a minute, then starts again. The photos live
on the tablet, and the app opens by itself after a restart once the PIN is entered.

The clock is where the frame gets its character. A white carriage and two horses cross in
front of a castle under a twinkling sky. If you're watching when midnight strikes, the
carriage turns into a pumpkin and the horses turn into mice.

I built it with Claude Code, which let me spend my time on the parts that needed taste. I
handled the tablet itself and judged the look by eye. The title screen began as a pixel glass
slipper and ended up as the name in big pixel letters. The clock's digits, castle and
carriage all changed after I saw them mocked up.

I started on a Tuesday evening and had a finished frame that Saturday night, six days before
Christmas.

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

The most humbling bug was a screen that kept turning off. I had already built the fix, but
the new version had never made it onto the tablet. Check what is installed before you debug it.

Midnight was the fun one to test. Nobody wants to wait up for a bug, so I ran copies of the
app with the clock faked to just before twelve.

## Moving into the Future

The frame is finished, but I have ideas for where it goes next.

The big one is adding photos from a phone. Today that takes a PC, a cable and a script, which
suits me but not the person who owns the frame. I want them to scan a code on the frame, pick
their photos and send them over home Wi-Fi, with no app to install.

After that, I'd like a settings screen for how long the photos and the clock stay up, and
holiday versions of the clock scene, like snow at Christmas or bats at Halloween.

None of that is built yet, and the frame doesn't need it to do its job. That is what I like
about giving old hardware a second life: it's useful today, and there's still room to play.
