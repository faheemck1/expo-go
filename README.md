# Travel Assistant – Expo WebView Wrapper

This Expo app wraps your existing Flask website so you can run it inside a mobile app with support for:
- Login sessions (cookies)
- File upload for profile pictures
- Android hardware back button
- Pull-to-refresh
- External links (e.g., Wikipedia/Google Maps) opening in the device browser
- Geolocation (for nearby places)

## Getting started

1. Install dependencies
```bash
npm i -g expo

```

2. Point the app to your backend
- In `App.js`, set `START_URL` to your deployed Flask URL (e.g., `https://your-domain.com`).
- During local development, run your Flask app on your machine and use your LAN IP, e.g. `http://192.168.X.X:5000`.
- Add your host(s) to the `IN_APP_HOSTS` array so they keep navigation in-app.

3. Run on your phone with Expo Go
```bash
npx expo start
```
Scan the QR code with Expo Go on Android/iOS.

4. Configure permissions
- iOS: `Info.plist` strings are already set in `app.json` for Location, Camera, and Photos.
- Android: Location, Camera, and Image read permissions are set in `app.json`.

5. Build installable binaries with EAS (optional)
```bash
npx expo install expo-dev-client
npx eas login
npx eas build:configure
npx eas build -p android
npx eas build -p ios
```

## Notes
- If your site uses cookies for auth (Flask sessions), WebView will keep them per domain.
- If any links should open in the external browser, make sure their host isn’t in `IN_APP_HOSTS`.
- If you use `navigator.geolocation` in the site, allow location permission when the app asks.

