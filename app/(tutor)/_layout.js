import { Tabs } from 'expo-router';
import { Calendar, LayoutDashboard, MessageSquare, QrCode, Users } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppHeader } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import NotificationDrawer from '../../src/features/notifications/NotificationDrawer';
import { COLORS } from '../../src/theme/constants';

export default function TutorLayout() {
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
        role="tutor"
      />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: COLORS.tutor,
          tabBarInactiveTintColor: isDark ? colors.textSecondary : COLORS.slate,
          tabBarStyle: {
            height: 60 + insets.bottom,
            backgroundColor: COLORS.accentLight,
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
          name="students"
          options={{
            title: 'Students',
            tabBarIcon: ({ color, size }) => <Users size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="attendance"
          options={{
            title: 'Attendance',
            tabBarIcon: ({ color, size }) => <QrCode size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="schedule"
          options={{
            title: 'Schedule',
            tabBarIcon: ({ color, size }) => <Calendar size={size - 2} color={color} />,
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            title: 'Chat',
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
