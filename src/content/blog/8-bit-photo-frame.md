---
title: "8-Bit Photo Frame"
description: "How I replaced Android on an old Lenovo tablet with Ubuntu Touch and turned it into an offline photo frame with a pixel-art clock."
pubDate: 2026-12-30
tags: [ubuntu-touch, qml, pixel-art]
draft: false
cover:
  src: ../../assets/covers/old-tablet-8-bit-photo-frame-cover.webp
---

An old tablet is a good screen attached to software that has stopped being useful. Replace the software and you have a photo frame that needs no account, no subscription and no internet connection. Biggest bonus: you get to decide what it looks like.

I did this with a Lenovo Tab M10 HD as a Christmas gift for a family member who loves Cinderella. It shows a shuffled round of 12 photos, then a storybook clock for a minute, then the next round. At midnight the carriage even turns into a pumpkin and the horses turn into mice.

![An 8-bit night scene showing 8:15 PM and the date above a castle, with a white carriage and two horses crossing in front.](../../assets/tablet-frame-storybook-clock.png)

The code came together quickly. Most of my trouble came from drivers, permissions and a flaky installer, so this tutorial spends its time there. If you want the story behind the gift, read the [Glass Slipper Gallery project page](/projects/glass-slipper-gallery/). The code and build logs are on [GitHub](https://github.com/ladoyle/glass-slipper-gallery).

## Check that your tablet can do this

The whole project depends on one question: does a Linux port exist for your exact model? Look it up on the [Ubuntu Touch device list](https://devices.ubuntu-touch.io/) before you do anything else. Match the model code in **Settings > About tablet**, not the name on the box, because tablets sold under the same name can have different hardware.

Mine is the TB-X306F, the Wi-Fi version with 4 GB of RAM and a 1280x800 screen, which does have an [Ubuntu Touch port](https://devices.ubuntu-touch.io/device/amar-row-wifi) that starts from stock Android 11.

If your model isn't listed by Ubuntu Touch, this tutorial might not work for you, but you can still borrow the artwork ideas below.

Look at the battery too. Mine held an estimated 53 to 57% of its original capacity. Short battery life matters little for a frame that stays plugged in, but swelling matters a lot. Old batteries left on a charger for long periods can start to bloat, which is dangerous. If the case is lifting or the screen is bulging, replace the battery before continuing. Keep checking after the frame is up, and have a repair specialist deal with a battery that worries you.

## What you need

- A supported tablet and a USB cable that carries data
- A computer with [Android platform-tools](https://developer.android.com/tools/releases/platform-tools), which gives you `adb` and `fastboot`
- The [UBports Installer](https://devices.ubuntu-touch.io/installer)
- Docker and [Clickable](https://clickable-ut.dev), which builds Ubuntu Touch apps
- ImageMagick with HEIC support, if your photos come from an iPhone

I used a Windows PC with Ubuntu running in WSL. Windows handled everything over USB, and WSL handled the building and photo conversion. That split matters because WSL can't see USB devices without extra setup. If `adb devices` prints an empty list in WSL, run it from PowerShell.

## Build the app before you touch the tablet

Unlocking the tablet erases it, so I wanted to know the app would package first.

```sh
pipx install clickable-ut
git clone https://github.com/ladoyle/glass-slipper-gallery
cd glass-slipper-gallery/app
clickable build
```

This produces a `.click` package. Here, two things tripped me up:

- **Docker Desktop.** `clickable setup` failed because it looks for a Docker service inside WSL, and Docker Desktop runs on the Windows side. If `docker run hello-world` works, skip the setup step and turn off Clickable's own check:

  ```sh
  export CLICKABLE_SKIP_DOCKER_CHECKS=1
  ```

If you don't have docker on WSL2, install it now.

- **The policy version.** On the 24.04 framework, the app's AppArmor file needs `"policy_version": 2404.1`. I tried `20.04` and `24.04` first, and both were wrong.

The app also asks for `picture_files_read`, a permission [reserved for apps such as galleries](https://docs.ubports.com/en/latest/appdev/platform/apparmor.html). The store would review that by hand, but for your own tablet, `skip_review: true` in `clickable.yaml` gets you past the build check.

## Unlock the bootloader

**This erases everything on the tablet, and flashing the wrong thing can leave it unusable.** Copy off anything you want to keep before proceeding.

1. Tap **Build number** seven times in **Settings > About tablet** to turn on Developer options.
2. Turn on **USB debugging** and **OEM unlocking**. If OEM unlocking is greyed out, connect to Wi-Fi first.
3. Plug in the tablet and run `adb devices`. If the list is empty, change the tablet's USB mode from charging only to PTP.
4. Reboot into the bootloader and unlock it:

```sh
adb reboot bootloader
fastboot devices
fastboot flashing unlock_critical
```

Confirm on the tablet's screen when it asks.

That last command is specific to my tablet. I found it in a forum post from someone on the same firmware, and another owner reported using plain `fastboot flashing unlock`. Look up what works for your model to ensure you're using the right one.

If `fastboot devices` prints nothing on Windows, you're probably missing a driver. Open Device Manager, find the "Android" device with the yellow triangle, and choose **Update driver > Let me pick > Android Device > Android Bootloader Interface**.

My tablet then stalled at a boot menu, and `fastboot reboot` got it moving.

## Install Ubuntu Touch

The wipe resets your settings, so turn USB debugging back on and set the USB mode to PTP again. Then open the UBports Installer, choose the 24.04 stable channel and tick **Erase user data**.

Now leave the tablet alone. Partway through, it shows a recovery menu with a Reboot option. I pressed it while files were still copying, and that is probably what dropped my connection. I closed the installer, opened it again, and touched nothing. This time, it finished without issue.

If it sits on "waiting for the device", another copy of `adb` may be in the way. Try `adb kill-server`.

When the tablet starts, set up Wi-Fi and the time zone, then turn on Developer mode. This does require a PIN, and that has a consequence later.

## Install the app

If Clickable can see your tablet, `clickable install` does the whole job. Mine was only visible to Windows, so I copied the package over and installed it by hand. Older guides use `pkcon` for this, but it wasn't there on my 24.04 install. This worked instead:

```sh
adb push your-app.click /home/phablet/Downloads/your-app.click
adb shell gdbus call --system --dest com.lomiri.click --object-path /com/lomiri/click --method com.lomiri.click.Install /home/phablet/Downloads/your-app.click
```

Replace `your-app.click` with the path to the package you built. The `phablet` in these paths is Ubuntu Touch's default user. Ubuntu Touch runs on phone-tablets too, but I read it as photo-tablet.

## How the slideshow works

The app is written in QML, the language Ubuntu Touch uses for its interfaces, so there is nothing to compile. The settings you're likely to change sit at the top of `Main.qml`:

```qml
property string photoFolder: "/home/phablet/Pictures/Frame"
property int photosPerRound: 12      // photos per round
property int photoSeconds: 10        // seconds per photo
property int clockSeconds: 60        // seconds the full-screen clock shows
property int fadeMs: 1500            // cross-fade length in milliseconds
```

The cross-fade uses two image layers stacked on top of each other. The next photo loads into the hidden one, and they swap only when it has finished loading, so you never see half a picture:

```qml
function photoReady(img) {
    var back = frontIsA ? imgB : imgA
    if (img !== back)
        return
    failuresInARow = 0
    frontIsA = !frontIsA      // cross-fade: the back layer comes to the front
    roundStarted = true
}
```

A frame also has to stay awake. My code asked for that from the start, and the screen kept turning off anyway because the app didn't have permission. You need both halves. In the QML:

```qml
import QtSystemInfo 5.0

ScreenSaver { screenSaverEnabled: false }
```

And in the AppArmor file:

```json
{
    "policy_groups": ["picture_files_read", "keep-display-on"],
    "policy_version": 2404.1
}
```

## Draw the 8-bit artwork

You don't need an art program for this. Each of my sprites is a few rows of text in a Python script, where every character is one pixel. Here is the mouse from the midnight scene as a complete script:

```python
# pip install pillow
from PIL import Image

MOUSE = [
    "........ee....",
    ".......bbbb...",
    "..bbbbbbbbkb..",
    ".bbbbbbbbbbbbn",
    "tbbbbbbbbbbb..",
    "t..n..n..n.n..",
]
BROWN, PINK, NAVY = (150, 100, 62), (232, 150, 160), (15, 27, 61)
COLOURS = {"b": BROWN, "e": PINK, "n": PINK, "t": PINK, "k": NAVY}
SCALE = 8

img = Image.new("RGBA", (len(MOUSE[0]), len(MOUSE)))
for y, row in enumerate(MOUSE):
    for x, char in enumerate(row):
        if char in COLOURS:
            img.putpixel((x, y), COLOURS[char] + (255,))

size = (img.width * SCALE, img.height * SCALE)
img.resize(size, Image.Resampling.NEAREST).save("mouse.png")
```

Three choices do most of the work:

- **Draw small and scale by whole numbers.** My background is drawn at 320x200 and saved at four times that size, which exactly fills a 1280x800 screen. A fractional scale gives you uneven pixels.
- **Turn smoothing off.** Use `NEAREST` when you resize and `smooth: false` on the QML `Image`. Otherwise your crisp squares turn to blur.
- **Keep the palette short.** Midnight blue, ice blue, lavender, gold and white carry nearly the whole scene.

For animation, two frames are enough. The horses switch between two leg positions every 140 milliseconds while the carriage slides across the road.

![The same 8-bit scene at 12:00 AM, with a pumpkin where the carriage was and two brown mice in place of the horses.](../../assets/tablet-frame-midnight.png)

Don't sit up until midnight to test something like this. Run the app with a faked clock, so you can get some sleep.

These animations is the main place that I wanted to spend my time. I built the project with Claude Code, but no tool could tell me when the castle was too big or the carriage was the wrong colour. I looked at a mockup, changed something and looked again. The digits, shadows, castle and carriage all evolved that way.

## Add your photos

iPhones save photos as HEIC, which the app doesn't read. Converting them on the PC was easier than finding a decoder for the tablet, so one script does it all:

```sh
sudo apt install imagemagick libheif-plugin-libde265
./scripts/push-photos.sh --dry-run /mnt/c/Users/me/Pictures/Frame-photos
./scripts/push-photos.sh /mnt/c/Users/me/Pictures/Frame-photos
```

Run it from the root of the repo. It converts each photo to JPEG, turns it the right way up, shrinks it to 1280 pixels on the longest side and copies it across.

Photo de-duplication is a common problem especially if you're going to just dump large file albums into the frame.
Therefore, I built the push-photos script to skip duplicates by creating individual fingerprints and comparing with what the frame already held.
The script turns photos to grayscale and shrinks them into a 64-bits to compare.
If too many bits match, then it found a duplicate and the photo is skipped.
This handles most scenarios of multiple photos with the same name or even multi-snapshot photos of the same image.
I tested this by placing 165 files into my upload folder with dozens of copies, and my script caught them all.

## Start on boot

A small systemd user service waits for the desktop, pauses for 20 seconds and opens the app. From the root of the repo:

```sh
adb shell mkdir -p /home/phablet/.config/systemd/user
adb push scripts/glass-slipper-gallery-autostart.service /home/phablet/.config/systemd/user/
adb shell 'XDG_RUNTIME_DIR=/run/user/$(id -u) systemctl --user enable glass-slipper-gallery-autostart.service'
```

The `XDG_RUNTIME_DIR` part is there because `adb shell` runs outside the desktop session, and `systemctl --user` can't find it otherwise.

Remember the PIN? After a restart, someone has to enter it before the frame opens. I kept it so that Developer mode could stay on for adding photos or newer versions of the same app. If you give the frame away, don't forget the PIN ;).

## How long it took

I kept a log as I went, and it took five days from start to finish with each being only a few hours at night.

These are the parts I timed:

| Stage | Time |
|---|---|
| Write the first version of the app | about 10 minutes |
| Install the build tools and package it | about 27 minutes |
| Back up and unlock the tablet | about 36 minutes |
| Install Ubuntu Touch, including the dropped connection | about 2 hours |
| Write the photo upload script | about 11 minutes |

I didn't time the planning, the artwork or the testing on the tablet, so don't read this as a total. It does show where the friction is. Getting Ubuntu Touch onto the tablet took about twelve times as long as writing the first version of the app!

## Make it yours

Fork the [repo](https://github.com/ladoyle/glass-slipper-gallery), change the settings, and swap my castle for something the person you're building it for would recognise. If your screen isn't 1280x800, the clock scene scales to fit, but check that your pixels still look even.

There is probably a tablet in a drawer near you that still has a perfectly good screen. Look up its model code and see what is possible for you.

## Links

- [Glass Slipper Gallery project page](/projects/glass-slipper-gallery/)
- [Glass Slipper Gallery source and build logs](https://github.com/ladoyle/glass-slipper-gallery)
- [Ubuntu Touch on the Lenovo Tab M10 HD (X306F)](https://devices.ubuntu-touch.io/device/amar-row-wifi)
- [Installing Ubuntu Touch](https://docs.ubports.com/userguide/install.html)
- [Ubuntu Touch app permissions](https://docs.ubports.com/en/latest/appdev/platform/apparmor.html)
- [Locking and unlocking the bootloader, from Android](https://source.android.com/docs/core/architecture/bootloader/locking_unlocking)
