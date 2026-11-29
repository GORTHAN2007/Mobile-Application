import React, { useEffect } from 'react';
import { ActivityIndicator, AppState, View } from 'react-native';
import {
  createNavigationContainerRef,
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors, useColors } from '../../theme';
import { useThemeStore } from '../../store/themeStore';
import { linking } from './linking';
import { AuthNavigator } from './AuthNavigator';
import { MainDrawerNavigator } from './MainDrawerNavigator';
import { ChatScreen } from '../../screens/chat/ChatScreen';
import { ThreadScreen } from '../../screens/chat/ThreadScreen';
import { ChannelDetailsScreen } from '../../screens/chat/ChannelDetailsScreen';
import { CreateChannelScreen } from '../../screens/chat/CreateChannelScreen';
import { ImageViewerScreen } from '../../screens/chat/ImageViewerScreen';
import { useAuthStore } from '../../store/authStore';
import { useChatStore } from '../../store/chatStore';
import { subscribeToNotificationTaps } from '../../services/notifications';

const Stack = createNativeStackNavigator<RootStackParamList>();
export const navigationRef = createNavigationContainerRef<RootStackParamList>();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
    primary: colors.accent,
  },
};

export function RootNavigator() {
  const { user, isHydrated, hydrate } = useAuthStore();
  const flushOfflineQueue = useChatStore((s) => s.flushOfflineQueue);
  const mode = useThemeStore((s) => s.mode);
  const themeColors = useColors();

  const activeNavTheme = {
    ...(mode === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(mode === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      background: themeColors.background,
      card: themeColors.surface,
      text: themeColors.textPrimary,
      border: themeColors.border,
      primary: themeColors.accent,
    },
  };

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  useEffect(() => {
    const unsubNotif = subscribeToNotificationTaps((data) => {
      if (navigationRef.isReady() && data.conversationId) {
        navigationRef.navigate('Chat', {
          conversationId: data.conversationId,
          conversationType: data.conversationType ?? 'channel',
          title: data.title ?? 'Chat',
        });
      }
    });

    const appStateSub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        void flushOfflineQueue();
      }
    });

    return () => {
      unsubNotif();
      appStateSub.remove();
    };
  }, [flushOfflineQueue]);

  if (!isHydrated) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  const isAuthenticated = Boolean(user);

  return (
    <NavigationContainer ref={navigationRef} theme={activeNavTheme} linking={linking}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: themeColors.background },
        }}
      >
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainDrawerNavigator} />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="Thread" component={ThreadScreen} />
            <Stack.Screen name="ChannelDetails" component={ChannelDetailsScreen} />
            <Stack.Screen name="CreateChannel" component={CreateChannelScreen} />
            <Stack.Screen
              name="ImageViewer"
              component={ImageViewerScreen}
              options={{ presentation: 'modal' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
