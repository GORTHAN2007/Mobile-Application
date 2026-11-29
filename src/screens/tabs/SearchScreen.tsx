import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors, spacing, typography, useColors } from '../../theme';
import { Header } from '../../components/Header';
import { TextField } from '../../components/TextField';
import { EmptyState } from '../../components/EmptyState';
import { chatService } from '../../services/chatService';
import { Channel, Message } from '../../types/models';
import { formatTime } from '../../utils/date';

type SearchResult =
  | { type: 'channel'; item: Channel }
  | { type: 'message'; item: Message };

export function SearchScreen() {
  const rootNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const themeColors = useColors();

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (!text.trim()) {
      setResults([]);
      return;
    }
    const { channels, messages } = await chatService.search(text);
    setResults([
      ...channels.map((item) => ({ type: 'channel' as const, item })),
      ...messages.map((item) => ({ type: 'message' as const, item })),
    ]);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['bottom']}>
      <Header title="Search" />
      <View style={[styles.searchBox, { borderBottomColor: themeColors.border }]}>
        <TextField
          value={query}
          onChangeText={(t) => void handleSearch(t)}
          placeholder="Search channels and messages..."
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <FlatList
        data={results}
        keyExtractor={(r) => `${r.type}-${r.item.id}`}
        renderItem={({ item: entry }) => {
          if (entry.type === 'channel') {
            return (
              <Pressable
                style={[styles.row, { borderBottomColor: themeColors.border }]}
                onPress={() =>
                  rootNav.navigate('Chat', {
                    conversationId: entry.item.id,
                    conversationType: 'channel',
                    title: `#${entry.item.name}`,
                  })
                }
              >
                <Text style={[styles.title, { color: themeColors.textPrimary }]}>
                  #{entry.item.name}
                </Text>
                <Text style={[styles.sub, { color: themeColors.textSecondary }]}>
                  {entry.item.description}
                </Text>
              </Pressable>
            );
          }
          return (
            <Pressable
              style={[styles.row, { borderBottomColor: themeColors.border }]}
              onPress={() =>
                rootNav.navigate('Chat', {
                  conversationId: entry.item.conversationId,
                  conversationType: entry.item.conversationType,
                  title: entry.item.senderName,
                })
              }
            >
              <View style={styles.msgHeader}>
                <Text style={[styles.title, { color: themeColors.textPrimary }]}>
                  {entry.item.senderName}
                </Text>
                <Text style={[styles.time, { color: themeColors.textMuted }]}>
                  {formatTime(entry.item.createdAt)}
                </Text>
              </View>
              <Text style={[styles.sub, { color: themeColors.textSecondary }]} numberOfLines={2}>
                {entry.item.text}
              </Text>
            </Pressable>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title={query ? 'No matches found' : 'Search workspace'}
            subtitle={
              query
                ? 'Try a different keyword.'
                : 'Find channels, teammates, and past messages.'
            }
          />
        }
        contentContainerStyle={results.length === 0 ? styles.empty : undefined}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchBox: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  row: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 4,
  },
  msgHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    ...typography.bodyBold,
    color: colors.textPrimary,
  },
  time: {
    ...typography.small,
    color: colors.textMuted,
  },
  sub: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  empty: {
    flex: 1,
  },
});
