# Privacy Policy — DockBar

_Effective: 22 December 2026_

DockBar is a simple productivity app made by 1 Dollar Apps ([1dollarapps.com](https://1dollarapps.com)). This policy explains clearly what data the app accesses, and what it does not.


## What DockBar Does

DockBar places a persistent dock in your navigation bar so you can quickly access your pinned and recently used apps. It runs as an Accessibility Service to detect which app is in the foreground and adjust the dock's visibility accordingly.


## Data We Access

### Installed Apps

DockBar reads the list of apps installed on your device so you can pin them to your dock, and Android tells it when an app is installed, updated or removed so the list stays current. This list never leaves your device.

### App Usage

DockBar uses Android's Usage Stats permission to show your recently used apps in the dock. This data is read locally on your device and is never collected, stored externally, or shared.

### Foreground App (Accessibility Service)

DockBar uses an Accessibility Service to know which app is currently open. This is used only to hide the dock during fullscreen content, while the screen is locked, while the keyboard is open and in apps where you chose to hide it. DockBar looks only at the package name of the app in front and at which kinds of windows are on screen (for example the keyboard or a fullscreen video). It does not read text or any other content from other apps, and nothing is recorded or transmitted.


## Data We Do Not Collect

DockBar does **not**:
- Collect any personal information
- Access your contacts, messages, camera, microphone, or location
- Use analytics, crash reporting, or advertising SDKs
- Store any data outside of your device
- Share any data with third parties


## 100% Offline. Always.

DockBar has no internet permission and makes zero network calls. There are no servers, no cloud sync, no telemetry, and no analytics. Everything the app does happens entirely on your device. You can verify this yourself — DockBar does not request the INTERNET permission in its manifest.


## Permissions Explained

| Permission | Why it's needed |
|---|---|
| Accessibility Service | Detect foreground app to manage dock visibility |
| Usage Stats | Show recently used apps in the dock |
| Vibrate | Haptic feedback on long-press interactions |
| Request Ignore Battery Optimizations | Keep the dock service running reliably in the background |
| List of installed apps | Let you choose which apps to pin to the dock |
| Quick Settings tile | Show or hide the dock from Quick Settings |
| Advanced Protection status | On Android 16 and newer, check whether Android's Advanced Protection mode is on, because it switches off accessibility apps; DockBar uses this only to explain why the dock can't run |


## Data Storage

All app preferences (pinned apps, dock settings) are stored locally on your device using Android's standard SharedPreferences. They are never sent to us. If Android backup is turned on for your phone, Android may include these settings in your Google account backup so they can be restored on a new phone; that backup is handled by Google under its own privacy policy.


## Children's Privacy

DockBar does not knowingly collect any information from anyone, including children under the age of 13.


## Changes to This Policy

If this policy changes, the updated version will be posted with a new effective date. Continued use of the app after changes constitutes acceptance of the revised policy.


## Contact

If you have any questions about this privacy policy, contact us at:
**[dev@1dollarapps.com](mailto:dev@1dollarapps.com)**

