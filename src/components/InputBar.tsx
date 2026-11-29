import React, { useEffect, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, layout, radius, spacing, typography, useColors } from '../theme';

interface InputBarProps {
  placeholder?: string;
  onSend: (text: string) => void;
  onAttachPress?: () => void;
  pendingImageUri?: string | null;
  onClearImage?: () => void;
  initialDraft?: string;
  onDraftChange?: (text: string) => void;
}

export function InputBar({
  placeholder = 'Message...',
  onSend,
  onAttachPress,
  pendingImageUri,
  onClearImage,
  initialDraft = '',
  onDraftChange,
}: InputBarProps) {
  const [text, setText] = useState(initialDraft);
  const themeColors = useColors();

  useEffect(() => {
    setText(initialDraft);
  }, [initialDraft]);

  const canSend = text.trim().length > 0 || Boolean(pendingImageUri);

  const handleChange = (val: string) => {
    setText(val);
    onDraftChange?.(val);
  };

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed && !pendingImageUri) return;
    onSend(trimmed);
    setText('');
    onDraftChange?.('');
  };

  return (
    <View
      style={[
        styles.wrapper,
        { backgroundColor: themeColors.surface, borderTopColor: themeColors.border },
      ]}
    >
      {pendingImageUri ? (
        <View style={styles.previewBar}>
          <Image source={{ uri: pendingImageUri }} style={styles.previewThumb} />
          <Text style={styles.previewLabel} numberOfLines={1}>
            Ready to send (local preview)
          </Text>
          <Pressable
            onPress={onClearImage}
            style={styles.previewClose}
            accessibilityRole="button"
            accessibilityLabel="Remove attached image"
          >
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </Pressable>
        </View>
      ) : null}

      <View style={styles.container}>
        {onAttachPress ? (
          <Pressable
            onPress={onAttachPress}
            style={styles.iconBtn}
            accessibilityRole="button"
            accessibilityLabel="Attach image"
            android_ripple={{ color: 'rgba(255,255,255,0.12)', borderless: true }}
          >
            <Ionicons name="add-circle-outline" size={24} color={colors.textSecondary} />
          </Pressable>
        ) : null}

        <TextInput
          value={text}
          onChangeText={handleChange}
          placeholder={placeholder}
          placeholderTextColor={themeColors.textMuted}
          multiline
          maxLength={2000}
          style={[
            styles.input,
            {
              backgroundColor: themeColors.elevated,
              borderColor: themeColors.border,
              color: themeColors.textPrimary,
            },
          ]}
          accessibilityLabel="Message input"
        />

        <Pressable
          onPress={handleSend}
          disabled={!canSend}
          style={[
            styles.sendBtn,
            { backgroundColor: canSend ? themeColors.accent : themeColors.elevated },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Send message"
          accessibilityState={{ disabled: !canSend }}
        >
          <Ionicons
            name="arrow-up"
            size={18}
            color={canSend ? '#FFFFFF' : colors.textMuted}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.surface,
    borderTopWidth: layout.borderWidth,
    borderTopColor: colors.border,
  },
  previewBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    gap: spacing.sm,
  },
  previewThumb: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  previewLabel: {
    flex: 1,
    ...typography.caption,
    color: colors.textSecondary,
  },
  previewClose: {
    padding: spacing.xs,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === 'ios' ? spacing.sm : spacing.md,
    gap: spacing.sm,
  },
  iconBtn: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    minHeight: layout.minTouchTarget,
    maxHeight: 120,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingTop: Platform.OS === 'ios' ? 11 : 8,
    paddingBottom: Platform.OS === 'ios' ? 11 : 8,
    color: colors.textPrimary,
    ...typography.body,
  },
  sendBtn: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    borderRadius: radius.lg,
    backgroundColor: colors.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnActive: {
    backgroundColor: colors.accent,
  },
});
