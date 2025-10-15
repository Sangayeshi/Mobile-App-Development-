import React from 'react';
import { StatusBar, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { Provider as PaperProvider } from 'react-native-paper';
import { COLORS } from './src/theme/theme';

export default function App() {
  return (
    <PaperProvider>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.blue}/>
      <View style={{ flex: 1, backgroundColor: COLORS.beige }}>
        <AppNavigator />
      </View>
    </PaperProvider>
  );
}
