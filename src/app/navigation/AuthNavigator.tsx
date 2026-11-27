import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation';
import { colors } from '../../theme';
import { PlaceholderScreen } from '../../screens/PlaceholderScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

function WelcomePlaceholder() {
  return <PlaceholderScreen title="Welcome" subtitle="Auth flow coming in Phase 2" />;
}
function LoginPlaceholder() {
  return <PlaceholderScreen title="Login" />;
}
function SignUpPlaceholder() {
  return <PlaceholderScreen title="Sign Up" />;
}

export function AuthNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomePlaceholder} />
      <Stack.Screen name="Login" component={LoginPlaceholder} />
      <Stack.Screen name="SignUp" component={SignUpPlaceholder} />
    </Stack.Navigator>
  );
}
