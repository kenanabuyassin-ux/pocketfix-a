# PocketFix AI (core version, not yet run on a device)

## Run
    npx create-expo-app@latest app --template blank
    cd app
    npx expo install @react-native-async-storage/async-storage expo-updates expo-file-system expo-battery expo-network expo-image-picker expo-document-picker expo-print expo-sharing expo-image-manipulator @expo/vector-icons
    # copy App.js and src/ from this package into app/
    EXPO_PUBLIC_API_URL=http://YOUR-COMPUTER-IP:3000 npx expo start

Server: `ANTHROPIC_API_KEY=... node server/server.js`
Test RTL in a development build (`npx expo run:android` / `run:ios`), not Expo Go.

## Platform limits
- No app can read per-app storage on iOS; iOS also gives no per-app data usage.
- Duplicate detection compares only the files you pick, and finds exact copies.

## Not built yet
Video compression, in-app voice recording, per-app data statistics (Android native module), automatic library-wide duplicate scan.

## Before store release
HTTPS hosting, app attestation or accounts for the AI endpoint, privacy policy and AI data disclosure, translated scam reasons and permission texts, icons, device testing, EAS Build.
