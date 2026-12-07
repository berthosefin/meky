# Meky

Meky is an offline Android notebook for USSD codes. Save the USSD formulas you use often, fill in their variables, and launch them in the dialer with a single tap.

- **Download the latest APK:** https://github.com/berthosefin/meky/releases/latest/download/meky.apk
- **Website:** https://berthosefin.github.io/meky/
- **Platform:** Android (USSD sessions are not available on iOS)

## Features

- **Save USSD codes** with a name and a formula containing named variables, e.g. `#1*4*1*{NUMERO}*{MONTANT}#`.
- **Automatic variable detection** — every unique `{NAME}` in a formula becomes an input field.
- **Live preview** of the substituted formula before launching it.
- **One-tap launch** in the Android dialer via a percent-encoded `tel:` URI (no call permission required).
- **Search** codes by name or formula.
- **Pin favorites** so your most-used codes stay at the top of the list.
- **Backup & restore** — export the whole notebook to a versioned JSON file and import it again (merge or replace), with no account and no cloud.
- **Fees & savings calculator** for withdrawals and transfers (generic rate tables, fully offline).
- **100% offline** — all data is stored locally on the device with MMKV.
- **Automatic dark/light theme** following the system preference.
- **Bilingual French/English interface** — detected from the device language (English fallback), with a manual switch that is remembered. Secondary actions (backup, fees, language) live in a single `⋮` menu to keep the header clean. The download site is bilingual too.

## Tech stack

- [Expo](https://expo.dev/) SDK 57 with [Expo Router](https://docs.expo.dev/router/introduction/)
- React Native 0.86 / React 19
- TypeScript
- [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- [react-native-mmkv](https://github.com/mrousavy/react-native-mmkv) for local storage
- Jest for unit tests

## Requirements

- Node.js 22+ and npm
- An Android device or emulator (for running the app)
- An [Expo account](https://expo.dev/) and EAS CLI for cloud builds

## Getting started

```bash
npm install
npx expo start --android
```

You can also run `npm run android` to start Expo and open the app on a connected Android device.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Start Expo and open the app on Android |
| `npm test` | Run the Jest unit tests |
| `npm run typecheck` | Run TypeScript with `tsc --noEmit` |

## Building an APK

Builds use EAS Build with the `preview` profile, which produces an installable APK:

```bash
npx eas-cli@24.7.0 build --platform android --profile preview
```

The `production` profile produces an Android App Bundle (`app-bundle`) for store distribution.

## Releasing

The download button on the website points to:

```
https://github.com/berthosefin/meky/releases/latest/download/meky.apk
```

So a new release only needs an asset named exactly **`meky.apk`**; the download link stays valid without changing the site.

1. Bump the version in `app.json` (`expo.version`) and increment `expo.android.versionCode`.
2. Update the displayed version in `docs/index.html` (`version.label` in both the `fr` and `en` translations).
3. Commit and push to `main` (GitHub Pages serves the `docs/` folder).
4. Build the APK, rename it to `meky.apk`, and publish a GitHub release:

   ```bash
   gh release create vX.Y.Z ./meky.apk --title "Meky vX.Y.Z" --notes-file release-notes.md
   ```

5. Verify that `releases/latest/download/meky.apk` resolves to the new asset.

## Project structure

```
app/                 Expo Router screens (home, code editor/runner, fees)
src/components/      Reusable UI components
src/lib/             Pure logic (parsing, USSD encoding, filtering, fees)
src/storage/         MMKV persistence layer
docs/                Static landing page (GitHub Pages)
openspec/            Specs and change history
assets/              App icons, splash screen, images
```

## How USSD launching works

Meky builds the final formula by substituting variables, percent-encodes `#` and `*`, then fires an Android `ACTION_DIAL` intent through `expo-intent-launcher` (with `Linking.openURL` as a fallback). The system dialer recognizes it as a USSD code and pre-fills it; the user confirms with the call button. No `CALL_PHONE` permission is required. See [`docs/ussd-spike.md`](docs/ussd-spike.md) for the device findings behind this approach.

## License

[0BSD](LICENSE)
