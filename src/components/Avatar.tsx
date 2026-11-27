import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, radius, typography } from '../theme';

interface AvatarProps {
  name: string;
  uri?: string;
  size?: number;
  isOnline?: boolean;
  showPresence?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Avatar({
  name,
  uri,
  size = 36,
  isOnline = false,
  showPresence = false,
}: AvatarProps) {
  const dotSize = Math.max(8, Math.round(size * 0.28));

  return (
    <View
      style={[styles.wrapper, { width: size, height: size }]}
      accessibilityLabel={`${name} avatar${showPresence ? (isOnline ? ', online' : ', offline') : ''}`}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={[
            styles.image,
            { width: size, height: size, borderRadius: radius.md },
          ]}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            { width: size, height: size, borderRadius: radius.md },
          ]}
        >
          <Text
            style={[
              styles.initials,
              { fontSize: Math.max(11, Math.round(size * 0.38)) },
            ]}
          >
            {getInitials(name)}
          </Text>
        </View>
      )}
      {showPresence ? (
        <View
          style={[
            styles.presenceDot,
            {
              width: dotSize,
              height: dotSize,
              borderRadius: dotSize / 2,
              backgroundColor: isOnline ? colors.online : colors.offline,
            },
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  image: {
    backgroundColor: colors.elevated,
  },
  fallback: {
    backgroundColor: colors.accentMuted,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    ...typography.captionBold,
    color: colors.accent,
  },
  presenceDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    borderWidth: 2,
    borderColor: colors.background,
  },
});
