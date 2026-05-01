import { Tabs } from 'expo-router';
import { CreditCard, GraduationCap, LayoutDashboard, MessageSquare, ShieldCheck } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import NotificationDrawer from '../../src/features/notifications/NotificationDrawer';
import { COLORS } from '../../src/theme/constants';

export default function ParentLayout() {
  const { user, logout, selectedChildId, setSelectedChildId } = useAuth();
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [isNotifVisible, setIsNotifVisible] = React.useState(false);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <AppHeader
        user={user}
        onLogout={logout}
        onNotifications={() => setIsNotifVisible(true)}
        selectedChildId={selectedChildId}
        onSelectChild={setSelectedChildId}
      />
      <NotificationDrawer
        visible={isNotifVisible}
        onClose={() => setIsNotifVisible(false)}
        role="parent"
      />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: COLORS.parent,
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
            title: 'Hub',
            tabBarIcon: ({ color, size }) => <LayoutDashboard size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="courses"
          options={{
            title: 'Academy',
            tabBarIcon: ({ color, size }) => <GraduationCap size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="attendance"
          options={{
            href: null,
          }}
        />
        <Tabs.Screen
          name="reports"
          options={{
            title: 'Governance',
            tabBarIcon: ({ color, size }) => <ShieldCheck size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="goals"
          options={{
            href: null,
          }}
        />
        <Tabs.Screen
          name="payments"
          options={{
            title: 'Finance',
            tabBarIcon: ({ color, size }) => <CreditCard size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            title: 'Inbox',
            tabBarIcon: ({ color, size }) => <MessageSquare size={size - 2} color={color} />,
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
