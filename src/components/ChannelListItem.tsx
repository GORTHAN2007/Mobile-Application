import React, { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Channel } from '../types/models';
import { colors, layout, radius, spacing, typography, useColors } from '../theme';

interface ChannelListItemProps {
  channel: Channel;
  onPress: (channel: Channel) => void;
}

export const ChannelListItem = memo(function ChannelListItem({
  channel,
  onPress,
}: ChannelListItemProps) {
  const hasUnread = channel.unreadCount > 0;
  const themeColors = useColors();

  return (
    <Pressable
      onPress={() => onPress(channel)}
      android_ripple={{ color: 'rgba(124,58,237,0.08)' }}
      accessibilityRole="button"
      accessibilityLabel={`${channel.isPrivate ? 'Private' : 'Public'} channel ${channel.name}${
        hasUnread ? `, ${channel.unreadCount} unread` : ''
      }`}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: themeColors.elevated }]}
    >
      <Ionicons
        name={channel.isPrivate ? 'lock-closed-outline' : 'pricetag-outline'}
        size={18}
        color={hasUnread ? themeColors.textPrimary : themeColors.textSecondary}
      />
      <View style={styles.content}>
        <Text
          style={[
            styles.name,
            { color: hasUnread ? themeColors.textPrimary : themeColors.textSecondary },
            hasUnread && styles.nameUnread,
          ]}
          numberOfLines={1}
        >
          {channel.name}
        </Text>
        {channel.description ? (
          <Text style={[styles.desc, { color: themeColors.textMuted }]} numberOfLines={1}>
            {channel.description}
          </Text>
        ) : null}
      </View>
      {hasUnread ? (
        <View style={[styles.badge, { backgroundColor: themeColors.accent }]}>
          <Text style={styles.badgeText}>{channel.unreadCount}</Text>
        </View>
      ) : null}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    minHeight: layout.minTouchTarget + 8,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  pressed: {
    backgroundColor: colors.elevated,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...typography.body,
    color: colors.textSecondary,
  },
  nameUnread: {
    ...typography.bodyBold,
    color: colors.textPrimary,
  },
  desc: {
    ...typography.caption,
    color: colors.textMuted,
  },
  badge: {
    minWidth: 22,
    height: 22,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    ...typography.small,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
