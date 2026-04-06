import { StyleSheet } from 'react-native-unistyles';
import type { AppThemes } from 'shared-components';

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  themes: {
    defaultTheme: {
      colors: {
        primary: 'red',
      },
    },
    currentApiTheme: {
      colors: {
        primary: 'blue',
      },
    },
  },
  settings: {
    initialTheme: 'defaultTheme',
    adaptiveThemes: false,
  },
});
