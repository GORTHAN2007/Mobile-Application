import React, { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors, radius } from '../theme';

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = radius.sm,
  style,
}: SkeletonProps) {
  const opacity = useSharedValue(0.45);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(0.9, { duration: 850 }), -1, true);
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.box,
        { width, height, borderRadius },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function MessageSkeletonList() {
  return (
    <View style={styles.list}>
      {[0, 1, 2, 3, 4].map((item) => (
        <View key={item} style={styles.row}>
          <Skeleton width={36} height={36} borderRadius={radius.md} />
          <View style={styles.lines}>
            <Skeleton width="40%" height={14} />
            <Skeleton width="85%" height={14} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.elevated,
  },
  list: {
    padding: 16,
    gap: 18,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  lines: {
    flex: 1,
    gap: 8,
  },
});
