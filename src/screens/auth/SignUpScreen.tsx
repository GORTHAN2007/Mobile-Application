import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation';
import { colors, spacing, typography } from '../../theme';
import { Header } from '../../components/Header';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/authStore';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

export function SignUpScreen({ navigation }: Props) {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signUp, isLoading, error, clearError } = useAuthStore();

  const handleSubmit = () => {
    void signUp(displayName, email, password);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Header title="Create Account" onLeftPress={() => navigation.goBack()} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.body}
      >
        <View style={styles.form}>
          <Text style={styles.heading}>Join TeamChat</Text>
          <Text style={styles.subheading}>Set up your profile to get started</Text>

          <TextField
            label="Display Name"
            value={displayName}
            onChangeText={(t) => {
              clearError();
              setDisplayName(t);
            }}
            placeholder="Alex Rivera"
          />
          <TextField
            label="Email"
            value={email}
            onChangeText={(t) => {
              clearError();
              setEmail(t);
            }}
            placeholder="alex@acme.dev"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TextField
            label="Password"
            value={password}
            onChangeText={(t) => {
              clearError();
              setPassword(t);
            }}
            placeholder="At least 6 characters"
            secureTextEntry
          />

          {error ? <Text style={styles.error}>{error}</Text> : null}

          <Button
            title="Create Account"
            onPress={handleSubmit}
            loading={isLoading}
            style={styles.submit}
          />
          <Button
            title="Already have an account? Sign In"
            variant="ghost"
            onPress={() => navigation.replace('Login')}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: 'center',
  },
  form: {
    gap: spacing.md,
  },
  heading: {
    ...typography.h1,
    color: colors.textPrimary,
  },
  subheading: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
  },
  submit: {
    marginTop: spacing.sm,
  },
});
