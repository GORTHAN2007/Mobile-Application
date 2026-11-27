import React from 'react';
import { createDrawerNavigator, DrawerContentComponentProps } from '@react-navigation/drawer';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MainDrawerParamList } from '../../types/navigation';
import { colors, spacing, typography } from '../../theme';
import { MainTabNavigator } from './MainTabNavigator';

const Drawer = createDrawerNavigator<MainDrawerParamList>();

function CustomDrawerContent(_props: DrawerContentComponentProps) {
  return (
    <SafeAreaView style={styles.drawer}>
      <View style={styles.header}>
        <Text style={styles.workspaceName}>Acme Workspace</Text>
      </View>
      <Text style={styles.hint}>Channels & DMs will appear here</Text>
    </SafeAreaView>
  );
}

export function MainDrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: colors.surface,
          width: 280,
          borderRightWidth: 1,
          borderRightColor: colors.border,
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
    padding: spacing.lg,
  },
  header: {
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginBottom: spacing.md,
  },
  workspaceName: {
    ...typography.h2,
    color: colors.textPrimary,
  },
  hint: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
