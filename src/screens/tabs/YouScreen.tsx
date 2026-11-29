import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as LocalAuthentication from 'expo-local-authentication';
import { colors, radius, spacing, typography, useColors } from '../../theme';
import { Header } from '../../components/Header';
import { Avatar } from '../../components/Avatar';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { registerForPushNotificationsAsync } from '../../services/notifications';

export function YouScreen() {
  const { user, updateProfile, signOut } = useAuthStore();
  const { mode, toggleTheme } = useThemeStore();
  const themeColors = useColors();
  const [displayName, setDisplayName] = useState(user?.displayName ?? '');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricLock, setBiometricLock] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await updateProfile({ displayName: displayName.trim() || user?.displayName });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const handlePickAvatar = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission needed', 'Allow photo library access to update your avatar.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      await updateProfile({ avatarUrl: result.assets[0].uri });
    }
  };

  const handleToggleNotifications = async (val: boolean) => {
    if (val) {
      await registerForPushNotificationsAsync();
    }
    setNotificationsEnabled(val);
  };

  const handleToggleBiometric = async (val: boolean) => {
    if (val) {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        Alert.alert('Unavailable', 'Biometric authentication is not available on this device.');
        return;
      }
      const res = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Enable Biometric App Lock',
      });
      if (!res.success) return;
    }
    setBiometricLock(val);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['bottom']}>
      <Header title="You" />
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          style={[
            styles.profileCard,
            { backgroundColor: themeColors.surface, borderColor: themeColors.border },
          ]}
          onPress={() => void handlePickAvatar()}
        >
          <Avatar
            name={user?.displayName ?? 'User'}
            uri={user?.avatarUrl}
            size={64}
            isOnline
            showPresence
          />
          <View style={styles.profileInfo}>
            <Text style={[styles.name, { color: themeColors.textPrimary }]}>{user?.displayName}</Text>
            <Text style={[styles.email, { color: themeColors.textSecondary }]}>{user?.email}</Text>
            <Text style={[styles.email, { color: themeColors.textSecondary }]}>Tap to change avatar</Text>
          </View>
        </Pressable>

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
          <View
            style={[
              styles.toggleRow,
              { backgroundColor: themeColors.surface, borderColor: themeColors.border },
            ]}
          >
            <Text style={[styles.toggleLabel, { color: themeColors.textPrimary }]}>
              Push Notifications
            </Text>
            <Switch
              value={notificationsEnabled}
              onValueChange={(v) => void handleToggleNotifications(v)}
              trackColor={{ false: themeColors.elevated, true: themeColors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>
          <View
            style={[
              styles.toggleRow,
              { backgroundColor: themeColors.surface, borderColor: themeColors.border },
            ]}
          >
            <Text style={[styles.toggleLabel, { color: themeColors.textPrimary }]}>
              Biometric App Lock
            </Text>
            <Switch
              value={biometricLock}
              onValueChange={(v) => void handleToggleBiometric(v)}
              trackColor={{ false: themeColors.elevated, true: themeColors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>
          <View
            style={[
              styles.toggleRow,
              { backgroundColor: themeColors.surface, borderColor: themeColors.border },
            ]}
          >
            <Text style={[styles.toggleLabel, { color: themeColors.textPrimary }]}>
              Appearance ({mode === 'dark' ? 'Dark' : 'Light'} Mode)
            </Text>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleTheme}
              trackColor={{ false: themeColors.elevated, true: themeColors.accent }}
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
