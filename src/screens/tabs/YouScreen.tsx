import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography } from '../../theme';
import { Header } from '../../components/Header';
import { Avatar } from '../../components/Avatar';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/authStore';

export function YouScreen() {
  const { user, updateProfile, signOut } = useAuthStore();
  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricLock, setBiometricLock] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await updateProfile({ displayName: displayName.trim() || user?.displayName });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Header title="You" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <Avatar
            name={user?.displayName ?? 'User'}
            uri={user?.avatarUrl}
            size={64}
            isOnline
            showPresence
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user?.displayName}</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <TextField
            label="Display Name"
            value={displayName}
            onChangeText={setDisplayName}
            placeholder="Your name"
          />
          <Button
            title={saved ? 'Saved!' : 'Save Profile'}
            onPress={() => void handleSave()}
            variant="secondary"
          />
        </View>

        <View style={styles.section}>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Push Notifications</Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: colors.elevated, true: colors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>Biometric App Lock</Text>
            <Switch
              value={biometricLock}
              onValueChange={setBiometricLock}
              trackColor={{ false: colors.elevated, true: colors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <Button
          title="Sign Out"
          variant="danger"
          onPress={() => void signOut()}
          style={styles.logout}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.xl,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  profileInfo: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  email: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  section: {
    gap: spacing.md,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleLabel: {
    ...typography.body,
    color: colors.textPrimary,
  },
  logout: {
    marginTop: spacing.sm,
  },
});
