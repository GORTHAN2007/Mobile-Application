import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { MainTabParamList } from '../../types/navigation';
import { colors, layout } from '../../theme';
import { HomeScreen } from '../../screens/tabs/HomeScreen';
import { DMsScreen } from '../../screens/tabs/DMsScreen';
import { SearchScreen } from '../../screens/tabs/SearchScreen';
import { YouScreen } from '../../screens/tabs/YouScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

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
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="DMs" component={DMsScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="You" component={YouScreen} />
    </Tab.Navigator>
  );
}
