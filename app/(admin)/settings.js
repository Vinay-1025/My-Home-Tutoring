import {
  ChevronRight,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Lock,
  Server,
  Shield,
  Zap,
  Activity,
  BarChart3,
  ArrowRight,
  Terminal,
  Search,
  Bell,
  Moon,
  Sun,
  LogOut
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import React from 'react';
import { 
  Dimensions, 
  ScrollView, 
  StyleSheet, 
  Switch, 
  Text, 
  TouchableOpacity, 
  View,
  Image,
  TextInput
} from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();
  const router = useRouter();
  const [isLive, setIsLive] = React.useState(true);
  const [isEditing, setIsEditing] = React.useState(false);

  // Profile States
  const [editedName, setEditedName] = React.useState('');
  const [editedEmail, setEditedEmail] = React.useState('');

  // Initial Sync
  React.useEffect(() => {
    setEditedName(user?.name || 'Lead Administrator');
    setEditedEmail(user?.email || 'admin@academic.elite');
  }, [user]);

  const handleSave = () => {
    // Audit log update triggered
    setIsEditing(false);
  };

  const managementItems = [
    { 
      id: 'theme', 
      title: 'Orbital Theme', 
      desc: isDark ? 'Luminance Shield active' : 'Dark Echo standby',
      icon: isDark ? Moon : Sun, 
      type: 'toggle', 
      value: isDark, 
      onPress: toggleTheme,
      color: COLORS.primary 
    },
    { 
      id: 'notif', 
      title: 'Global Pings', 
      desc: 'Critical node alerts',
      icon: Bell, 
      type: 'status',
      value: 'Optimized',
      color: COLORS.secondary 
    },
  ];

  const settingGroups = [
    {
      title: 'Infrastructure Nodes',
      settings: [
        { id: '1', title: 'System Engine', desc: 'availability', status: 'Online', icon: Server, color: COLORS.success, signal: true },
        { id: '2', title: 'DB Replication', desc: 'active sync', status: 'Optimal', icon: Database, color: COLORS.primary, signal: true },
      ]
    },
    {
      title: 'Administrative Intelligence',
      settings: [
        { 
          id: '5', 
          title: 'Audit Analytics', 
          desc: 'Individual Forensic Tracing', 
          icon: Terminal, 
          color: COLORS.primary, 
          path: '/(admin)/logs',
          isLogTerminal: true 
        },
        { id: '6', title: 'System Health', desc: 'performance nodes', icon: BarChart3, color: COLORS.success, status: '99%' },
      ]
    }
  ];

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Management Identity Profile */}
        <View style={styles.profileBriefing}>
          <View style={styles.briefingAvatarGroup}>
            <Image
              source={{ uri: `https://i.pravatar.cc/150?u=admin` }}
              style={[styles.briefingAvatar, { borderColor: colors.surface }]}
            />
            {!isEditing && <View style={[styles.briefingStatus, { backgroundColor: COLORS.success, borderColor: colors.surface }]} />}
          </View>
          
          <View style={styles.briefingInfo}>
            {isEditing ? (
              <View style={styles.adminEditForm}>
                <View style={[styles.adminInputBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Text style={[styles.microLabel, { color: colors.textSecondary }]}>ADMIN NAME</Text>
                  <TextInput
                    value={editedName}
                    onChangeText={setEditedName}
                    style={[styles.adminInput, { color: colors.text }]}
                  />
                </View>
                <View style={[styles.adminInputBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                  <Text style={[styles.microLabel, { color: colors.textSecondary }]}>SECURE EMAIL</Text>
                  <TextInput
                    value={editedEmail}
                    onChangeText={setEditedEmail}
                    style={[styles.adminInput, { color: colors.text }]}
                  />
                </View>
                <View style={styles.adminEditActions}>
                  <TouchableOpacity onPress={() => setIsEditing(false)} style={[styles.adminCancelBtn, { borderColor: colors.border }]}>
                    <Text style={{ color: colors.textSecondary, fontWeight: 'bold' }}>Discard</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleSave} style={[styles.adminSaveBtn, { backgroundColor: COLORS.primary }]}>
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Update Artifacts</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <>
                <Text style={[styles.briefingName, { color: colors.text }]}>{editedName}</Text>
                <View style={[styles.roleLabel, { backgroundColor: `${COLORS.primary}15` }]}>
                  <Text style={[styles.roleLabelText, { color: COLORS.primary }]}>CORE SYSTEMS GOVERNANCE</Text>
                </View>
                <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.modifyLink}>
                  <Text style={{ color: COLORS.primary, fontWeight: 'bold', fontSize: 11 }}>MODIFY IDENTITY ARTIFACTS</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        {!isEditing && (
          <>
            {/* System Intelligence Hero */}
        <View style={[styles.heroWrapper, { backgroundColor: isDark ? colors.surface : '#e2e8f0', shadowColor: colors.shadow }]}>
          <View style={styles.heroBackground}>
            <View style={[styles.heroBloom, { backgroundColor: COLORS.primary }]} />
            <View style={[styles.heroBloomSmall, { backgroundColor: COLORS.secondary }]} />
          </View>

          <View style={[styles.heroGlass, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.7)' }]}>
            <View style={styles.heroTop}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.heroTitle, { color: colors.text }]}>Nexus Resilience</Text>
                <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>Diagnostic Node Hub</Text>
              </View>
              <View style={[styles.liveIndicator, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <View style={[styles.pulseDot, { backgroundColor: COLORS.primary }]} />
                <Text style={[styles.liveText, { color: COLORS.primary }]}>Active Pulse</Text>
              </View>
            </View>

            <View style={styles.healthGrid}>
              <View style={styles.healthMetric}>
                <Cpu size={18} color={COLORS.primary} />
                <Text style={[styles.metricValue, { color: colors.text }]}>99.9%</Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>UPTIME</Text>
              </View>
              <View style={[styles.healthDivider, { backgroundColor: colors.border }]} />
              <View style={styles.healthMetric}>
                <HardDrive size={18} color={COLORS.primary} />
                <Text style={[styles.metricValue, { color: colors.text }]}>14TB</Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>VAULT</Text>
              </View>
              <View style={[styles.healthDivider, { backgroundColor: colors.border }]} />
              <View style={styles.healthMetric}>
                <Cloud size={18} color={COLORS.primary} />
                <Text style={[styles.metricValue, { color: colors.text }]}>1.2ms</Text>
                <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>LATENCY</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Global Logistics Section */}
        <View style={styles.section}>
          <Text style={[styles.groupLabel, { color: colors.textSecondary }]}>Platform Logistics</Text>
          <View style={[styles.logisticsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {managementItems.map((item, idx) => (
              <React.Fragment key={item.id}>
                <TouchableOpacity 
                  activeOpacity={0.7} 
                  onPress={item.onPress}
                  style={styles.logisticsRow}
                >
                  <View style={[styles.logisticsIconBox, { backgroundColor: `${item.color}15` }]}>
                    <item.icon size={20} color={item.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.logisticsTitle, { color: colors.text }]}>{item.title}</Text>
                    <Text style={[styles.logisticsDesc, { color: colors.textSecondary }]}>{item.desc}</Text>
                  </View>
                  {item.type === 'toggle' ? (
                    <Switch
                      value={item.value}
                      onValueChange={item.onPress}
                      trackColor={{ false: colors.border, true: COLORS.primary }}
                      thumbColor="white"
                    />
                  ) : (
                    <View style={styles.statusPillSmall}>
                      <Text style={[styles.statusPillText, { color: item.color }]}>{item.value}</Text>
                    </View>
                  )}
                </TouchableOpacity>
                {idx < managementItems.length - 1 && (
                  <View style={[styles.logisticsDivider, { backgroundColor: colors.border }]} />
                )}
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* Bento Infrastructure Grid */}
        <View style={styles.settingsGrid}>
          {settingGroups.map((group, idx) => (
            <View key={idx} style={styles.groupContainer}>
              <Text style={[styles.groupLabel, { color: colors.textSecondary }]}>{group.title}</Text>
              <View style={[
                styles.tileRow,
                group.title === 'Administrative Intelligence' && styles.tileColumn
              ]}>
                {group.settings.map((item) => (
                  <TouchableOpacity 
                    key={item.id} 
                    activeOpacity={0.9} 
                    onPress={() => item.path && router.push(item.path)}
                    style={[
                      styles.eliteBentoTile, 
                      item.isLogTerminal && styles.logTerminalTile,
                      group.title === 'Administrative Intelligence' && styles.fullWidthTile,
                      { backgroundColor: colors.surface, shadowColor: colors.shadow }
                    ]}
                  >
                    {item.isLogTerminal ? (
                      <View style={styles.terminalContent}>
                        <View style={styles.terminalHeader}>
                          <View style={styles.terminalDots}>
                            <View style={[styles.tDot, { backgroundColor: '#ff5f56' }]} />
                            <View style={[styles.tDot, { backgroundColor: '#ffbd2e' }]} />
                            <View style={[styles.tDot, { backgroundColor: '#27c93f' }]} />
                          </View>
                          <View style={[styles.liveTag, { backgroundColor: `${COLORS.primary}10` }]}>
                            <View style={[styles.pulseDot, { backgroundColor: COLORS.primary }]} />
                            <Text style={[styles.liveTagText, { color: COLORS.primary }]}>DEEP TRACE</Text>
                          </View>
                        </View>

                        <View style={styles.terminalBody}>
                          <Text style={[styles.terminalTitle, { color: colors.text }]}>Audit Analytics</Text>
                          <Text style={[styles.terminalDesc, { color: colors.textSecondary }]}>Person-specific forensic logs</Text>
                          
                          <View style={[styles.logPreview, { backgroundColor: colors.background }]}>
                            <Text style={styles.logLine} numberOfLines={1}>$ tail -f /var/log/sys_audit</Text>
                            <Text style={[styles.logLine, { color: COLORS.success }]} numberOfLines={1}>[OK] Node Auth Synchronized</Text>
                          </View>
                        </View>

                        <View style={styles.terminalFooter}>
                          <Text style={[styles.viewLogText, { color: COLORS.primary }]}>Open Deep Trace</Text>
                          <ArrowRight size={14} color={COLORS.primary} />
                        </View>
                      </View>
                    ) : (
                      <>
                        {item.signal && <View style={[styles.signalBloom, { backgroundColor: COLORS.primary, opacity: isDark ? 0.1 : 0.2 }]} />}

                        <View style={styles.tileHeader}>
                          <View style={[styles.iconContainer, { backgroundColor: `${item.color}10` }]}>
                            <item.icon size={22} color={item.color} />
                          </View>
                          {item.signal && (
                            <View style={styles.waveGroup}>
                              <View style={[styles.wave, { backgroundColor: item.color, opacity: 0.4 }]} />
                            </View>
                          )}
                        </View>

                        <View style={styles.tileBody}>
                          <Text style={[styles.tileTextTitle, { color: colors.text }]} numberOfLines={1}>{item.title}</Text>
                          <Text style={[styles.tileTextDesc, { color: colors.textSecondary }]} numberOfLines={1}>{item.desc}</Text>
                        </View>

                        <View style={styles.tileFooter}>
                          <View style={[styles.pillStatus, { backgroundColor: colors.background }]}>
                            <View style={[styles.pillDot, { backgroundColor: item.color }]} />
                            <Text style={[styles.pillText, { color: item.color }]}>{item.status || 'Active'}</Text>
                          </View>
                        </View>
                      </>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <TouchableOpacity activeOpacity={0.9} style={[styles.emergencyHubElite, { backgroundColor: colors.surface, shadowColor: colors.shadow, borderWidth: 1, borderColor: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)' }]}>
            <View style={styles.emergencyBackground}>
              <View style={[styles.dangerBloom, { backgroundColor: COLORS.error, opacity: isDark ? 0.12 : 0.25 }]} />
            </View>
            <View style={styles.emergencyContent}>
              <View style={[styles.emergencyIconBox, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.05)' }]}>
                <Zap size={24} color={COLORS.error} />
              </View>
              <View style={styles.emergencyInfo}>
                <Text style={[styles.emergencyTitle, { color: colors.text }]}>Platform Lockdown</Text>
                <Text style={[styles.emergencyDesc, { color: colors.textSecondary }]} numberOfLines={2}>Terminate all active mentor & student sessions</Text>
              </View>
              <ChevronRight size={24} color={colors.textSecondary} />
            </View>
          </TouchableOpacity>
        </View>
      </>
    )}

  <View style={styles.section}>
    <TouchableOpacity 
      activeOpacity={0.8}
      onPress={logout}
      style={[styles.logoutBtnFull, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)' }]}
    >
      <LogOut size={20} color={COLORS.error} />
      <Text style={[styles.logoutText, { color: COLORS.error }]}>Sever Management Link</Text>
    </TouchableOpacity>
  </View>

        <View style={{ height: 60 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 32,
    paddingBottom: 40,
  },
  profileBriefing: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 32,
    gap: 20,
  },
  briefingAvatarGroup: {
    position: 'relative',
  },
  briefingAvatar: {
    width: 64,
    height: 64,
    borderRadius: 22,
    borderWidth: 3,
  },
  briefingStatus: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
  },
  briefingInfo: {
    flex: 1,
  },
  adminEditForm: {
    width: '100%',
  },
  adminInputBox: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  adminInput: {
    fontSize: 14,
    fontWeight: '700',
    paddingVertical: 2,
  },
  adminEditActions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  adminCancelBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  adminSaveBtn: {
    flex: 1.5,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modifyLink: {
    marginTop: 8,
  },
  briefingName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  microLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
    marginBottom: 2,
  },
  roleLabel: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  roleLabelText: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
  logisticsCard: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  logisticsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 16,
  },
  logisticsIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logisticsTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  logisticsDesc: {
    fontSize: 11,
    marginTop: 2,
    fontWeight: '500',
  },
  logisticsDivider: {
    height: 1,
    marginHorizontal: 12,
    opacity: 0.3,
  },
  statusPillSmall: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.03)',
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  logoutBtnFull: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    borderRadius: 20,
    gap: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  heroWrapper: {
    marginHorizontal: 24,
    height: 200,
    borderRadius: 32,
    overflow: 'hidden',
    marginBottom: 32,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 8,
  },
  heroBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  heroBloom: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    opacity: 0.25,
  },
  heroBloomSmall: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  heroGlass: {
    ...StyleSheet.absoluteFillObject,
    padding: 24,
    justifyContent: 'space-between',
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600',
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  liveText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  healthGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 20,
  },
  healthMetric: {
    alignItems: 'center',
    flex: 1,
  },
  metricValue: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 4,
  },
  metricLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  healthDivider: {
    width: 1,
    height: 20,
  },
  settingsGrid: {
    paddingHorizontal: 24,
  },
  groupContainer: {
    marginBottom: 32,
  },
  groupLabel: {
    fontSize: 14,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 20,
    marginLeft: 4,
  },
  tileRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  tileColumn: {
    flexDirection: 'column',
    flexWrap: 'nowrap',
  },
  eliteBentoTile: {
    width: (width - 48 - 16) / 2,
    borderRadius: 28,
    padding: 20,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  fullWidthTile: {
    width: '100%',
  },
  signalBloom: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  tileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  waveGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wave: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  tileBody: {
    marginBottom: 16,
  },
  tileTextTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  tileTextDesc: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.2,
  },
  tileFooter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pillStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  pillText: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  emergencyHubElite: {
    borderRadius: 30,
    padding: 24,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 8,
  },
  emergencyBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  dangerBloom: {
    position: 'absolute',
    bottom: -60,
    left: -60,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'white',
    opacity: 0.08,
  },
  emergencyContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  emergencyIconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emergencyInfo: {
    flex: 1,
  },
  emergencyTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  emergencyDesc: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 13,
    lineHeight: 18,
  },
  logTerminalTile: { padding: 16, minHeight: 180 },
  terminalContent: { flex: 1 },
  terminalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  terminalDots: { flexDirection: 'row', gap: 4 },
  tDot: { width: 6, height: 6, borderRadius: 3 },
  liveTag: { flexDirection: 'row', alignItems: 'center', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, gap: 6 },
  liveTagText: { fontSize: 9, fontWeight: '900', letterSpacing: 0.5 },
  terminalBody: { flex: 1 },
  terminalTitle: { fontSize: 15, fontWeight: 'bold' },
  terminalDesc: { fontSize: 12, marginTop: 4, marginBottom: 12 },
  logPreview: { padding: 10, borderRadius: 12, gap: 4 },
  logLine: { fontSize: 10, fontFamily: 'monospace', color: '#94a3b8' },
  terminalFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 6, marginTop: 12 },
  viewLogText: { fontSize: 12, fontWeight: 'bold' }
});
