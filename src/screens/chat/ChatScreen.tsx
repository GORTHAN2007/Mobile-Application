import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import * as Clipboard from 'expo-clipboard';
import * as ImagePicker from 'expo-image-picker';
import { RootStackParamList } from '../../types/navigation';
import { colors, spacing, typography, useColors } from '../../theme';import { Header } from '../../components/Header';
import { MessageRow } from '../../components/MessageRow';
import { InputBar } from '../../components/InputBar';
import { EmptyState } from '../../components/EmptyState';
import { MessageSkeletonList } from '../../components/Skeleton';
import { OfflineBanner } from '../../components/OfflineBanner';
import { useChatStore } from '../../store/chatStore';
import { useAuthStore } from '../../store/authStore';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';
import { chatService } from '../../services/chatService';
import { getCachedJson, setCachedJson } from '../../services/storage';
import { formatDateSeparator, isSameDay } from '../../utils/date';
import { Message } from '../../types/models';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

export function ChatScreen({ route, navigation }: Props) {
  const { conversationId, conversationType, title } = route.params;
  const user = useAuthStore((s) => s.user);
  const {
    messagesByConversation,
    typingByConversation,
    isLoadingMessages,
    fetchMessages,
    loadMoreMessages,
    sendMessage,
    deleteMessage,
    toggleReaction,
    setTyping,
    setActiveConversationId,
    markConversationRead,
    retryMessage,
  } = useChatStore();
  const [hasMore, setHasMore] = useState(true);
  const [pendingImageUri, setPendingImageUri] = useState<string | null>(null);
  const [draft, setDraft] = useState('');
  const isOnline = useNetworkStatus();
  const themeColors = useColors();

  const messages = messagesByConversation[conversationId] ?? [];
  const typingUser = typingByConversation[conversationId];

  useEffect(() => {
    setActiveConversationId(conversationId);
    markConversationRead(conversationId);
    void fetchMessages(conversationId);
    void getCachedJson<string>(`draft_${conversationId}`).then((savedDraft) => {
      if (savedDraft) setDraft(savedDraft);
    });
    const unsub = chatService.subscribeToConversation(
      conversationId,
      () => {},
      (name) => setTyping(conversationId, name),
    );
    return () => {
      setActiveConversationId(null);
      unsub();
    };
  }, [conversationId, fetchMessages, markConversationRead, setActiveConversationId, setTyping]);

  const handleSend = useCallback(
    (text: string) => {
      if (!user) return;
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      void sendMessage(
        {
          conversationId,
          conversationType,
          senderId: user.id,
          senderName: user.displayName,
          senderAvatar: user.avatarUrl,
          text,
          imageUrl: pendingImageUri ?? undefined,
        },
        isOnline,
      );
      setPendingImageUri(null);
    },
    [conversationId, conversationType, isOnline, pendingImageUri, sendMessage, user],
  );

  const handleAttachImage = useCallback(async () => {
    if (!user) return;
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permission needed', 'Allow photo library access to send images.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setPendingImageUri(result.assets[0].uri);
    }
  }, [user]);

  const handleLongPress = useCallback(
    (msg: Message) => {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      const actions: { text: string; style?: 'destructive' | 'cancel'; onPress?: () => void }[] = [
        {
          text: 'Copy Text',
          onPress: () => void Clipboard.setStringAsync(msg.text),
        },
        {
          text: 'Share',
          onPress: () => void Share.share({ message: msg.text }),
        },
        {
          text: 'React 👍',
          onPress: () => user && void toggleReaction(conversationId, msg.id, '👍', user.id),
        },
        {
          text: 'React 🔥',
          onPress: () => user && void toggleReaction(conversationId, msg.id, '🔥', user.id),
        },
        {
          text: 'Reply in Thread',
          onPress: () =>
            navigation.navigate('Thread', {
              parentMessageId: msg.id,
              conversationId,
              conversationType,
              title,
            }),
        },
      ];
      if (user && msg.senderId === user.id) {
        actions.push({
          text: 'Delete Message',
          style: 'destructive',
          onPress: () => void deleteMessage(conversationId, msg.id),
        });
      }
      actions.push({ text: 'Cancel', style: 'cancel' });
      Alert.alert('Message Actions', undefined, actions);
    },
    [conversationId, conversationType, deleteMessage, navigation, title, toggleReaction, user],
  );

  const handleLoadMore = async () => {
    if (!hasMore || isLoadingMessages) return;
    const loaded = await loadMoreMessages(conversationId);
    if (!loaded) setHasMore(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['bottom']}>
      <Header
        title={title}
        onLeftPress={() => navigation.goBack()}
        rightIcon={conversationType === 'channel' ? 'information-circle-outline' : undefined}
        rightAccessibilityLabel="Channel details"
        onRightPress={
          conversationType === 'channel'
            ? () => navigation.navigate('ChannelDetails', { channelId: conversationId })
            : undefined
        }
      />

      <OfflineBanner visible={!isOnline} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {isLoadingMessages && messages.length === 0 ? (
          <MessageSkeletonList />
        ) : messages.length === 0 ? (
          <EmptyState
            icon="chatbubble-ellipses-outline"
            title={`Start of ${title}`}
            subtitle="Send a message to kick off the conversation."
          />
        ) : (
          <FlatList
            data={messages}
            inverted
            keyExtractor={(item) => item.id}
            onEndReached={() => void handleLoadMore()}
            onEndReachedThreshold={0.3}
            renderItem={({ item, index }) => {
              const older = messages[index + 1];
              const isGrouped =
                Boolean(older) &&
                older.senderId === item.senderId &&
                item.createdAt - older.createdAt < 5 * 60_000 &&
                isSameDay(older.createdAt, item.createdAt);
              const showDate = !older || !isSameDay(older.createdAt, item.createdAt);

              return (
                <View>
                  {showDate ? (
                    <View style={styles.dateSeparator}>
                      <View style={[styles.dateLine, { backgroundColor: themeColors.border }]} />
                      <Text style={[styles.dateText, { color: themeColors.textMuted }]}>
                        {formatDateSeparator(item.createdAt)}
                      </Text>
                      <View style={[styles.dateLine, { backgroundColor: themeColors.border }]} />
                    </View>
                  ) : null}
                  <MessageRow
                    message={item}
                    isGrouped={isGrouped}
                    currentUserId={user?.id ?? ''}
                    onLongPress={handleLongPress}
                    onReactionPress={(msgId, emoji) =>
                      user && void toggleReaction(conversationId, msgId, emoji, user.id)
                    }
                    onThreadPress={(msg) =>
                      navigation.navigate('Thread', {
                        parentMessageId: msg.id,
                        conversationId,
                        conversationType,
                        title,
                      })
                    }
                    onImagePress={(imageUrl, senderName) =>
                      navigation.navigate('ImageViewer', { imageUrl, senderName })
                    }
                    onRetryPress={(msgId) => void retryMessage(conversationId, msgId)}
                  />
                </View>
              );
            }}
            contentContainerStyle={styles.listContent}
          />
        )}

        {typingUser ? (
          <View style={[styles.typingBar, { backgroundColor: themeColors.surface, borderTopColor: themeColors.border }]}>
            <Text style={[styles.typingText, { color: themeColors.textSecondary }]}>
              {typingUser} is typing...
            </Text>
          </View>
        ) : null}

        <InputBar
          placeholder={`Message ${title}`}
          onSend={handleSend}
          onAttachPress={() => void handleAttachImage()}
          pendingImageUri={pendingImageUri}
          onClearImage={() => setPendingImageUri(null)}
          initialDraft={draft}
          onDraftChange={(text) => {
            setDraft(text);
            void setCachedJson(`draft_${conversationId}`, text);
          }}
        />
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
  listContent: {
    paddingVertical: spacing.md,
  },
  emptyList: {
    flex: 1,
  },
  dateSeparator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  dateLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dateText: {
    ...typography.small,
    color: colors.textMuted,
  },
  typingBar: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 4,
    backgroundColor: colors.background,
  },
  typingText: {
    ...typography.small,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
});
