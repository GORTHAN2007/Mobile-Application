import React, { useEffect } from 'react';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainDrawerParamList, RootStackParamList } from '../../types/navigation';
import { colors, layout, useColors } from '../../theme';
import { Header } from '../../components/Header';
import { ChannelListItem } from '../../components/ChannelListItem';
import { EmptyState } from '../../components/EmptyState';
import { MessageSkeletonList } from '../../components/Skeleton';
import { useChatStore } from '../../store/chatStore';
import { Channel } from '../../types/models';

export function HomeScreen() {
  const drawerNav = useNavigation<DrawerNavigationProp<MainDrawerParamList>>();
  const rootNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { channels, isLoadingChannels, fetchChannels } = useChatStore();
  const themeColors = useColors();

  useEffect(() => {
    void fetchChannels();
  }, [fetchChannels]);

  const handleOpenChannel = (channel: Channel) => {
    rootNav.navigate('Chat', {
      conversationId: channel.id,
      conversationType: 'channel',
      title: `#${channel.name}`,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]} edges={['bottom']}>
      <Header
        title="Channels"
        subtitle="Acme Workspace"
        leftIcon="menu"
        leftAccessibilityLabel="Open workspace drawer"
        onLeftPress={() => drawerNav.openDrawer()}
        rightIcon="add"
        rightAccessibilityLabel="Create channel"
        onRightPress={() => rootNav.navigate('CreateChannel')}
      />

      {isLoadingChannels && channels.length === 0 ? (
        <MessageSkeletonList />
      ) : (
        <FlatList
          data={channels}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChannelListItem channel={item} onPress={handleOpenChannel} />
          )}
          ItemSeparatorComponent={() => (
            <View style={[styles.separator, { backgroundColor: themeColors.border }]} />
          )}
          refreshControl={
            <RefreshControl
              refreshing={isLoadingChannels}
              onRefresh={() => void fetchChannels()}
              tintColor={colors.accent}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon="pricetag-outline"
              title="No channels yet"
              subtitle="Create a channel to start collaborating with your team."
              actionLabel="Create Channel"
              onAction={() => rootNav.navigate('CreateChannel')}
            />
          }
          contentContainerStyle={channels.length === 0 ? styles.emptyList : undefined}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  separator: {
    height: layout.borderWidth,
    backgroundColor: colors.border,
  },
  emptyList: {
    flex: 1,
  },
});
