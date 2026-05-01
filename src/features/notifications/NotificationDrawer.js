import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Modal, 
  TouchableOpacity, 
  ScrollView,
  Dimensions,
  Platform
} from 'react-native';
import { X, Bell, Info, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react-native';
import { COLORS } from '../../theme/constants';
import { StatusBadge } from '../../components/UI';
import { useTheme } from '../../context/ThemeContext';

const { height } = Dimensions.get('window');

export default function NotificationDrawer({ visible, onClose, role }) {
  const { colors, isDark } = useTheme();
  
  const notifications = [
    { 
      id: '1', 
      title: 'Session Reminder', 
      desc: 'Your math session with Alex starts in 30 mins.',
      time: '15m ago',
      type: 'info',
      icon: Info,
      color: COLORS.primary
    },
    { 
      id: '2', 
      title: 'New Assignment', 
      desc: 'A new physics worksheet has been uploaded.',
      time: '1h ago',
      type: 'success',
      icon: CheckCircle,
      color: COLORS.success
    },
    { 
      id: '3', 
      title: 'System Alert', 
      desc: 'Maintenance scheduled for tonight at 12 AM.',
      time: '3h ago',
      type: 'warning',
      icon: AlertCircle,
      color: COLORS.warning
    }
  ];

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={[styles.overlay, { backgroundColor: isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(15, 23, 42, 0.4)' }]}>
        <TouchableOpacity 
          style={styles.backdrop} 
          activeOpacity={1} 
          onPress={onClose} 
        />
        
        <View style={[styles.drawer, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={[styles.iconCircle, { backgroundColor: isDark ? 'rgba(43, 71, 255, 0.1)' : COLORS.primaryLight }]}>
                <Bell size={20} color={COLORS.primary} />
                <View style={[styles.badge, { borderColor: colors.surface }]} />
              </View>
              <Text style={[styles.title, { color: colors.text }]}>Notifications</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <X size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} style={styles.list}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Recent</Text>
              <TouchableOpacity>
                <Text style={styles.clearAll}>Clear All</Text>
              </TouchableOpacity>
            </View>

            {notifications.map((item) => (
              <TouchableOpacity key={item.id} style={[styles.notifItem, { borderBottomColor: colors.border }]}>
                <View style={[styles.notifIcon, { backgroundColor: isDark ? `${item.color}15` : `${item.color}10` }]}>
                  <item.icon size={20} color={item.color} />
                </View>
                <View style={styles.notifContent}>
                  <View style={styles.notifTop}>
                    <Text style={[styles.notifTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text style={[styles.notifTime, { color: colors.textSecondary }]}>{item.time}</Text>
                  </View>
                  <Text style={[styles.notifDesc, { color: colors.textSecondary }]} numberOfLines={2}>{item.desc}</Text>
                </View>
                <ChevronRight size={16} color={colors.border} />
              </TouchableOpacity>
            ))}

            <View style={styles.emptyFooter}>
              <Text style={[styles.footerText, { color: colors.textSecondary }]}>You're all caught up!</Text>
            </View>
          </ScrollView>

          <View style={[styles.footer, { borderTopColor: colors.border }]}>
            <TouchableOpacity style={styles.settingsBtn}>
              <Text style={[styles.settingsText, { color: colors.textSecondary }]}>Notification Settings</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  drawer: {
    width: '85%',
    height: height,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.error,
    borderWidth: 1.5,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 4,
  },
  list: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  clearAll: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '600',
  },
  notifItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  notifIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  notifContent: {
    flex: 1,
    marginRight: 8,
  },
  notifTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  notifTime: {
    fontSize: 11,
  },
  notifDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  emptyFooter: {
    padding: 40,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
  },
  settingsBtn: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingsText: {
    fontSize: 14,
    fontWeight: '600',
  }
});
