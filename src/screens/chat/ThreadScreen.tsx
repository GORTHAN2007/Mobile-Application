import React, { useEffect } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors, spacing } from '../../theme';
import { Header } from '../../components/Header';
import { MessageRow } from '../../components/MessageRow';
import { InputBar } from '../../components/InputBar';
import { EmptyState } from '../../components/EmptyState';
import { useChatStore } from '../../store/chatStore';
import { useAuthStore } from '../../store/authStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Thread'>;

export function ThreadScreen({ route, navigation }: Props) {
  const { parentMessageId, conversationId, conversationType, title } = route.params;
  const user = useAuthStore((s) => s.user);
  const { threadsByParent, fetchThread, sendMessage } = useChatStore();
  const replies = threadsByParent[parentMessageId] ?? [];

  useEffect(() => {
    void fetchThread(parentMessageId);
  }, [fetchThread, parentMessageId]);

  const handleSend = (text: string) => {
    if (!user) return;
    void sendMessage(
      {
        conversationId,
        conversationType,
        parentId: parentMessageId,
        senderId: user.id,
        senderName: user.displayName,
        senderAvatar: user.avatarUrl,
        text,
      },
      true,
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <Header title="Thread" subtitle={title} onLeftPress={() => navigation.goBack()} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <FlatList
          data={replies}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MessageRow
              message={item}
              isGrouped={false}
              currentUserId={user?.id ?? ''}
              onLongPress={() => {}}
              onReactionPress={() => {}}
              onThreadPress={() => {}}
              onImagePress={(imageUrl, senderName) =>
                navigation.navigate('ImageViewer', { imageUrl, senderName })
              }
            />
          )}
          ListEmptyComponent={
            <EmptyState
              icon="chatbubbles-outline"
              title="No replies yet"
              subtitle="Reply to start a thread."
            />
          }
          contentContainerStyle={replies.length === 0 ? styles.empty : styles.list}
        />
        <InputBar placeholder="Reply in thread..." onSend={handleSend} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  list: {
    paddingVertical: spacing.md,
  },
  empty: {
    flex: 1,
  },
});
