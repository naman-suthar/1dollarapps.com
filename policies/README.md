# Privacy policies

Each app's policy is served at `https://1dollarapps.com/<route>/privacy/`.

To move a policy here:
1. Save it as `policies/<route>.md` (Markdown; the first `# heading` is the page title, `_Effective: ..._` shows as the date).
2. Add it to `index.json`: `route` is the URL part, `app` is the app's slug in `src/data/apps.json` (or `null` if the app isn't on the site yet), `name` is the app name.
3. Push. The app's card on the home page now links here instead of the old Notion page (`src/data/privacy-external.json`).
4. Update the privacy policy URL in Play Console (and inside the app, if it links there).
