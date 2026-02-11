import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { initializeDatabase } from './src/database/db';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { useTranslation } from './src/hooks/useTranslation';
import DashboardScreen from './src/screens/DashboardScreen';
import DocumentsScreen from './src/screens/DocumentsScreen';
import SpreadsheetsScreen from './src/screens/SpreadsheetsScreen';
import FilesScreen from './src/screens/FilesScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import DocumentEditorScreen from './src/screens/DocumentEditorScreen';
import SpreadsheetEditorScreen from './src/screens/SpreadsheetEditorScreen';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function DocumentsStack() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: '600',
          color: colors.text,
        },
      }}
    >
      <Stack.Screen
        name="DocumentsList"
        component={DocumentsScreen}
        options={{ title: t('documents') }}
      />
      <Stack.Screen
        name="DocumentEditor"
        component={DocumentEditorScreen}
        options={{ title: t('editDocument') }}
      />
    </Stack.Navigator>
  );
}

function SpreadsheetsStack() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.primary,
        headerTitleStyle: {
          fontWeight: '600',
          color: colors.text,
        },
      }}
    >
      <Stack.Screen
        name="SpreadsheetsList"
        component={SpreadsheetsScreen}
        options={{ title: t('spreadsheets') }}
      />
      <Stack.Screen
        name="SpreadsheetEditor"
        component={SpreadsheetEditorScreen}
        options={{ title: t('editSpreadsheet') }}
      />
    </Stack.Navigator>
  );
}

function AppNavigator() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = 'home';

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'DocumentsStack') {
            iconName = focused ? 'file-document' : 'file-document-outline';
          } else if (route.name === 'SpreadsheetsStack') {
            iconName = focused ? 'table' : 'table-outline';
          } else if (route.name === 'Files') {
            iconName = focused ? 'folder' : 'folder-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'cog' : 'cog-outline';
          }

          return (
            <MaterialCommunityIcons name={iconName} size={size} color={color} />
          );
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: t('dashboard'),
        }}
      />
      <Tab.Screen
        name="DocumentsStack"
        component={DocumentsStack}
        options={{
          title: t('documents'),
        }}
      />
      <Tab.Screen
        name="SpreadsheetsStack"
        component={SpreadsheetsStack}
        options={{
          title: t('spreadsheets'),
        }}
      />
      <Tab.Screen
        name="Files"
        component={FilesScreen}
        options={{
          title: t('files'),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          title: t('settings'),
        }}
      />
    </Tab.Navigator>
  );
}

function AppContent() {
  const { colors } = useTheme();

  useEffect(() => {
    initializeDatabase();
  }, []);

  return (
    <NavigationContainer>
      <AppNavigator />
      <StatusBar barStyle={colors.background === '#ffffff' ? 'dark' : 'light'} />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
