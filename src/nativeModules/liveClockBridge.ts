import { NativeModules, Platform } from 'react-native';

const { LiveClockModule } = NativeModules;

export function reloadiOSWidget(): void {
  if (Platform.OS === 'ios' && LiveClockModule?.reloadWidget) {
    LiveClockModule.reloadWidget();
  }
}