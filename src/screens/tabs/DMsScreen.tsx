import React, { useEffect } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors, layout, radius, spacing, typography, useColors } from '../../theme';
import { Header } from '../../components/Header';
import { Avatar } from '../../components/Avatar';
import { EmptyState } from '../../components/EmptyState';
import { useChatStore } from '../../store/chatStore';
import { DirectMessage } from '../../types/models';

export function DMsScreen() {
  const rootNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { dms, fetchDMs } = useChatStore();
  const themeColors = useColors();

  useEffect(() => {
    void fetchDMs();
  }, [fetchDMs]);

  const openDM = (dm: DirectMessage) => {
    rootNav.navigate('Chat', {
      conversationId: dm.id,
      conversationType: 'dm',
      title: dm.otherUser.displayName,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['bottom']}>
      <Header title="Direct Messages" />
      <FlatList
        data={dms}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => openDM(item)}
            android_ripple={{ color: 'rgba(124,58,237,0.08)' }}
            style={({ pressed }) => [
              styles.row,
              pressed && { backgroundColor: themeColors.elevated },
            ]}
          >
            <Avatar
              name={item.otherUser.displayName}
              uri={item.otherUser.avatarUrl}
              size={42}
              isOnline={item.otherUser.isOnline}
              showPresence
            />
            <View style={styles.content}>
              <Text style={[styles.name, { color: themeColors.textPrimary }]}>
                {item.otherUser.displayName}
              </Text>
              {item.lastMessage ? (
                <Text style={[styles.preview, { color: themeColors.textSecondary }]} numberOfLines={1}>
                  {item.lastMessage}
                </Text>
              ) : null}
            </View>
            {item.unreadCount > 0 ? (
              <View style={[styles.badge, { backgroundColor: themeColors.accent }]}>
                <Text style={styles.badgeText}>{item.unreadCount}</Text>
              </View>
            ) : null}
          </Pressable>
        )}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: themeColors.border }]} />
        )}
        ListEmptyComponent={
          <EmptyState
            icon="chatbubbles-outline"
            title="No direct messages"
            subtitle="Start a 1:1 conversation with a teammate."
          />
        }
        contentContainerStyle={dms.length === 0 ? styles.emptyList : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  row: {
    minHeight: layout.minTouchTarget + 16,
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
    ...typography.bodyBold,
    color: colors.textPrimary,
  },
  preview: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  separator: {
    height: layout.borderWidth,
    backgroundColor: colors.border,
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
  emptyList: {
    flex: 1,
  },
});
