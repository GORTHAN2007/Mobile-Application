import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, layout, spacing, typography, useColors } from '../theme';
import { useThemeStore } from '../store/themeStore';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onLeftPress?: () => void;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  leftAccessibilityLabel?: string;
  onRightPress?: () => void;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  rightAccessibilityLabel?: string;
}

export function Header({
  title,
  subtitle,
  onLeftPress,
  leftIcon = 'chevron-back',
  leftAccessibilityLabel = 'Go back',
  onRightPress,
  rightIcon,
  rightAccessibilityLabel = 'More options',
}: HeaderProps) {
  const insets = useSafeAreaInsets();
  const themeColors = useColors();
  const mode = useThemeStore((s) => s.mode);

  const content = (
    <View style={[styles.inner, { paddingTop: insets.top }]}>
      <View style={styles.row}>
        {onLeftPress ? (
          <Pressable
            onPress={onLeftPress}
            style={styles.iconBtn}
            accessibilityRole="button"
            accessibilityLabel={leftAccessibilityLabel}
            android_ripple={{ color: 'rgba(255,255,255,0.12)', borderless: true }}
          >
            <Ionicons name={leftIcon} size={22} color={themeColors.textPrimary} />
          </Pressable>
        ) : (
          <View style={styles.iconSpacer} />
        )}

        <View style={styles.titleWrap}>
          <Text style={[styles.title, { color: themeColors.textPrimary }]} numberOfLines={1}>
            {title}
          </Text>
          {subtitle ? (
            <Text style={[styles.subtitle, { color: themeColors.textSecondary }]} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>

        {onRightPress && rightIcon ? (
          <Pressable
            onPress={onRightPress}
            style={styles.iconBtn}
            accessibilityRole="button"
            accessibilityLabel={rightAccessibilityLabel}
            android_ripple={{ color: 'rgba(255,255,255,0.12)', borderless: true }}
          >
            <Ionicons name={rightIcon} size={22} color={themeColors.textPrimary} />
          </Pressable>
        ) : (
          <View style={styles.iconSpacer} />
        )}
      </View>
    </View>
  );

  if (Platform.OS === 'ios') {
    return (
      <BlurView
        intensity={40}
        tint={mode === 'dark' ? 'dark' : 'light'}
        style={[styles.container, { borderBottomColor: themeColors.border }]}
      >
        {content}
      </BlurView>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: themeColors.surface, borderBottomColor: themeColors.border },
      ]}
    >
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: layout.borderWidth,
    borderBottomColor: colors.border,
  },
  androidBg: {
    backgroundColor: colors.surface,
  },
  inner: {
    width: '100%',
  },
  row: {
    height: layout.headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    gap: spacing.xs,
  },
  iconBtn: {
    width: layout.minTouchTarget,
    height: layout.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSpacer: {
    width: layout.minTouchTarget,
  },
  titleWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  subtitle: {
    ...typography.small,
    color: colors.textSecondary,
  },
});
