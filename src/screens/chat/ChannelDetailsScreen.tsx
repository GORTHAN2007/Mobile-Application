import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors, radius, spacing, typography, useColors } from '../../theme';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useChatStore } from '../../store/chatStore';
import { useAuthStore } from '../../store/authStore';

type Props = NativeStackScreenProps<RootStackParamList, 'ChannelDetails'>;

export function ChannelDetailsScreen({ route, navigation }: Props) {
  const { channelId } = route.params;
  const user = useAuthStore((s) => s.user);
  const { channels, joinChannel, leaveChannel } = useChatStore();
  const channel = channels.find((c) => c.id === channelId);
  const themeColors = useColors();

  if (!channel) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
        <Header title="Channel Details" onLeftPress={() => navigation.goBack()} />
      </SafeAreaView>
    );
  }

  const isMember = user ? channel.memberIds.includes(user.id) : false;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['bottom']}>
      <Header title={`#${channel.name}`} onLeftPress={() => navigation.goBack()} />
      <View style={styles.body}>
        <View
          style={[
            styles.card,
            { backgroundColor: themeColors.surface, borderColor: themeColors.border },
          ]}
        >
          <Text style={[styles.label, { color: themeColors.textSecondary }]}>Description</Text>
          <Text style={[styles.value, { color: themeColors.textPrimary }]}>
            {channel.description || 'No description provided.'}
          </Text>
        </View>
        <View
          style={[
            styles.card,
            { backgroundColor: themeColors.surface, borderColor: themeColors.border },
          ]}
        >
          <Text style={[styles.label, { color: themeColors.textSecondary }]}>Members</Text>
          <Text style={[styles.value, { color: themeColors.textPrimary }]}>
            {channel.memberIds.length} members
          </Text>
        </View>

        {user ? (
          isMember ? (
            <Button
              title="Leave Channel"
              variant="danger"
              onPress={() => void leaveChannel(channel.id, user.id)}
            />
          ) : (
            <Button
              title="Join Channel"
              onPress={() => void joinChannel(channel.id, user.id)}
            />
          )
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  card: {
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  label: {
    ...typography.captionBold,
    color: colors.textSecondary,
  },
  value: {
    ...typography.body,
    color: colors.textPrimary,
  },
});
