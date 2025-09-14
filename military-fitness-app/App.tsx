import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { ThemeProvider, useTheme } from './core/theme';
import { HomeScreen } from './app/screens';

// Demo component to showcase all screens
const DemoApp: React.FC = () => {
  const { theme, colorScheme, toggleTheme } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />

      {/* Theme toggle for testing */}
      <View style={[styles.header, { backgroundColor: theme.colors.surface }]}>
        <Text style={[styles.appTitle, { color: theme.colors.text }]}>
          🎖️ Military Fitness Bootcamp
        </Text>
        <Text
          style={[styles.themeToggle, { color: theme.colors.accent }]}
          onPress={toggleTheme}
        >
          {colorScheme === 'light' ? '🌙' : '☀️'} Toggle Theme
        </Text>
      </View>

      <HomeScreen />
    </SafeAreaView>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <DemoApp />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  appTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  themeToggle: {
    fontSize: 16,
    fontWeight: '600',
  },
});
