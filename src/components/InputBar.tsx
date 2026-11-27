import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, layout, radius, spacing, typography } from '../theme';

interface InputBarProps {
  placeholder?: string;
  onSend: (text: string) => void;
  onAttachPress?: () => void;
}

export function InputBar({
  placeholder = 'Message...',
  onSend,
  onAttachPress,
}: InputBarProps) {
  const [text, setText] = useState('');

  const canSend = text.trim().length > 0;

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText('');
  };

  return (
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
        onChangeText={setText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        multiline
        maxLength={2000}
        style={styles.input}
        accessibilityLabel="Message input"
      />

      <Pressable
        onPress={handleSend}
        disabled={!canSend}
        style={[styles.sendBtn, canSend && styles.sendBtnActive]}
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
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === 'ios' ? spacing.sm : spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: layout.borderWidth,
    borderTopColor: colors.border,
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
