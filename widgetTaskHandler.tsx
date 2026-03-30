import React from 'react';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { NativeModules, Platform } from 'react-native';
import { LiveClockWidget } from './src/widgets/liveClockWidget';

function getCurrentTimeData() {
  const now = new Date();

  const hours = now.getHours();
  const minutes = now.getMinutes();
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
    period,
    day: days[now.getDay()],
    date: `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`,
  };
}

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const { time, period, date, day } = getCurrentTimeData();

  switch (props.widgetAction) {
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED':
      // 1. Render widget with current time
      await props.renderWidget(
        <LiveClockWidget
          time={time}
          period={period}
          date={date}
          day={day}
        />
      );
      // 2. Schedule next minute alarm (chain reaction)
      if (Platform.OS === 'android') {
        NativeModules.LiveClockModule?.scheduleNextAlarm?.();
      }
      break;

    case 'WIDGET_DELETED':
      break;

    default:
      break;
  }
}