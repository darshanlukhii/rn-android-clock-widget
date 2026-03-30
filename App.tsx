import React, { useState, useEffect, useMemo } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { requestWidgetUpdate } from 'react-native-android-widget';
import { LiveClockWidget } from './src/widgets/liveClockWidget';

// ─── Helper ───────────────────────────────────────────────────────────────────

function getTimeData() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;

  const days = [
    'Sunday', 'Monday', 'Tuesday',
    'Wednesday', 'Thursday', 'Friday', 'Saturday',
  ];
  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December',
  ];

  return {
    time: `${hours12}:${minutes.toString().padStart(2, '0')}`,
    seconds: seconds.toString().padStart(2, '0'),
    period,
    day: days[now.getDay()],
    date: `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`,
  };
}

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0f0f2d" />
      <AppContent />
    </SafeAreaProvider>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────

function AppContent() {
  const insets = useSafeAreaInsets();
  const [clockData, setClockData] = useState(getTimeData());
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setClockData(getTimeData()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSyncWidget = async () => {
    if (Platform.OS !== 'android') {
      Alert.alert('Android Only', 'Home screen widgets are only supported on Android.');
      return;
    }

    setSyncing(true);
    try {
      await requestWidgetUpdate({
        widgetName: 'LiveClock',
        renderWidget: () => (
          <LiveClockWidget
            time={clockData.time}
            period={clockData.period}
            date={clockData.date}
            day={clockData.day}
          />
        ),
        widgetNotFound: () => {
          Alert.alert(
            'Widget Not Added',
            'Long-press your home screen → Widgets → find "LiveClock Widget" and add it.',
          );
        },
      });
    } catch (error) {
      console.error('Widget sync failed:', error);
      Alert.alert('Sync Failed', 'Could not update the widget. Please try again.');
    } finally {
      setSyncing(false);
    }
  };

  const containerStyle = useMemo(
    () => [styles.container, getSafeAreaPaddingTop(insets.top)],
    [insets.top],
  );

  return (
    <View style={containerStyle}>

      <Text style={styles.headerTitle}>rn-android-clock-widget</Text>
      <Text style={styles.headerSub}>Live Clock Home Screen Widget</Text>

      {/* Clock Card */}
      <View style={styles.clockCard}>
        <Text style={styles.dayText}>{clockData.day.toUpperCase()}</Text>

        <View style={styles.timeRow}>
          <Text style={styles.timeText}>{clockData.time}</Text>
          <Text style={styles.periodText}> {clockData.period}</Text>
        </View>

        <Text style={styles.secondsText}>:{clockData.seconds}</Text>
        <Text style={styles.dateText}>{clockData.date}</Text>
      </View>

      {/* Sync Button */}
      <TouchableOpacity
        style={[styles.button, syncing && styles.buttonDisabled]}
        onPress={handleSyncWidget}
        activeOpacity={0.8}
        disabled={syncing}
      >
        <Text style={styles.buttonText}>
          {syncing ? 'Syncing...' : '⟳  Sync to Home Screen Widget'}
        </Text>
      </TouchableOpacity>

      <Text style={styles.note}>
        Widget auto-updates every minute via AlarmManager.{'\n'}
        Tap above to force an instant sync.
      </Text>

    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const SAFE_AREA_TOP_EXTRA = 16;

function getSafeAreaPaddingTop(topInset: number) {
  return { paddingTop: topInset + SAFE_AREA_TOP_EXTRA };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f2d',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 16,
  },
  headerSub: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 4,
    marginBottom: 40,
  },
  clockCard: {
    width: '100%',
    backgroundColor: '#1a1a4e',
    borderRadius: 24,
    paddingVertical: 36,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4a00e0',
    elevation: 12,
    shadowColor: '#4a00e0',
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  dayText: {
    fontSize: 13,
    color: '#c084fc',
    fontWeight: '700',
    letterSpacing: 4,
    marginBottom: 8,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  timeText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#ffffff',
    lineHeight: 80,
  },
  periodText: {
    fontSize: 24,
    color: '#c084fc',
    fontWeight: '600',
    marginBottom: 12,
  },
  secondsText: {
    fontSize: 32,
    color: '#4a00e0',
    fontWeight: 'bold',
    marginTop: -4,
  },
  dateText: {
    fontSize: 15,
    color: '#94a3b8',
    marginTop: 16,
  },
  button: {
    marginTop: 36,
    backgroundColor: '#4a00e0',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#2d2d6e',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  note: {
    marginTop: 20,
    color: '#475569',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 22,
  },
});