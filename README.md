<<<<<<< HEAD
# rn-android-clock-widget
A real-time live clock Android home screen widget built with React Native.
=======
# React Native Android Clock Widget

A real-time live clock home screen widget built with React Native and [`react-native-android-widget`](https://github.com/sAleksovski/react-native-android-widget).

## Preview

| App Screen | Home Screen Widget |
|---|---|
| Live clock updates every second | Widget updates every minute |

## Features

- Live clock & date on Android home screen
- Auto-updates every minute via AlarmManager
- Force sync from inside the app
- Gradient dark UI (navy + purple)
- Fully written in React Native + TypeScript

## Tech Stack

- React Native 0.76+
- TypeScript
- react-native-android-widget
- react-native-safe-area-context

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/react-native-android-clock-widget.git
cd react-native-android-clock-widget
```

### 2. Install dependencies
```bash
yarn install
# or
npm install
```

### 3. Clean build and run
```bash
cd android && ./gradlew clean && cd ..
npx react-native run-android
```

### 4. Add widget to home screen

1. Long-press your Android home screen
2. Tap **Widgets**
3. Find **"Live Clock Widget"**
4. Drag it to your home screen

## Project Structure
```
├── src/
│   ├── widgets/
│   │   └── HelloWidget.tsx        # Widget UI component
│   └── widgetTaskHandler.tsx      # Handles widget lifecycle events
├── android/
│   └── app/src/main/
│       ├── java/com/widgetdemo/
│       │   └── HelloWidgetProvider.kt   # Native AlarmManager clock
│       ├── res/xml/
│       │   └── hello_widget_provider.xml
│       └── res/layout/
│           └── rn_widget_init_layout.xml
├── App.tsx                         # Main app screen
└── index.js                        # Entry point + widget registration
```

## How It Works

1. `HelloWidgetProvider.kt` starts an `AlarmManager` that fires every 60 seconds
2. Each alarm triggers `widgetTaskHandler.tsx` via the library's task system
3. The handler reads the current time and re-renders `HelloWidget.tsx`
4. The widget on the home screen updates automatically

## License

MIT
>>>>>>> 05e772e (feat: add react native android live clock widget)
