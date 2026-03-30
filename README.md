# widgetDemo — Live clock widgets (Android & iOS)

React Native app with a **live clock preview** and **platform home-screen widgets**. Android uses [`react-native-android-widget`](https://github.com/sAleksovski/react-native-android-widget) so the widget UI is built in React; iOS uses a **WidgetKit + SwiftUI** extension (`liveClockWidget`), separate from the RN bundle.

| | Android | iOS |
|--|---------|-----|
| **Widget stack** | React Native → remote views | Native SwiftUI |
| **Main app** | RN 0.84 | same |

## Preview

| In-app screen | Home screen |
|---------------|------------|
| Clock updates every second | Android: RN-rendered widget; iOS: SwiftUI timeline |

## Features

- **Android**: `LiveClockWidget` (`src/widgets/liveClockWidget.tsx`), minute-based updates via `AlarmManager`, boot restore via `BootReceiver`, optional **Sync** from the app.
- **iOS**: WidgetKit `liveClockWidget` target; system-driven timeline; **Sync** calls into native `LiveClockModule.reloadWidget` when implemented.
- Shared **dark / purple** styling on Android; iOS widget UI is defined in `ios/liveClockWidget/liveClockWidget.swift`.

## Requirements

- **Node** ≥ 22.11 ([`package.json`](./package.json) `engines`)
- **Android**: SDK as required by RN 0.84, device or emulator API 24+
- **iOS**: Xcode with Widget Extension capability; iOS version supported by your WidgetKit target

## Getting started

### 1. Clone

```bash
git clone https://github.com/<YOUR_GITHUB_USER_OR_ORG>/widgetDemo.git
cd widgetDemo
```

Replace the URL with your published repository.

### 2. Install

```bash
yarn install
# or: npm install
```

### 3. Run Android

```bash
npx react-native run-android
```

**Add the widget:** long-press home screen → **Widgets** → **LiveClock Widget** (label from `AndroidManifest.xml`).

### 4. Run iOS

```bash
cd ios && pod install && cd ..
npx react-native run-ios
```

**Add the widget:** long-press home screen → **Edit Home Screen** → **+** → search for **My Widget** (or whatever you set in `configurationDisplayName` inside `ios/liveClockWidget/liveClockWidget.swift`).

## Project structure

```
├── App.tsx                      # Main UI, platform widget sync
├── index.js                     # App registration + Android widget task handler
├── widgetTaskHandler.tsx        # Android: WIDGET_* actions → render LiveClockWidget
├── src/
│   ├── widgets/
│   │   └── liveClockWidget.tsx  # Android widget RN tree (FlexWidget / TextWidget)
│   └── nativeModules/
│       └── liveClockBridge.ts   # iOS: reloadWidget bridge (optional)
├── android/app/src/main/
│   ├── AndroidManifest.xml      # LiveClockProvider, BootReceiver, RN widget service
│   ├── java/com/widgetdemo/
│   │   ├── LiveClockProvider.kt # AlarmManager + RNWidgetProvider subclass
│   │   └── BootReceiver.kt      # Reschedule alarm after reboot
│   └── res/
│       ├── xml/live_clock_provider.xml
│       └── layout/rn_widget_init_layout.xml
└── ios/
    ├── liveClockWidget/         # WidgetKit extension (Swift)
    └── widgetDemo/              # RN host app
```

## How it works (short)

1. **Android**: `LiveClockProvider` schedules `AlarmManager` work; updates trigger the library background task, which runs `widgetTaskHandler` and re-renders `LiveClockWidget`.
2. **iOS**: `TimelineProvider` in `liveClockWidget.swift` builds a `Timeline`; SwiftUI draws the widget. It is **not** rendered from the JavaScript bundle.
3. **App**: [`App.tsx`](./App.tsx) refreshes the on-screen clock every second and uses **Sync to Home Screen Widget**: `requestWidgetUpdate` on Android, `reloadiOSWidget()` on iOS when the native module is present.

## Scripts

| Command | Purpose |
|---------|---------|
| `yarn start` | Metro bundler |
| `yarn android` | Run Android app |
| `yarn ios` | Run iOS app |
| `yarn lint` | ESLint |
| `yarn test` | Jest |

## Tech stack

- React 19 / React Native 0.84
- TypeScript
- `react-native-android-widget`
- `react-native-safe-area-context`
- iOS: WidgetKit, SwiftUI

## License

MIT
