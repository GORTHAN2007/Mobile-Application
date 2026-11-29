import React, { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { colors, radius, spacing, typography, useColors } from '../../theme';
import { Header } from '../../components/Header';
import { TextField } from '../../components/TextField';
import { Button } from '../../components/Button';
import { useChatStore } from '../../store/chatStore';
import { useAuthStore } from '../../store/authStore';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateChannel'>;

export function CreateChannelScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const createChannel = useChatStore((s) => s.createChannel);
  const user = useAuthStore((s) => s.user);
  const themeColors = useColors();

  const handleCreate = async () => {
    if (name.trim().length < 2) {
      setError('Channel name must be at least 2 characters.');
      return;
    }
    const ch = await createChannel(name, description, isPrivate, user?.id ?? 'user-me');
    navigation.replace('Chat', {
      conversationId: ch.id,
      conversationType: 'channel',
      title: `#${ch.name}`,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['bottom']}>
      <Header title="Create Channel" onLeftPress={() => navigation.goBack()} />
      <View style={styles.body}>
        <TextField
          label="Channel Name"
          value={name}
          onChangeText={(t) => { setError(null); setName(t); }}
          placeholder="e.g. mobile-releases"
          autoCapitalize="none"
        />
        <TextField
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="What is this channel about?"
          multiline
        />
        <View
          style={[
            styles.toggleRow,
            { backgroundColor: themeColors.surface, borderColor: themeColors.border },
          ]}
        >
          <View>
            <Text style={[styles.toggleTitle, { color: themeColors.textPrimary }]}>
              Private Channel
            </Text>
            <Text style={[styles.toggleSub, { color: themeColors.textSecondary }]}>
              Only invited members can view
            </Text>
          </View>
          <Switch
            value={isPrivate}
            onValueChange={setIsPrivate}
            trackColor={{ false: themeColors.elevated, true: themeColors.accent }}
            thumbColor="#FFFFFF"
          />
        </View>
        {error ? <Text style={[styles.error, { color: themeColors.danger }]}>{error}</Text> : null}
        <Button title="Create Channel" onPress={() => void handleCreate()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleTitle: {
    ...typography.bodyBold,
    color: colors.textPrimary,
  },
  toggleSub: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  error: {
    ...typography.caption,
    color: colors.danger,
  },
});
