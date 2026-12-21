# Privacy Policy — Holey Controls

_Effective: 22 December 2026_


## Overview

Holey Controls is an Android app made by 1 Dollar Apps ([1dollarapps.com](https://1dollarapps.com)). It provides assistive overlay controls and quick-access panels triggered from your camera punch-hole.

We do not collect data. We do not share data. We do not have servers. The app itself makes no network requests. The only exception is the optional QR scanner, which uses Google's scanning components (see below).


## Internet and Google's QR scanner

Holey Controls' own code makes no network requests, and nothing about you is ever sent to us.

The optional **QR scanner** uses Google's ML Kit barcode scanning and Google Play services. These Google components add Android's internet permission to the app. Google states that ML Kit may contact Google servers to receive bug fixes and model updates, and may send Google anonymous metrics about how the scanning feature performs. That is handled by Google under the [Google Privacy Policy](https://policies.google.com/privacy) and the [ML Kit terms](https://developers.google.com/ml-kit/terms). It does not include your camera images or the codes you scan.

The ACCESS_WIFI_STATE and ACCESS_NETWORK_STATE permissions are used solely to read device connectivity status for on-device quick toggles (e.g., Wi-Fi on/off). These permissions do not enable the app to send or receive any data over the network.


## No Data Collection

We collect **zero** data. This includes:

- No personal information (name, email, phone number, location)
- No device identifiers (IMEI, advertising ID, Android ID)
- No usage data or app activity
- No crash reports or diagnostics sent to us
- No behavioral data or interaction logs

## No Analytics

Holey Controls contains **no analytics SDK** of any kind.

- No Firebase Analytics
- No Google Analytics
- No Mixpanel, Amplitude, Segment, or any third-party analytics
- No crash reporting services (Crashlytics, Sentry, etc.)
- No A/B testing or feature flag services

## No User Tracking

We do not track you - not inside the app, not across apps, not across websites.

- No advertising identifiers are read or used
- No fingerprinting of any kind
- No cross-app or cross-device tracking
- No user profiles are created or stored

## On-Device Processing Only

Everything Holey Controls does happens entirely on your device:

- Your settings are saved to your device's local storage only
- No setting, preference, or configuration is ever uploaded anywhere
- All processing, rendering, animations, gesture detection - runs locally on your phone's hardware

## Accessibility Service

Holey Controls uses Android's Accessibility Service permission. This is required to:

- Detect taps on camera punch hole
- Execute quick actions (launch apps, toggle settings, navigate back, home, recents, notifications, quick settings, split screen, the power menu, screenshots and locking the screen)
- Notice when a fullscreen app or the notification shade is open, by the type of windows on screen, so the controls can step out of the way

**The Accessibility Service is NOT used to:**

- Read any text, content, or data displayed on your screen
- Record your screen or take screenshots
- Monitor your keystrokes, passwords, or inputs
- Access any app's data or content
- Transmit anything off your device

This is explicitly stated in the app before you enable the service, and it is enforced by the app's code — there is no code path that reads screen content.


## Camera

Holey Controls uses the camera permission only for features you start yourself:

- **Mirror:** shows a live preview from your front camera on screen. The picture is only displayed; it is never recorded, saved or sent anywhere.
- **Flashlight:** switches your camera's torch on and off.
- **QR scanner:** Google Play services opens its own scanner and returns only the text of the code to Holey Controls. Holey Controls never receives the camera images. It then opens the link, or joins the Wi-Fi network, that the code contains.

## Other permissions

- **Modify system settings** (optional): only for the auto-rotate and brightness controls, when you use them.
- **Do Not Disturb access** (optional): only for the Do Not Disturb toggle, when you tap it.
- **Wi-Fi and Bluetooth state:** to show whether they are on in the panel's toggles.
- **List of apps:** so you can choose apps to open from the panel. The list is used only on your phone.
- **Quick Settings tile:** to open the controls from Quick Settings.
- **Vibration:** for haptic feedback.

## Local Storage

The only data stored by Holey Controls is your in-app settings (toggle preferences, calibration, etc.). This data is:

- Stored using Android's SharedPreferences on your device
- Never sent to us. If Android backup is turned on for your phone, Android may include these settings in your Google account backup so they can be restored on a new phone; that backup is handled by Google under its own privacy policy
- Deleted when you uninstall the app
- Never shared with us or any third party

## Third-Party SDKs

Holey Controls uses standard Android libraries, plus Google's ML Kit barcode scanning and Google Play services code scanner for the optional QR scanner (described above).

There are no third-party advertising, analytics, or data broker SDKs in this app.


## Children's Privacy

Because we collect no data whatsoever, Holey Controls is safe for users of all ages. We do not knowingly collect information from anyone, including children under 13.


## Changes to This Policy

If this policy ever changes, the updated version will be published here with a new effective date.


## Contact

If you have any questions about this privacy policy, you can reach us at:

**Email:** [dev@1dollarapps.com](mailto:dev@1dollarapps.com)


_Holey Controls is a private, on-device app. Your phone is yours._

