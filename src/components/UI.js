import { useRouter } from 'expo-router';
import { Bell, ChevronDown, Eye, EyeOff, Settings, UserPlus } from 'lucide-react-native';
import React from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { COLORS, COMMON_STYLES } from '../theme/constants';

const { width } = Dimensions.get('window');

// --- Standardized UI Components ---

/**
 * Enhanced Card component
 */
export const Card = ({ children, style = {}, noPadding = false }) => {
  const { colors } = useTheme();
  return (
    <View style={[
      COMMON_STYLES.card,
      { backgroundColor: colors.surface, shadowColor: colors.shadow },
      noPadding && { padding: 0 },
      style
    ]}>
      {children}
    </View>
  );
};

/**
 * Standardized Stats Card for Dashboards
 */
export const StatCardUltra = ({ label, value, icon: Icon, color, trend, style = {}, width }) => {
  const { colors, isDark } = useTheme();
  return (
    <View style={[
      styles.statCardUltra,
      {
        width,
        backgroundColor: colors.surface,
        borderColor: colors.border,
        shadowColor: colors.shadow
      },
      style
    ]}>
      {/* The Accent Bloom - A soft internal light effect */}
      <View style={[styles.statBloom, { backgroundColor: color, opacity: isDark ? 0.08 : 0.04 }]} />

      <View style={styles.statUltraTop}>
        <View style={[styles.statUltraIconWrapper, { backgroundColor: `${color}10` }]}>
          <Icon size={22} color={color} />
        </View>
        {trend && (
          <View style={[styles.trendBadgeUltra, { backgroundColor: trend.includes('+') ? (isDark ? 'rgba(16, 185, 129, 0.1)' : '#f0fdf4') : (isDark ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2') }]}>
            <Text style={[styles.trendTextUltra, { color: trend.includes('+') ? COLORS.success : COLORS.error }]}>
              {trend}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.statUltraContent}>
        <Text style={[styles.statUltraValue, { color: colors.text }]}>{value}</Text>
        <Text style={[styles.statUltraLabel, { color: colors.textSecondary }]}>{label}</Text>
      </View>
    </View>
  );
};

export const StatCard = StatCardUltra;

/**
 * Standardized Status Badge
 */
export const StatusBadge = ({ label, type = 'primary', style = {} }) => {
  const { isDark } = useTheme();
  const getColors = () => {
    switch (type) {
      case 'success': return { bg: isDark ? 'rgba(16, 185, 129, 0.1)' : '#ecfdf5', text: COLORS.success };
      case 'error': return { bg: isDark ? 'rgba(239, 68, 68, 0.1)' : '#fef2f2', text: COLORS.error };
      case 'warning': return { bg: isDark ? 'rgba(239, 155, 17, 0.1)' : '#fffbeb', text: COLORS.warning };
      case 'secondary': return { bg: isDark ? 'rgba(56, 53, 54, 0.1)' : '#f1f5f9', text: COLORS.secondary };
      case 'primary': return { bg: isDark ? 'rgba(239, 155, 17, 0.1)' : '#fffbeb', text: COLORS.primary };
      default: return { bg: isDark ? 'rgba(239, 155, 17, 0.1)' : '#fffbeb', text: COLORS.primary };
    }
  };

  const badgeColors = getColors();

  return (
    <View style={[styles.badge, { backgroundColor: badgeColors.bg }, style]}>
      <Text style={[styles.badgeText, { color: badgeColors.text }]}>{label.toUpperCase()}</Text>
    </View>
  );
};

/**
 * Premium Button
 */
export const Button = ({ title, onPress, variant = 'primary', style = {}, icon: Icon, loading = false }) => {
  const { isDark, colors } = useTheme();
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.button,
        isPrimary ? styles.buttonPrimary : [styles.buttonSecondary, { backgroundColor: colors.surface, borderColor: colors.border }],
        style
      ]}
    >
      {Icon && !loading && <Icon size={20} color={isPrimary ? 'white' : colors.text} style={styles.buttonIcon} />}
      <Text style={[styles.buttonText, { color: isPrimary ? 'white' : colors.text }]}>
        {loading ? 'Processing...' : title}
      </Text>
    </TouchableOpacity>
  );
};

/**
 * Modern Input
 */
export const Input = ({
  label,
  icon: Icon,
  error,
  containerStyle = {},
  inputStyle = {},
  labelStyle = {},
  wrapperStyle = {},
  secureTextEntry,
  ...props
}) => {
  const { isDark, colors } = useTheme();
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = secureTextEntry;

  return (
    <View style={[styles.inputContainer, containerStyle]}>
      {label && <Text style={[styles.inputLabel, { color: colors.textSecondary }, labelStyle]}>{label}</Text>}
      <View style={[styles.inputWrapper, { backgroundColor: colors.background, borderColor: colors.border }, wrapperStyle, error && styles.inputWrapperError]}>
        {Icon && <Icon size={20} color={colors.textSecondary} style={styles.inputIcon} />}
        <TextInput
          placeholderTextColor={colors.textSecondary}
          style={[styles.inputText, { color: colors.text }, inputStyle]}
          secureTextEntry={isPassword && !showPassword}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeBtn}
          >
            {showPassword ? (
              <EyeOff size={20} color={colors.textSecondary} />
            ) : (
              <Eye size={20} color={colors.textSecondary} />
            )}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.inputErrorText}>{error}</Text>}
    </View>
  );
};

/**
 * Global Elite Command Header
 * Persistent identity and action hub across the platform.
 */
export const AppHeader = ({
  user,
  notificationCount = 2,
  onLogout,
  onNotifications,
  onSearch = () => { },
  selectedChildId,
  onSelectChild = () => { }
}) => {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const [showSwitcher, setShowSwitcher] = React.useState(false);
  const isParent = user?.role?.toLowerCase() === 'parent';
  const children = user?.children || [];
  const selectedChild = children.find(c => c.id === selectedChildId) || children[0];

  const getRoleAccent = () => {
    switch (user?.role?.toLowerCase()) {
      case 'student': return COLORS.primary;
      case 'tutor': return COLORS.secondary;
      case 'parent': return COLORS.primary;
      case 'admin': return COLORS.secondary;
      default: return COLORS.primary;
    }
  };

  const accentColor = getRoleAccent();

  return (
    <View style={[styles.appHeaderElite, { backgroundColor: COLORS.primaryLight, borderColor: colors.border }]}>
      <View style={[styles.headerBloomElite, { backgroundColor: accentColor }]} />

      <View style={styles.headerContentElite}>
        <View style={styles.identityHubElite}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              if (isParent) {
                setShowSwitcher(!showSwitcher);
              } else if (user?.role?.toLowerCase() === 'admin') {
                router.push('/(admin)/settings');
              } else {
                router.push('/profile');
              }
            }}
            style={styles.identityTouchElite}
          >
            <View style={styles.avatarWrapperElite}>
              <Image
                source={{ uri: `https://i.pravatar.cc/150?u=${isParent ? selectedChild?.id : (user?.role || 'user')}` }}
                style={[styles.avatarEliteHeader, { borderColor: colors.surface, backgroundColor: colors.background }]}
              />
              <View style={[styles.statusRingElite, { backgroundColor: COLORS.success, borderColor: colors.surface }]} />
            </View>
            <View style={styles.welcomeGroupElite}>
              <View style={styles.roleHeaderRow}>
                <Text style={[styles.rolePrefixElite, { color: colors.textSecondary }]}>
                  {isParent ? 'Student Profile' : (user?.role || 'Academic')}
                </Text>
                {isParent && (
                  <ChevronDown size={10} color={colors.textSecondary} style={{ marginLeft: 4, marginTop: -2 }} />
                )}
              </View>
              <Text style={[styles.userNameElite, { color: colors.text }]} numberOfLines={1}>
                {isParent ? (selectedChild?.name || 'Select Student') : (user?.name || 'Academic Resident')}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Student Switcher Dropdown (Conditional) */}
          {showSwitcher && isParent && (
            <View style={[styles.switcherDropdown, { backgroundColor: colors.surface, borderColor: colors.border, shadowColor: colors.shadow }]}>
              {children.map((child) => (
                <TouchableOpacity
                  key={child.id}
                  onPress={() => {
                    onSelectChild(child.id);
                    setShowSwitcher(false);
                  }}
                  style={[styles.switcherItem, selectedChildId === child.id && { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' }]}
                >
                  <Image source={{ uri: `https://i.pravatar.cc/150?u=${child.id}` }} style={styles.switcherAvatar} />
                  <View>
                    <Text style={[styles.switcherName, { color: colors.text }]}>{child.name}</Text>
                    <Text style={[styles.switcherGrade, { color: colors.textSecondary }]}>{child.grade}</Text>
                  </View>
                </TouchableOpacity>
              ))}

              <View style={[styles.divider, { backgroundColor: colors.border, marginVertical: 8 }]} />

              <TouchableOpacity
                onPress={() => {
                  setShowSwitcher(false);
                  router.push('/profile?mode=add_student');
                }}
                style={styles.switcherItem}
              >
                <View style={[styles.iconWrapperSmall, { backgroundColor: COLORS.primary + '10' }]}>
                  <UserPlus size={14} color={COLORS.primary} />
                </View>
                <Text style={[styles.switcherName, { color: COLORS.primary, fontSize: 13 }]}>Enroll New Resident</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setShowSwitcher(false);
                  router.push('/profile');
                }}
                style={styles.switcherItem}
              >
                <View style={[styles.iconWrapperSmall, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' }]}>
                  <Settings size={14} color={colors.textSecondary} />
                </View>
                <Text style={[styles.switcherName, { color: colors.textSecondary, fontSize: 13 }]}>Identity Settings</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.actionHubElite}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onNotifications}
            style={[styles.headerActionBtnElite, { backgroundColor: colors.background, borderColor: colors.border }]}
          >
            {notificationCount > 0 && <View style={[styles.notifPulseElite, { borderColor: colors.surface }]} />}
            <Bell size={18} color={colors.textSecondary} />
          </TouchableOpacity>

          {/* <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              if (user?.role?.toLowerCase() === 'admin') {
                router.push('/(admin)/settings');
              } else {
                router.push('/profile');
              }
            }}
            style={[styles.headerActionBtnElite, { backgroundColor: colors.background, borderColor: colors.border }]}
          >
            <User size={18} color={colors.textSecondary} />
          </TouchableOpacity> */}
        </View>
      </View>
    </View>
  );
};

// --- Generic Header (Original) ---
export const Header = ({ title, subtitle, showLogout = false, onLogout }) => {
  const { colors } = useTheme();
  return (
    <View style={styles.genericHeader}>
      <View>
        <Text style={[styles.subtitle, { color: COLORS.success }]}>{subtitle}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      </View>
      {showLogout && (
        <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 58,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  buttonPrimary: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
  },
  buttonSecondary: {
    borderWidth: 1,
  },
  buttonIcon: {
    marginRight: 10,
  },
  buttonText: {
    fontWeight: '700',
    fontSize: 16,
  },
  genericHeader: {
    paddingTop: 32,
    paddingBottom: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  subtitle: {
    fontWeight: '600',
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  logoutBtn: {
    backgroundColor: COLORS.slateMedium,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  logoutText: {
    color: COLORS.slate,
    fontWeight: '600',
  },
  inputContainer: {
    marginBottom: 24,
    width: '100%',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingHorizontal: 18,
    height: 60,
    borderWidth: 1.5,
  },
  inputWrapperError: {
    borderColor: COLORS.error,
  },
  inputIcon: {
    marginRight: 12,
  },
  inputText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    paddingVertical: 0,
    height: '100%',
  },
  eyeBtn: {
    padding: 10,
    marginRight: -4,
  },
  inputErrorText: {
    color: COLORS.error,
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
  // --- Elite Command Header Styles ---
  appHeaderElite: {
    height: 95,
    paddingTop: 35,
    paddingHorizontal: 24,
    position: 'relative',
    borderBottomWidth: 1,
    zIndex: 1000,
  },
  headerBloomElite: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    opacity: 0.04,
  },
  headerContentElite: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
  },
  identityHubElite: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarWrapperElite: {
    position: 'relative',
  },
  avatarEliteHeader: {
    width: 48,
    height: 48,
    borderRadius: 16,
    borderWidth: 1.5,
  },
  statusRingElite: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
  welcomeGroupElite: {
    justifyContent: 'center',
  },
  rolePrefixElite: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  userNameElite: {
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: -0.4,
    maxWidth: 160,
  },
  identityTouchElite: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  roleHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switcherDropdown: {
    position: 'absolute',
    top: 60,
    left: 0,
    width: 220,
    borderRadius: 20,
    borderWidth: 1,
    padding: 8,
    zIndex: 1000,
    elevation: 20,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  switcherItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 14,
  },
  switcherAvatar: {
    width: 32,
    height: 32,
    borderRadius: 10,
  },
  switcherName: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  switcherGrade: {
    fontSize: 11,
    fontWeight: '600',
  },
  actionHubElite: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  headerActionBtnElite: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    position: 'relative',
  },
  notifPulseElite: {
    position: 'absolute',
    top: 5,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 4,
    backgroundColor: COLORS.error,
    borderWidth: 2,
    zIndex: 10,
  },
  vDivider: {
    width: 1,
    height: 24,
  },
  logoutAction: {
    padding: 8,
  },
  // Stat Card
  statCardUltra: {
    borderRadius: 28,
    padding: 20,
    flex: 0,
    minHeight: 140,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  statBloom: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 95,
    height: 95,
    borderRadius: 50,
  },
  statUltraTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    zIndex: 1,
  },
  statUltraIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendBadgeUltra: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  trendTextUltra: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  statUltraContent: {
    marginTop: 'auto',
    zIndex: 1,
  },
  statUltraValue: {
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: -0.8,
  },
  statUltraLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
    opacity: 0.8,
  },
  // Badge
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  }
});
