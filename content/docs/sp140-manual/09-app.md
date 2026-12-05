---
title: "9. OpenPPG App"
description: "Use the OpenPPG app with your SP140: pairing, firmware updates, the Bluetooth battery, airspace and traffic alerts, the cockpit, and loadouts"
weight: 11
slug: "app"
---

The OpenPPG app turns your phone into a cockpit display for your SP140 v2.5. It connects to the hand controller and the battery over Bluetooth, shows live telemetry, airspace and air traffic on a moving map, logs your flights, and updates the hand controller's firmware over the air.

The app works with any paramotor, gas or electric. The hand controller and battery features need an SP140 v2.5.

**Video tutorials:** sections 9.2 to 9.7 each have a short video that shows the steps. To watch them all in one go, see the [full app walkthrough](https://www.youtube.com/watch?v=Lpol_RNm0Dc) on YouTube (11 minutes).

## 9.1 Getting started

1. **Android:** the app is free on [Google Play](https://play.google.com/store/apps/details?id=com.openppg.sigma).
2. **iPhone:** the iOS app is in beta. Sign up for an invite at [openppg.com/beta](https://openppg.com/beta/).
3. Sign in to your OpenPPG account in the app. Airspace and air traffic only work when you're signed in.
4. Allow the permissions the app asks for. **Bluetooth** connects your hand controller and battery. **Location** places you on the map and powers flight tracks, airspace alerts and traffic alerts. **Notifications** carry controller alerts and update notices. **Background monitoring** keeps flight logging and Bluetooth running when the app isn't on screen.

Everything starts from the cockpit. Open the **menu** (☰) at the top right to get to **Cockpit**, **Flights** and **Hangar**, and to **Settings** with the gear icon. The **Hangar** has three tabs: **Loadouts**, **Gear** and **Devices**.

The screenshots in this chapter are from Android. The iPhone app has the same features, and a few buttons sit in slightly different places.

## 9.2 Pairing the hand controller

The hand controller shows up under **Devices** once your active loadout uses an SP140 v2.5. If it's missing, add your SP140 to your gear and build a loadout with it first (see [9.7](#97-gear-and-loadouts)).

{{< youtube id="klAoM_dXONI" title="How to pair your hand controller" loading="lazy" >}}

1. Take the propeller off and turn on your paramotor.
2. From the cockpit, open the menu and tap **Hangar**, then **Devices**, then **Controller**.
3. Tap **Pair hand controller**.
4. On the hand controller, **press and hold the red button for 10 seconds**, until it buzzes. A Bluetooth icon then flashes on its screen.
5. When you see the icon, tap **I see the icon**. The app looks for your hand controller.
6. When **OpenPPG SP140** appears in the list, tap **Pair**. Your phone asks you to confirm. Tap **Pair** again.
7. When the app says **Connected**, you're done.

You only pair once. After that, the app reconnects to the hand controller on its own whenever both are on. If pairing mode ends before the app finds the controller, hold the red button again for 10-15 seconds and tap **Start over**.

{{< app-screens "hangar-devices|Hangar › Devices" "pair-hold|Hold the red button for 10 seconds" "pair-found|Tap **Pair**" "pair-connected|Connected" >}}

The **Controller** page also shows the hand controller's sensors, and lets you switch **Performance Mode** between Chill and Sport (see [5.4](../first-start/#54-throttle-modes-sport--chill)), the screen **Orientation**, a light or dark **Interface**, and metric or imperial **Units**. Orientation and Interface take effect after the hand controller restarts.

## 9.3 Updating the firmware

From firmware v8.0 onward, you can update the hand controller from the app with no cable. To update over USB-C instead, use the configurator described in [8.5](../after-flight/#85-firmware-updates).

{{< youtube id="Rhmc_fn28_g" title="How to update the firmware" loading="lazy" >}}

1. With the hand controller connected, open the menu and tap **Hangar**, then **Devices**, then **Controller**.
2. Under **Firmware**, the app shows whether a new version is available. Tap it, and the app checks for the latest release.
3. Tap **Install Update**.
4. **Make sure you're on the ground**, then tap **Start**. The hand controller restarts as part of the update.
5. The update downloads and installs. Keep the app open and stay near the hand controller until it finishes.
6. When it's finished, tap **Done**. The hand controller restarts. If the app asks you to, reconnect, and the new version shows under Firmware.

{{< app-screens "controller|Controller page" "firmware-available|Tap **Install Update**" "firmware-done|Update finished" >}}

**Beta firmware:** to try new firmware before it's released to everyone, open the menu, tap **Settings**, scroll to **Developer** at the bottom, and turn on **Beta firmware updates**. The next time you check for updates, beta releases are included. Beta releases may be less tested.

## 9.4 Bluetooth battery

The app connects straight to the battery's BMS (battery management system) over Bluetooth.

{{< youtube id="4HewZgLrrGE" title="How to set up your Bluetooth battery" loading="lazy" >}}

1. Turn on your battery.
2. Open the menu and tap **Hangar**, then **Devices**, then **Battery**. Battery shows up here once your loadout uses an SP140 v2.5.
3. Tap **Find BMS**. When your battery appears, tap **Connect**. After this, the app reconnects to it automatically.

You'll see the battery's state of charge, voltage, current and power, the voltage of every cell, and the pack temperatures.

### Controls

Tap the three dots at the top right and choose **Controls**. These don't need a passcode.

- **Allow charging** and **Allow discharge** turn charging and power output on and off.
- **Manual cell balancing:** the cells balance automatically while charging, so you'll rarely need this. If you turn it on, turn it off again when you're done, or it keeps draining the high cells while the pack sits.
- **Sleep BMS** shuts the battery down so it stops drawing power from the cells. The pack disconnects from the app. Wake it with the hardware switch or by plugging in a charger. With the standard OpenPPG settings, the BMS also shuts itself off after three hours of not being used.

### Storage Mode

Storage Mode caps how far the battery charges. It doesn't drain the pack.

1. Tap the three dots and choose **Storage Mode**.
2. Drag the slider to the limit you want (50-100%). Below the slider, the app shows the voltage where charging will stop. For long-term storage, **50%**, the lowest setting, keeps the charger from topping the pack up past the 30-50% storage range in [8.2](../after-flight/#82-short---long-term-storage).
3. Tap **Apply** and wait until it says **Saved to the pack**.
4. Once the battery is at its storage charge, you can tap **Sleep** to help it hold that charge.

A banner on the battery page shows the storage limit, and the gauge shows the actual charge. **Before your next full charge**, tap the banner, slide it back to 100%, and tap **Apply**.

{{< app-screens "battery|Battery page" "battery-controls|Controls" "battery-storage|Storage Mode" >}}

### In-depth settings

The BMS settings give full control over every battery parameter, and you'll rarely need them. Only change them if OpenPPG support asks you to: bad values can disable charging, trigger protection cut-offs, or in the worst case damage cells.

1. Tap the three dots and choose **Settings**.
2. Read the warning, then tap **Continue**.
3. Enter the passcode from OpenPPG and tap **Unlock**.

If you're not sure about a value, leave it as it is. To go back to the standard OpenPPG settings, tap **Apply** at the top of the settings page.

## 9.5 Map layers, airspace & air traffic

**Airspace, TFR and traffic information in the app is advisory only.** It doesn't replace a preflight briefing. Always check official sources before you fly, and keep a lookout: not every aircraft broadcasts its position.

{{< youtube id="OYat-8f9ffk" title="How to use map layers and air traffic" loading="lazy" >}}

### Base map

In the cockpit, tap the layers button and pick a base map:

- **Satellite** shows roads, fields and buildings from above. It works well in the air.
- **Normal** is a simple road map.
- **Terrain** shows hills and ridges.

### Airspace

1. Make sure you're signed in. Open the menu, tap **Settings**, then **Airspace**.
2. Turn on **Show Airspace Zones**. This also turns on live US TFRs (temporary flight restrictions) and **Airspace Alerts**, which warn you when you get close to, or enter, controlled or restricted airspace.
3. Below that, choose which airspace types show on the map. You still get alerts for the types you hide.

Live TFRs cover the United States only. Elsewhere, you can load your own airspace as an OpenAir (.txt) file under **Upload Custom Airspace**.

### Air traffic

1. Open the menu, tap **Settings**, then **Air Traffic**.
2. Turn on **Show Air Traffic**.
3. The **Distance** and **Altitude** filters only change which aircraft show on the map. You're still warned when other aircraft get close.
4. **Alert Sensitivity** sets how close traffic can get before you're warned.

{{< app-screens "airspace-settings|Settings › Airspace" "traffic-settings|Settings › Air Traffic" >}}

### Reading the map

Each aircraft points in the direction it's flying and shows its height above or below you. The pink line shows where it's headed over the next five minutes.

When traffic gets close, the app warns you with an alert card at the bottom of the map. If the aircraft is close, near your height, and heading your way, the alert turns red. That's a **critical alert**.

{{< app-screens "traffic-map|Airspace and nearby traffic" "traffic-alert|A critical traffic alert" >}}

## 9.6 Customizing the cockpit

You can move instruments, change their size, choose which ones you see, and keep separate layouts for portrait and landscape.

{{< youtube id="JjBVq_mh748" title="How to customize your cockpit" loading="lazy" >}}

1. Open the menu, tap **Settings**, then **Edit Cockpit Layout**.
2. Drag any instrument to move it.
3. Tap **Edit Layout** to choose **Small**, **Medium** or **Large** instruments, and to turn instruments on or off, such as **Glide Ratio**. There are also cards for arrival charge, your motor and your battery. Tap **BLE** to see cards for a battery you've connected to directly over Bluetooth (see [9.4](#94-bluetooth-battery)). Close the panel when you're done.
4. To set up landscape, rotate your phone and place your instruments where you want them. The cockpit saves a portrait and a landscape layout separately.
5. Tap **Save**. On iPhone, Save is inside Edit Layout.

Back in the cockpit, rotate your phone to switch between your two layouts. Set your cockpit up on the ground, not in flight.

{{< app-screens "cockpit|Cockpit" "cockpit-edit|Edit Layout" >}}

## 9.7 Gear and loadouts

The **Hangar** holds two things. **Gear** is everything you own: wings, paramotors, propellers and batteries. A **loadout** is the complete set of gear you take on a flight.

{{< youtube id="ISrYasSzTXM" title="How to build a loadout" loading="lazy" >}}

### Adding gear

You only need to add each item once.

1. Open the menu, tap **Hangar**, then **Gear**.
2. Tap **Add wing**, then pick the maker, the model and the size.
3. Choose its colors and tap **Add to my gear**.

Add your paramotors, propellers and batteries the same way.

### Building a loadout

1. In the Hangar, open **Loadouts** and tap **New loadout**.
2. Give it a name.
3. Pick the wing, the paramotor, the propeller and the battery.
4. Tap **Create loadout**, then **Use it now**.

A label in the Hangar shows which loadout is in use. Every flight you record is logged with that loadout. To use the hand controller and battery features, your loadout needs to include your SP140 v2.5.

Open any loadout to see how it flies. It tracks your flights, flight time, distance and watt-hours per mile, so you can compare setups.

{{< app-screens "gear|Your gear" "loadout-new|New loadout" "loadout-detail|Loadout stats" >}}

## 9.8 Flight logging

With **Auto-record when motor starts** turned on in Settings, the app starts recording a flight as soon as your hand controller is armed. You can also start a recording yourself with the **REC** button in the cockpit. Your recorded flights are under **Flights** in the menu.
