import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';

interface liveClockWidgetProps {
  time: string;
  period: string;
  date: string;
  day: string;
}

const styles = {
  root: {
    height: 'match_parent' as const,
    width: 'match_parent' as const,
    flexDirection: 'column' as const,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    backgroundColor: '#0f0f2d' as const,
    borderRadius: 20,
  },
  accentTop: {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#4a00e0' as const,
    borderRadius: 20,
  },
  accentBottom: {
    position: 'absolute' as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: '#1a1a4e' as const,
    borderRadius: 20,
  },
  dayLabel: {
    fontSize: 11,
    color: '#c084fc' as const,
    fontWeight: 'bold' as const,
  },
  timeRow: {
    flexDirection: 'row' as const,
    alignItems: 'flex-end' as const,
    marginTop: 6,
  },
  timeMain: {
    fontSize: 52,
    color: '#ffffff' as const,
    fontWeight: 'bold' as const,
  },
  timePeriod: {
    fontSize: 18,
    color: '#c084fc' as const,
    fontWeight: '600' as const,
    marginBottom: 10,
  },
  dateLine: {
    fontSize: 12,
    color: '#94a3b8' as const,
    marginTop: 6,
  },
};

export function LiveClockWidget({ time, period, date, day }: liveClockWidgetProps) {
  return (
    <FlexWidget style={styles.root}>
      {/* Gradient accents */}
      <FlexWidget style={styles.accentTop} />
      <FlexWidget style={styles.accentBottom} />

      <TextWidget text={day.toUpperCase()} style={styles.dayLabel} />

      <FlexWidget style={styles.timeRow}>
        <TextWidget text={time} style={styles.timeMain} />
        <TextWidget text={` ${period}`} style={styles.timePeriod} />
      </FlexWidget>

      <TextWidget text={date} style={styles.dateLine} />
    </FlexWidget>
  );
}
