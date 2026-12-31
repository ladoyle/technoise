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

An old tablet can be a good gift when using some modern software tricks to repurpose it.
My tablet is a Lenovo Tab M10 HD which I wanted to gift to a family member for Christmas as a personalized photo tablet.
After about 5 days of work, I created an amazing digital photo frame just in time for the holiday.
It runs Linux and a single app at start-up:
The Glass Slipper Gallery - a digital photo frame with a Cinderella themed pixel-art clock between photos.

## Spark

Christmas is a time of giving and family, so I wanted to make something special for a loved one that was personalized to them.
When I saw my old tablet sitting in the closet the idea of turning it into a "phablet" came to me.
The word usually means a phone-tablet, which Ubuntu Touch also runs on, but mine is a photo-tablet.

An old tablet already has what a photo frame needs: a decent screen, storage and a charger.
With a little scrubbing I could easily get rid of the Android OS, and create the gift.
The one part I still need to watch is the battery, which is worn and could go bad soon.

When giving a gift, I don't want to also give chores. For this project, that meant no account, no cloud album and
no network connection needed to show a picture. And because it was a gift, I wanted it to feel
personal. This person adores Cinderella, so I gave the frame its name and its own storybook
animations.

## Approach

I replaced Android with Ubuntu Touch, a version of Linux with an official port for this exact
tablet, and built one small full-screen app, Glass Slipper Gallery. The app shows 12 shuffled photos for 10
seconds each, gives the screen to the clock for a minute, then starts again. The photos live
on the tablet, and the app opens by itself after a restart once the PIN is entered.

The clock is where the frame gets its character. A white carriage and two horses cross in
front of a castle under a twinkling sky. If you're watching when midnight strikes, the
carriage turns into a pumpkin and the horses turn into mice.

I built it with Claude Code, which let me spend my time on the parts that needed taste. I
handled the tablet itself and judged the look by eye. The title screen began as a pixel glass
slipper and ended up as the name in big pixel letters. The clock began as nothing but digits,
and it was seeing that mockup that made me add the castle and carriage.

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
files were still copying. Oops! The second time I kept my hands off it and it finished correctly.

The photos had their own surprise. The real folder held 165 files, and many were copies of
the same picture under different names. Matching on file name would have missed those and
could have dropped different photos that shared a name. The script now gives each photo a
fingerprint instead: it shrinks the picture to a tiny grayscale thumbnail and turns the
pattern of light and dark into 64 ones and zeros. If two fingerprints are nearly identical,
the photos are treated as copies and only the largest one is kept. It skipped 111 files, and
the frame ended up with the exact right 60 photos.

Midnight was the fun feature to test. Nobody wants to wait up for a bug, so I ran copies of the
app with the clock faked to just before twelve. Sneaky testing because we all need sleep.

## Moving into the Future

The frame is finally finished and gifted, but I still have plenty of fun ideas for where it goes next.

The big one is adding photos from a phone. Today that takes a PC, a cable and a script, which
suits me but not the person who owns the frame. I want them to scan a code on the frame, pick
their photos and send them over home Wi-Fi, with no app to install.

After that, I'd like a settings screen for how long the photos and the clock stay up along with
holiday versions of the clock scene, like snow at Christmas or bats at Halloween.

I also need to look after the battery. Old batteries that stay plugged in for long periods can
start to swell, which is dangerous, so I want a safer longer-term answer than leaving it on the
charger. This is a simple job for a trained phone/tablet repair specialist.

Those will be exciting new features coming soon, but for now, my family loves the photos and Cinderella animations.
That's something really awesome about old hardware: it's useful today, and there's still room to play.
