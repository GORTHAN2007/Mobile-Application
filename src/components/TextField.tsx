import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { colors, layout, radius, spacing, typography, useColors } from '../theme';

interface TextFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export function TextField({
  label,
  error,
  containerStyle,
  style,
  ...rest
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const themeColors = useColors();

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text style={[styles.label, { color: themeColors.textSecondary }]}>{label}</Text>
      ) : null}
      <TextInput
        placeholderTextColor={themeColors.textMuted}
        selectionColor={themeColors.accent}
        onFocus={(e) => {
          setFocused(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          rest.onBlur?.(e);
        }}
        style={[
          styles.input,
          {
            backgroundColor: themeColors.surface,
            borderColor: error
              ? themeColors.danger
              : focused
                ? themeColors.accent
                : themeColors.border,
            color: themeColors.textPrimary,
          },
          style,
        ]}
        {...rest}
      />
      {error ? <Text style={[styles.error, { color: themeColors.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  label: {
    ...typography.captionBold,
    color: colors.textSecondary,
  },
  input: {
    minHeight: layout.minTouchTarget,
    backgroundColor: colors.surface,
    borderWidth: layout.borderWidth,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
    ...typography.body,
  },
  inputFocused: {
    borderColor: colors.accent,
  },
  inputError: {
    borderColor: colors.danger,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
  },
});
