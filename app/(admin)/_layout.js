import { Tabs } from 'expo-router';
import { BookOpen, LayoutDashboard, MessageSquare, Settings, Users } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import NotificationDrawer from '../../src/features/notifications/NotificationDrawer';
import { COLORS } from '../../src/theme/constants';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [isNotifVisible, setIsNotifVisible] = React.useState(false);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader
        user={user}
        onLogout={logout}
        onNotifications={() => setIsNotifVisible(true)}
      />
      <NotificationDrawer
        visible={isNotifVisible}
        onClose={() => setIsNotifVisible(false)}
        role="admin"
      />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: isDark ? colors.textSecondary : COLORS.slate,
          tabBarStyle: {
            height: 60 + insets.bottom,
            backgroundColor: colors.surface,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            elevation: 0,
            shadowOpacity: 0,
            paddingBottom: insets.bottom + 8,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: 0.5,
            marginBottom: 4,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Insights',
            tabBarIcon: ({ color, size }) => <LayoutDashboard size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="users"
          options={{
            title: 'Users',
            tabBarIcon: ({ color, size }) => <Users size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            title: 'Chat',
            tabBarIcon: ({ color, size }) => <MessageSquare size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, size }) => <Settings size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="logs"
          options={{
            href: null,
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});
