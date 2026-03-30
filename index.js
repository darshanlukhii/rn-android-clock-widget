import { AppRegistry } from 'react-native';
import { registerWidgetTaskHandler } from 'react-native-android-widget';
import App from './App';
import { widgetTaskHandler } from './widgetTaskHandler';

AppRegistry.registerComponent('widgetDemo', () => App);
registerWidgetTaskHandler(widgetTaskHandler);
