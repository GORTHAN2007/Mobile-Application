import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { MainTabParamList } from '../../types/navigation';
import { colors, layout } from '../../theme';
import { PlaceholderScreen } from '../../screens/PlaceholderScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

function HomePlaceholder() {
  return <PlaceholderScreen title="Home" subtitle="Channels list" />;
}
function DMsPlaceholder() {
  return <PlaceholderScreen title="Direct Messages" />;
}
function SearchPlaceholder() {
  return <PlaceholderScreen title="Search" />;
}
function YouPlaceholder() {
  return <PlaceholderScreen title="You" subtitle="Profile & Settings" />;
}

export function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: Platform.OS === 'ios' ? 'transparent' : colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: layout.borderWidth,
          position: Platform.OS === 'ios' ? 'absolute' : 'relative',
          elevation: 0,
        },
        tabBarBackground:
          Platform.OS === 'ios'
            ? () => <BlurView intensity={50} tint="dark" style={StyleSheet.absoluteFill} />
            : undefined,
        tabBarIcon: ({ color, size, focused }) => {
          const icons: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
            Home: focused ? 'home' : 'home-outline',
            DMs: focused ? 'chatbubbles' : 'chatbubbles-outline',
            Search: focused ? 'search' : 'search-outline',
            You: focused ? 'person' : 'person-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomePlaceholder} />
      <Tab.Screen name="DMs" component={DMsPlaceholder} />
      <Tab.Screen name="Search" component={SearchPlaceholder} />
      <Tab.Screen name="You" component={YouPlaceholder} />
    </Tab.Navigator>
  );
}
