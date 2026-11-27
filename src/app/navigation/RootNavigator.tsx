import React from 'react';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors } from '../../theme';
import { linking } from './linking';
import { AuthNavigator } from './AuthNavigator';
import { MainDrawerNavigator } from './MainDrawerNavigator';
import { PlaceholderScreen } from '../../screens/PlaceholderScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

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

function ChatPlaceholder() {
  return <PlaceholderScreen title="Chat" />;
}
function ThreadPlaceholder() {
  return <PlaceholderScreen title="Thread" />;
}
function ChannelDetailsPlaceholder() {
  return <PlaceholderScreen title="Channel Details" />;
}
function CreateChannelPlaceholder() {
  return <PlaceholderScreen title="Create Channel" />;
}
function ImageViewerPlaceholder() {
  return <PlaceholderScreen title="Image Viewer" />;
}

export function RootNavigator() {
  const isAuthenticated = false;

  return (
    <NavigationContainer theme={navTheme} linking={linking}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainDrawerNavigator} />
            <Stack.Screen name="Chat" component={ChatPlaceholder} />
            <Stack.Screen name="Thread" component={ThreadPlaceholder} />
            <Stack.Screen name="ChannelDetails" component={ChannelDetailsPlaceholder} />
            <Stack.Screen name="CreateChannel" component={CreateChannelPlaceholder} />
            <Stack.Screen
              name="ImageViewer"
              component={ImageViewerPlaceholder}
              options={{ presentation: 'modal' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
