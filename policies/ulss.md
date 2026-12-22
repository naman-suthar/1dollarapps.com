# Privacy Policy — Ultimate Lock Screen Studio

_Effective: 23 December 2026_

"Ultimate LockScreen Studio" (ULSS) is an Android app made by 1 Dollar Apps ([1dollarapps.com](https://1dollarapps.com)). It that lets you customize your lock screen with wallpapers, animated backgrounds, widgets, and clock styles. This policy explains exactly what data the app handles, and what it does not.

The app offers two completely separate ways to process your wallpaper, and you choose which one to use.

## 1. Two Processing Modes

### A. On-device mode (default, processed on your phone)

By default, every wallpaper is processed entirely on your phone using a segmentation model bundled inside the app. When you pick an image, GIF, or video, the foreground subject is extracted locally on your device. **Your images, thumbnails and their metadata never leave your phone in this mode.** You do not need to provide an email or even have a network connection to use it. (The app still connects to Firebase in the background, as explained in section 2.)

### B. Server mode (optional, opt-in)

Server mode is available for higher-quality or more complex segmentation, such as longer videos or transparent-foreground video output. It is never used unless you explicitly choose it. When you do:

- The selected image, GIF, or video is uploaded directly to our private storage (Cloudflare R2) using a short-lived signed URL scoped to that single file.
- Our segmentation model, running on GPU servers at Modal, reads the upload and produces a transparent foreground and/or background file, which is saved to our private storage.
- Your phone downloads the result and stores it locally.
- **The original upload is deleted automatically within 24 hours.**
- **The finished results and a record of the job are kept** so you can open them again from your server history, including after reinstalling. They stay private and are only reachable through short-lived links. Write to us (section 8) and we will delete them.

You can return to on-device mode at any time. Your photos and videos are never uploaded unless you start a server-mode job.

## 2. Firebase connection when the app starts

So that server mode and purchases are ready when you need them, the app signs in to Google Firebase each time it starts, using **anonymous** Firebase Authentication. This creates a random account ID that is not linked to your name, email or device identifiers, and Firebase also creates an installation ID for the app. No photos, videos or email address are sent at this point. The app may also download a setting from Firebase Remote Config that it uses to protect purchase requests.

## 3. Email Address (optional)

We collect one piece of identifying information, and only when you opt into server mode or purchase credits: your email address.

- **Why we ask:** server segmentation consumes computing resources, so each server job costs credits. Credits are tied to your email so we can grant credits you purchase and let you continue where you left off if you reinstall.
- **What we store:** the email, a SHA-256 hash of the email, your credit balance, and a record of your past jobs.
- **How we use it:** to verify Google Play purchases, grant credits, deliver results, and send a push notification (through Firebase Cloud Messaging) when a server job finishes.
- **How long we keep it:** until you ask us to delete it. Email us (section 8) and we will delete your email, credit balance, job history and stored results.
- **What we never do:** we do not share or sell your email, we do not use it for marketing, we do not link it to any identifier outside our own backend.
- **If you only use on-device mode**, no email is requested and none of your photos, videos or job records exist on our servers. Only the anonymous Firebase sign-in described in section 2 is created.

The email picker shown in the app reads only the email address you select from the Google emails already configured on your device. It does not request any other Google data, does not sign you into any service, and does not access your inbox, calendar, contacts, or files.

## 4. Data we do not collect

- We do not collect contacts, location, call logs, SMS, or browsing history.
- We do not collect device identifiers like IMEI, MAC, or advertising IDs.
- We do not track you across other apps or websites.
- We do not collect analytics that identify individual users.
- We do not include third-party advertising SDKs.

## 5. Permissions and how each is used

- **Internet**: for the Firebase connection (section 2), optional server mode and purchases.
- **POST_NOTIFICATIONS**: to show ongoing progress for server jobs and to forward your incoming notifications onto the lock screen.
- **Accessibility Service**: used solely to display the Power Lockscreen wallpaper. It only notices when the window on screen changes, is set up so it cannot read screen content, and does not read, log, or transmit any content from other apps.
- **Notification access**: optional. Used to preview notifications on the custom lock screen. Notification content stays on the device and is never uploaded.
- **Foreground Service**: keeps frame extraction running during local video/GIF processing, and keeps server uploads and downloads running.
- **Modify system settings, Do Not Disturb access**: used by the lock screen quick toggles. They do not access remote services or upload data.
- **Google Play Billing**: to buy credits. Payments are handled by Google Play; we never see your payment details.

## 6. Third-party services

We do not use any third-party advertising, attribution, or analytics SDKs. To run server mode and purchases we use these service providers, each under its own privacy terms:

- **Google Firebase** (Authentication, Cloud Firestore, Cloud Functions, Cloud Messaging, Remote Config): anonymous sign-in, your email, credits and job records, purchase checks and job-finished notifications.
- **Cloudflare R2**: private storage for uploads (deleted within 24 hours) and results.
- **Modal**: GPU servers that run the segmentation model on your uploads.
- **Google Play**: purchases.

On-device mode uses the open-source ONNX Runtime library, which runs entirely on your phone.

## 7. Security

- All network traffic uses HTTPS with TLS 1.2 or higher.
- Server uploads use short-lived signed URLs scoped to a single file path.
- Your email is also stored as a SHA-256 hash so it can be used as an opaque identifier without exposing the raw value.
- Credit balances and purchase verification happen inside Firebase Cloud Functions using server-side transactions; the app never holds a writable credit ledger.

## 8. Contact, data deletion and changes

For privacy questions or to delete your data (email, credits, job history and stored results), contact **[dev@1dollarapps.com](mailto:dev@1dollarapps.com)** from the email address you used in the app.

We may update this policy from time to time. The new version will be published at this address with a new effective date, and material changes will be surfaced in the app on next launch.

