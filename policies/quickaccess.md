# Privacy Policy — QuickAccess

_Effective: 23 December 2026_

## Overview

QuickAccess is a **100% offline** application made by 1 Dollar Apps ([1dollarapps.com](https://1dollarapps.com)). It does not connect to the internet, does not communicate with any server, and does not collect, transmit, or share any user data ever.

## Data Collection

**We collect nothing.** Specifically:

- No personal information
- No usage analytics or telemetry
- No crash reports sent externally
- No device identifiers
- No location data
- No browsing history
- No contacts or call logs
- No advertising IDs

## Data Storage

All data is stored **locally on your device** and never leaves it:

- **Files you add** (images, PDFs, videos, text): when you add a file you choose "How to keep it":
  - **Keep a private copy** (files up to 10 MB): the file is copied to the app's private internal storage, where other apps can't access it.
  - **Link to original**: the app keeps Android's permission to open that one file where it already is, and stores no copy. Removing it from QuickAccess doesn't delete your original file.
- **Preferences** (trigger gesture, brightness setting) are stored in local SharedPreferences.
- **File metadata** (names, order) is stored in a local SQLite database.

When you delete a file from QuickAccess or uninstall the app, its copy and all associated data are permanently removed from your device. Linked originals stay where they are.

## Backup

If Android backup is turned on for your phone, Android may include QuickAccess's data (your settings, the file list and saved copies) in your Google account backup so it can be restored on a new phone. That backup is handled by Google under its own privacy policy, and we can't access it. You can turn it off in your phone's backup settings.

## Network Access

QuickAccess **does not request internet permission**. It cannot make network calls of any kind. There are:

- No API calls
- No server connections
- No cloud storage or sync
- No remote analytics
- No ad networks
- No third-party SDKs that transmit data

## Accessibility Service

QuickAccess uses Android's Accessibility Service **solely** to detect volume button presses and show your saved files. The service:

- **Does not** read or record screen content
- **Does not** observe or log your actions in other apps
- **Does not** collect passwords, messages, or any on-screen text
- **Does not** transmit any information

The Accessibility Service is used exclusively as a hardware button listener. It is set up so it cannot read the content of your screen.

## Other permissions

- **Wake lock and screen brightness:** when you open a file with the buttons, QuickAccess can wake the screen and keeps it on, at the brightness you chose, while the file is shown.
- **Quick Settings tile:** opens your files from Quick Settings.

## Third-Party Services

QuickAccess uses **zero** third-party services. There are no analytics platforms, no crash reporting tools, no ad networks, and no social media SDKs embedded in the app. It uses the open-source Coil library only to show images, GIFs and video frames on your device.

## Changes to This Policy

If this policy is updated, the changes will be reflected in this document with an updated date. Since the app is fully offline, no data practices can change without a new app version being installed.

## Contact

If you have questions about this privacy policy, contact us at:

**Email:** [dev@1dollarapps.com](mailto:dev@1dollarapps.com)

