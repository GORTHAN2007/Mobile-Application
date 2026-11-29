import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Message } from '../types/models';
import { colors, radius, spacing, typography, useColors } from '../theme';
import { Avatar } from './Avatar';
import { formatTime } from '../utils/date';

interface MessageRowProps {
  message: Message;
  isGrouped: boolean;
  currentUserId: string;
  onLongPress: (message: Message) => void;
  onReactionPress: (messageId: string, emoji: string) => void;
  onThreadPress: (message: Message) => void;
  onImagePress: (imageUrl: string, senderName: string) => void;
  onRetryPress?: (messageId: string) => void;
}

export const MessageRow = memo(function MessageRow({
  message,
  isGrouped,
  currentUserId,
  onLongPress,
  onReactionPress,
  onThreadPress,
  onImagePress,
  onRetryPress,
}: MessageRowProps) {
  const themeColors = useColors();

  return (
    <Pressable
      onLongPress={() => onLongPress(message)}
      android_ripple={{ color: 'rgba(124,58,237,0.06)' }}
      accessibilityLabel={`Message from ${message.senderName}: ${message.text}`}
      style={({ pressed }) => [
        styles.container,
        isGrouped ? styles.groupedContainer : styles.fullContainer,
        pressed && { backgroundColor: themeColors.surface },
      ]}
    >
      {isGrouped ? (
        <View style={styles.groupedGutter} />
      ) : (
        <Avatar name={message.senderName} uri={message.senderAvatar} size={36} />
      )}

      <View style={styles.body}>
        {!isGrouped ? (
          <View style={styles.headerRow}>
            <Text style={[styles.senderName, { color: themeColors.textPrimary }]}>
              {message.senderName}
            </Text>
            <Text style={[styles.timestamp, { color: themeColors.textMuted }]}>
              {formatTime(message.createdAt)}
            </Text>
            {message.status === 'sending' ? (
              <Text style={[styles.statusSending, { color: themeColors.textMuted }]}>
                Sending...
              </Text>
            ) : null}
            {message.status === 'failed' ? (
              <Pressable onPress={() => onRetryPress?.(message.id)} accessibilityRole="button">
                <Text style={[styles.statusFailed, { color: themeColors.danger }]}>
                  Failed · Tap to retry
                </Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}

        {message.text ? (
          <Text style={[styles.text, { color: themeColors.textPrimary }]}>{message.text}</Text>
        ) : null}

        {message.imageUrl ? (
          <Pressable
            onPress={() => onImagePress(message.imageUrl!, message.senderName)}
            accessibilityRole="imagebutton"
            accessibilityLabel="View attached image"
          >
            <Image source={{ uri: message.imageUrl }} style={styles.attachment} />
          </Pressable>
        ) : null}

        {message.reactions.length > 0 ? (
          <View style={styles.reactionsRow}>
            {message.reactions.map((r) => {
              const active = r.userIds.includes(currentUserId);
              return (
                <Pressable
                  key={r.emoji}
                  onPress={() => onReactionPress(message.id, r.emoji)}
                  style={[
                    styles.reactionPill,
                    { backgroundColor: themeColors.surface, borderColor: themeColors.border },
                    active && { backgroundColor: themeColors.accentMuted, borderColor: themeColors.accent },
                  ]}
                >
                  <Text style={[styles.reactionText, { color: themeColors.textPrimary }]}>
                    {r.emoji} {r.userIds.length}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {message.threadCount > 0 ? (
          <Pressable
            onPress={() => onThreadPress(message)}
            style={styles.threadLink}
            accessibilityRole="button"
            accessibilityLabel={`View ${message.threadCount} replies`}
          >
            <Ionicons name="chatbubble-outline" size={13} color={themeColors.accent} />
            <Text style={[styles.threadText, { color: themeColors.accent }]}>
              {message.threadCount} {message.threadCount === 1 ? 'reply' : 'replies'}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  fullContainer: {
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
  },
  groupedContainer: {
    paddingTop: 2,
    paddingBottom: 2,
  },
  pressed: {
    backgroundColor: colors.surface,
  },
  groupedGutter: {
    width: 36,
  },
  body: {
    flex: 1,
    gap: 4,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  senderName: {
    ...typography.bodyBold,
    color: colors.textPrimary,
  },
  timestamp: {
    ...typography.small,
    color: colors.textMuted,
  },
  statusSending: {
    ...typography.small,
    color: colors.textMuted,
    fontStyle: 'italic',
  },
  statusFailed: {
    ...typography.small,
    color: colors.danger,
  },
  text: {
    ...typography.body,
    color: colors.textPrimary,
  },
  attachment: {
    width: 220,
    height: 150,
    borderRadius: radius.lg,
    marginTop: spacing.xs,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reactionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  reactionPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reactionPillActive: {
    backgroundColor: colors.accentMuted,
    borderColor: colors.accent,
  },
  reactionText: {
    ...typography.small,
    color: colors.textPrimary,
  },
  threadLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  threadText: {
    ...typography.captionBold,
    color: colors.accent,
  },
});
