# Privacy Policy — PopNotch

_Effective: 13 October 2026_

PopNotch ("the app") turns the area around your phone's front camera into an interactive "island" that shows notifications, calls, media playback, battery status and quick replies. This policy explains what the app accesses on your device and what it does with that information.

## The short version

- **PopNotch collects nothing.** No personal data, usage data, analytics, crash reports or identifiers are collected, sold or shared.
- **PopNotch has no internet access.** The app does not request Android's INTERNET permission, so it physically cannot send anything off your device.
- **Everything happens on your phone**, in real time, and notification content is never written to storage.
- **No ads, no accounts, no third-party SDKs.**

## Permissions and what they are used for

### Notification access

Used to show incoming notifications, calls and media playback inside the island.

- The app reads the notifications that apps post to your device (for example, the sender, message text, app icon, and media title/artist/artwork) so it can display them.
- Notification actions you tap in the island (such as reply, answer/decline a call, play/pause or skip) are passed back to the original app, exactly as if you had used the system notification.
- Notification content is held in memory only while it is being displayed. It is not saved, logged, or transmitted.

### Accessibility service

Used only to draw the island around your camera, above other apps and on the lock screen, and to close a reply you started in the island when you switch to another app.

- The service listens only for "window changed" events.
- It is configured so that it **cannot read screen content**, cannot see what you type, and does not perform gestures on your behalf.
- No information obtained through the accessibility service is stored or shared.

### Seeing your installed apps

The app looks up the names and icons of installed apps so it can label notifications and let you choose which apps are allowed to appear in the island. This list stays on your device.

## Information stored on your device

PopNotch stores only your app preferences locally, such as:

- whether the island is enabled, its size, style and colors
- banner duration, haptics and landscape behavior
- the list of apps you have chosen to block
- camera position calibration for your device

These settings never leave your device, except through Android's own backup system if you have enabled device backup (which is controlled by you and Google, not by PopNotch). Uninstalling the app or clearing its data deletes them.

## Data sharing

PopNotch does not share, sell, rent or transfer any data to anyone. There are no servers, no third-party analytics, no advertising networks and no tracking.

## Children's privacy

PopNotch does not collect any personal information from anyone, including children under 13.

## Your choices

- You can revoke Notification access or the Accessibility service at any time in Android Settings. The island will stop working until you grant them again.
- You can block individual apps from appearing in the island in PopNotch's settings.
- You can delete all stored preferences by clearing the app's data or uninstalling it.

## Changes to this policy

If this policy changes, the updated version will be published at this same location with a new effective date. Because the app has no internet access, any change that would involve collecting data would require a new app version requesting new permissions, which you would see before updating.

## Contact

Questions about this policy? Contact us at **dev@1dollarapps.com**.

