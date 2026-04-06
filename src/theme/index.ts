import {
  StyleSheet,
  UnistylesRuntime,
  useUnistyles,
} from 'react-native-unistyles';
import { type ThemeMainType } from './type';

// if you defined themes
export type AppThemes = {
  defaultTheme: ThemeMainType;
  currentApiTheme: ThemeMainType;
};

// override library types
declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
}
const createMSBStyleSheet = StyleSheet.create;
export {
  createMSBStyleSheet,
  StyleSheet as MSBStyleSheet,
  UnistylesRuntime as MSBThemeRuntime,
  useUnistyles as useMSBStyles,
};
