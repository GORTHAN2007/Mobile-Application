import React from 'react';
import { createDrawerNavigator, DrawerContentComponentProps } from '@react-navigation/drawer';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainDrawerParamList, RootStackParamList } from '../../types/navigation';
import { colors, spacing, typography, useColors } from '../../theme';
import { MainTabNavigator } from './MainTabNavigator';
import { useChatStore } from '../../store/chatStore';
import { Avatar } from '../../components/Avatar';

const Drawer = createDrawerNavigator<MainDrawerParamList>();

function CustomDrawerContent({ navigation }: DrawerContentComponentProps) {
  const rootNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { channels, dms } = useChatStore();
  const themeColors = useColors();

  return (
    <SafeAreaView style={[styles.drawer, { backgroundColor: themeColors.surface }]}>
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <Text style={[styles.workspaceName, { color: themeColors.textPrimary }]}>
          Acme Workspace
        </Text>
      </View>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.sectionTitle, { color: themeColors.textMuted }]}>CHANNELS</Text>
        {channels.map((ch) => (
          <Pressable
            key={ch.id}
            style={styles.item}
            onPress={() => {
              navigation.closeDrawer();
              rootNav.navigate('Chat', {
                conversationId: ch.id,
                conversationType: 'channel',
                title: `#${ch.name}`,
              });
            }}
          >
            <Text style={[styles.itemText, { color: themeColors.textSecondary }]}>
              # {ch.name}
            </Text>
          </Pressable>
        ))}

        <Text style={[styles.sectionTitle, styles.sectionGap, { color: themeColors.textMuted }]}>
          DIRECT MESSAGES
        </Text>
        {dms.map((dm) => (
          <Pressable
            key={dm.id}
            style={styles.item}
            onPress={() => {
              navigation.closeDrawer();
              rootNav.navigate('Chat', {
                conversationId: dm.id,
                conversationType: 'dm',
                title: dm.otherUser.displayName,
              });
            }}
          >
            <Avatar
              name={dm.otherUser.displayName}
              size={22}
              isOnline={dm.otherUser.isOnline}
              showPresence
            />
            <Text style={[styles.itemText, { color: themeColors.textSecondary }]}>
              {dm.otherUser.displayName}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export function MainDrawerNavigator() {
  const themeColors = useColors();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: themeColors.surface,
          width: 280,
          borderRightWidth: 1,
          borderRightColor: themeColors.border,
        },
      }}
    >
      <Drawer.Screen name="MainTabs" component={MainTabNavigator} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  drawer: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  workspaceName: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  scroll: {
    padding: spacing.lg,
    gap: spacing.xs,
  },
  sectionTitle: {
    ...typography.small,
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: spacing.xs,
  },
  sectionGap: {
    marginTop: spacing.lg,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
  },
  itemText: {
    ...typography.body,
    color: colors.textSecondary,
  },
});
