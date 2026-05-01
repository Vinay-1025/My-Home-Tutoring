import { useRouter } from 'expo-router';
import {
  Activity,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Filter,
  Lock,
  Shield,
  UserRound,
  Users,
  X
} from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { MonthYearPicker } from '../../src/components/MonthYearPicker';
import { StatusBadge } from '../../src/components/UI';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const MOCK_USERS = [
  { id: 'tu1', name: 'Dr. Emily Carter', role: 'Tutor', avatar: 'EC' },
  { id: 'tu2', name: 'Prof. Marcus V.', role: 'Tutor', avatar: 'MV' },
  { id: 'pa1', name: 'Sarah Johnson', role: 'Parent', avatar: 'SJ' },
  { id: 'st1', name: 'Timmy Johnson', role: 'Student', avatar: 'TJ' },
];

const MOCK_LOGS = [
  {
    id: 'l1', type: 'security', event: '2FA Authentication', time: '10:24 AM',
    desc: 'Successful login via verified device.', status: 'secure',
    behavior: 'The user successfully completed a multi-factor authentication handshake from a recognized biometric node. System granted full administrative clearance.',
    impact: 'High'
  },
  {
    id: 'l2', type: 'academic', event: 'Class Report Finalized', time: '11:15 AM',
    desc: 'Uploaded monthly progress for Grade 8 Math.', status: 'success',
    behavior: 'Processed and committed academic data for 25 students. This action triggered a notification sequence to parent dashboards.',
    impact: 'Medium'
  },
  {
    id: 'l3', type: 'system', event: 'Settings Modified', time: '01:42 PM',
    desc: 'Updated preference for automatic rescheduling.', status: 'warning',
    behavior: 'User adjusted the global scheduling threshold from 24h to 12h. This may cause synchronization delays for international tutors.',
    impact: 'Medium'
  },
  {
    id: 'l4', type: 'academic', event: 'Session Started', time: '04:00 PM',
    desc: 'Live chemistry session initialized.', status: 'success',
    behavior: 'Initialized a real-time virtual classroom node. Currently streaming high-bandwidth interactive content.',
    impact: 'Low'
  },
];

export default function UserAuditLogs() {
  const { colors, isDark } = useTheme();
  const router = useRouter();

  const [selectedUser, setSelectedUser] = useState(MOCK_USERS[0]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [analyzingItem, setAnalyzingItem] = useState(null);
  const [analysisProgress, setAnalysisProgress] = useState(0);

  const flatListRef = useRef(null);

  // Dynamic Date Generation for Navigator
  const generateDates = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const datesArray = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(year, month, i);
      datesArray.push({
        day: dayNames[dateObj.getDay()],
        date: i
      });
    }
    return datesArray;
  };

  const [dates, setDates] = useState(generateDates(viewDate));

  const onMonthYearSelect = (month, year) => {
    setViewDate(new Date(year, month, 1));
    setIsCalendarOpen(false);
  };

  useEffect(() => {
    setDates(generateDates(viewDate));
    const realToday = new Date();
    const isCurrentMonth = realToday.getMonth() === viewDate.getMonth() && realToday.getFullYear() === viewDate.getFullYear();
    if (isCurrentMonth && flatListRef.current) {
      const todayIndex = dates.findIndex(d => d.date === realToday.getDate());
      if (todayIndex !== -1) {
        setTimeout(() => {
          flatListRef.current.scrollToIndex({
            index: todayIndex,
            animated: true,
            viewPosition: 0.5
          });
        }, 500);
      }
    }
  }, [viewDate]);

  const filteredUsers = MOCK_USERS.filter(u =>
    activeCategory === 'All' || u.role === activeCategory
  );

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const handleAnalysis = (item) => {
    setAnalyzingItem(item);
    setAnalysisProgress(0);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 0.1;
      setAnalysisProgress(progress);
      if (progress >= 1) {
        clearInterval(interval);
      }
    }, 100);
  };

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true
    }).start();
  }, [selectedUser, selectedDate]);

  const renderUserItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => setSelectedUser(item)}
      style={[
        styles.userCard,
        {
          backgroundColor: selectedUser?.id === item.id ? (isDark ? COLORS.primary : '#eff6ff') : colors.surface,
          borderColor: selectedUser?.id === item.id ? COLORS.primary : 'transparent'
        }
      ]}
    >
      <View style={[styles.avatar, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)' }]}>
        <Text style={[styles.avatarText, { color: selectedUser?.id === item.id ? (isDark ? 'white' : COLORS.primary) : colors.text }]}>{item.avatar}</Text>
      </View>
      <View style={styles.userMeta}>
        <Text style={[styles.userName, { color: selectedUser?.id === item.id ? (isDark ? 'white' : COLORS.primary) : colors.text }]} numberOfLines={1}>{item.name}</Text>
        <Text style={[styles.userRole, { color: selectedUser?.id === item.id ? (isDark ? 'rgba(255,255,255,0.7)' : COLORS.primary) : colors.textSecondary }]}>{item.role}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderLogItem = ({ item, index }) => (
    <Animated.View
      style={[
        styles.timelineItem,
        {
          opacity: fadeAnim,
          transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20 * (index + 1), 0] }) }]
        }
      ]}
    >
      {/* Timeline Visual Track */}
      <View style={styles.timelineTrack}>
        <View style={[styles.timelineNode, { backgroundColor: item.type === 'security' ? COLORS.error : item.type === 'academic' ? COLORS.success : COLORS.primary }]}>
          {item.type === 'security' ? <Lock size={14} color="white" /> :
            item.type === 'academic' ? <BookOpen size={14} color="white" /> :
              <Activity size={14} color="white" />}
        </View>
        {index !== MOCK_LOGS.length - 1 && <View style={[styles.timelineLine, { backgroundColor: colors.border }]} />}
      </View>

      {/* Timeline Content Context */}
      <View style={styles.timelineContent}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => handleAnalysis(item)}
          style={styles.logInteractiveArea}
        >
          <View style={styles.logHeader}>
            <Text style={[styles.logEvent, { color: colors.text }]} numberOfLines={1}>{item.event}</Text>
            <StatusBadge label={item.status} type={item.status === 'secure' || item.status === 'success' ? 'success' : 'warning'} />
          </View>

          <Text style={[styles.logDesc, { color: colors.textSecondary }]} numberOfLines={1}>{item.desc}</Text>

          <View style={styles.logFooter}>
            <View style={styles.logTimeContainer}>
              <Clock size={12} color={colors.textSecondary} />
              <Text style={[styles.logTime, { color: colors.textSecondary }]}>{item.time}</Text>
            </View>
            <View style={styles.actionPrompt}>
              <Text style={[styles.actionPromptText, { color: COLORS.primary }]}>Run Analysis</Text>
              <ChevronRight size={16} color={COLORS.primary} style={styles.chevronIcon} />
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      {/* Elite Date Header */}
      <View style={[styles.eliteHeaderContainer, { backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.7)' }]}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <TouchableOpacity 
              onPress={() => router.push('/(admin)/settings')} 
              style={[styles.backBtn, { backgroundColor: colors.surface }]}
            >
              <ChevronLeft size={24} color={colors.text} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setIsCalendarOpen(true)}
              style={styles.headerRightHub}
            >
              <View style={styles.titleRow}>
                <Text style={[styles.monthTitle, { color: colors.text }]}>
                  {viewDate.toLocaleString('default', { month: 'long' })} {viewDate.getFullYear()}
                </Text>
                <ChevronDown size={18} color={COLORS.primary} style={{ marginLeft: 6 }} />
              </View>
              <Text style={[styles.headerSubtitle, { color: COLORS.primary }]}>Audit Intelligence</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            ref={flatListRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={dates}
            keyExtractor={item => `dt-${item.date}`}
            contentContainerStyle={styles.calendarStrip}
            getItemLayout={(data, index) => ({
              length: 62,
              offset: 62 * index,
              index,
            })}
            onScrollToIndexFailed={(info) => {
              const wait = new Promise(resolve => setTimeout(resolve, 500));
              wait.then(() => {
                flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
              });
            }}
            renderItem={({ item }) => {
              const isToday = item.date === new Date().getDate() &&
                viewDate.getMonth() === new Date().getMonth() &&
                viewDate.getFullYear() === new Date().getFullYear();
              const isSelected = selectedDate === item.date;

              return (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setSelectedDate(item.date)}
                  style={[
                    styles.dateTileElite,
                    {
                      backgroundColor: isSelected ? COLORS.primary : (isDark ? 'rgba(255, 255, 255, 0.05)' : colors.surface),
                      borderColor: isSelected || isToday ? COLORS.primary : colors.border
                    }
                  ]}
                >
                  <Text style={[styles.dayLabel, { color: isSelected ? 'white' : COLORS.primary }]}>{item.day}</Text>
                  <Text style={[styles.dateNumber, { color: isSelected ? 'white' : colors.text }]}>{item.date}</Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* User Selection Strip */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Identify Target User</Text>
            <TouchableOpacity onPress={() => setIsFilterModalOpen(true)} style={styles.filterBtn}>
              <Filter size={16} color={COLORS.primary} />
              <Text style={styles.filterText}>{activeCategory === 'All' ? 'Filter' : activeCategory}</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={filteredUsers}
            renderItem={renderUserItem}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.userList}
          />
        </View>


        {/* Audit Feed */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Activity sequences</Text>
            <View style={styles.logStatsContainer}>
              <Text style={[styles.logCount, { color: colors.textSecondary }]}>{MOCK_LOGS.length} Logs</Text>
              <TouchableOpacity style={[styles.downloadMini, { backgroundColor: isDark ? 'rgba(59, 130, 246, 0)' : '#ffffff09' }]}>
                <Download size={14} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
          </View>

          <FlatList
            data={MOCK_LOGS}
            renderItem={renderLogItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            contentContainerStyle={{ gap: 0 }}
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Role Filter Modal */}
      <Modal
        visible={isFilterModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsFilterModalOpen(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity activeOpacity={1} style={styles.modalBlur} onPress={() => setIsFilterModalOpen(false)} />
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Audit Target Role</Text>
              <TouchableOpacity onPress={() => setIsFilterModalOpen(false)}>
                <X size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.filterOptionsGrid}>
              {['All', 'Tutor', 'Student', 'Parent'].map((role) => (
                <TouchableOpacity
                  key={role}
                  onPress={() => {
                    setActiveCategory(role);
                    setIsFilterModalOpen(false);
                  }}
                  style={[
                    styles.filterOptionTile,
                    {
                      backgroundColor: colors.background,
                      borderColor: activeCategory === role ? COLORS.primary : colors.border
                    }
                  ]}
                >
                  <View style={[styles.filterIconCircle, { backgroundColor: activeCategory === role ? COLORS.primary : 'rgba(0,0,0,0.05)' }]}>
                    {role === 'All' ? <Users size={20} color={activeCategory === role ? 'white' : colors.text} /> :
                      role === 'Tutor' ? <Shield size={20} color={activeCategory === role ? 'white' : colors.text} /> :
                        <UserRound size={20} color={activeCategory === role ? 'white' : colors.text} />}
                  </View>
                  <Text style={[styles.filterOptionText, { color: colors.text }]}>{role}</Text>
                  {activeCategory === role && <StatusBadge label="Active" type="success" />}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      <MonthYearPicker
        visible={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
        currentDate={viewDate}
        onSelect={onMonthYearSelect}
      />

      {/* Analysis Modal */}
      <Modal
        visible={!!analyzingItem}
        transparent
        animationType="fade"
        onRequestClose={() => setAnalyzingItem(null)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity activeOpacity={1} style={styles.modalBlur} onPress={() => setAnalyzingItem(null)} />
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={[styles.modalBloom, { backgroundColor: COLORS.primary, opacity: 0.1 }]} />

            <View style={styles.modalHeader}>
              <View>
                <Text style={[styles.modalTitle, { color: colors.text }]}>Intelligence Report</Text>
                <Text style={[styles.modalSubtitle, { color: colors.textSecondary }]}>{analyzingItem?.event}</Text>
              </View>
              <TouchableOpacity onPress={() => setAnalyzingItem(null)}>
                <X size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={{ minHeight: 300 }}>
              {analysisProgress < 1 ? (
                <View style={styles.analyzingState}>
                  <ActivityIndicator size="large" color={COLORS.primary} />
                  <Text style={[styles.analyzingText, { color: colors.text }]}>Synchronizing Audit Nodes...</Text>
                  <View style={[styles.progressBarBg, { backgroundColor: colors.background }]}>
                    <View style={[styles.progressBarFill, { width: `${analysisProgress * 100}%`, backgroundColor: COLORS.primary }]} />
                  </View>
                </View>
              ) : (
                <View style={{ gap: 16 }}>
                  <View style={styles.behaviorCard}>
                    <View style={styles.behaviorHeader}>
                      <UserRound size={18} color={COLORS.primary} />
                      <Text style={[styles.behaviorTitle, { color: colors.text }]}>Action Summary</Text>
                      <StatusBadge label={`${analyzingItem?.impact} Impact`} type={analyzingItem?.impact === 'High' ? 'error' : analyzingItem?.impact === 'Medium' ? 'warning' : 'success'} />
                    </View>
                    <Text style={[styles.behaviorText, { color: colors.text }]}>{analyzingItem?.behavior}</Text>
                  </View>

                  <View style={styles.techDataGrid}>
                    <View style={styles.techDataItem}>
                      <Text style={[styles.techLabel, { color: colors.textSecondary }]}>SOURCE IP</Text>
                      <Text style={[styles.techValue, { color: colors.text }]}>192.x.x.104</Text>
                    </View>
                    <View style={styles.techDataItem}>
                      <Text style={[styles.techLabel, { color: colors.textSecondary }]}>NODE ID</Text>
                      <Text style={[styles.techValue, { color: colors.text }]}>PLT-42a</Text>
                    </View>
                  </View>

                  <TouchableOpacity style={[styles.confirmBtn, { backgroundColor: COLORS.primary }]} onPress={() => setAnalyzingItem(null)}>
                    <Text style={styles.confirmBtnText}>Close Report</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  eliteHeaderContainer: { paddingTop: 15, paddingBottom: 24 },
  headerContent: { paddingHorizontal: 0 },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, marginBottom: 20 },
  headerRightHub: { alignItems: 'flex-end' },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  monthTitle: { fontSize: 18, fontWeight: 'bold' },
  calendarStrip: { paddingHorizontal: 24, gap: 12 },
  dateTileElite: { width: 50, height: 65, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  dayLabel: { fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 },
  dateNumber: { fontSize: 16, fontWeight: 'bold' },

  headerTitleContainer: { flex: 1 },
  title: { fontSize: 22, fontWeight: 'bold', letterSpacing: -0.5 },
  subtitle: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 },
  backBtn: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionBtn: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  scrollContent: { paddingTop: 20 },
  section: { marginHorizontal: 24, marginBottom: 32 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionLabel: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  filterBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  filterText: { fontSize: 13, fontWeight: 'bold', color: COLORS.primary },
  logStatsContainer: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  logCount: { fontSize: 12, fontWeight: '600' },
  downloadMini: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  userList: { gap: 12 },
  userCard: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 20, borderWidth: 1, width: 180, gap: 12 },
  avatar: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 14, fontWeight: 'bold' },
  userMeta: { flex: 1 },
  userName: { fontSize: 14, fontWeight: 'bold' },
  userRole: { fontSize: 11, fontWeight: '600', marginTop: 2 },
  calendarTrigger: { flexDirection: 'row', alignItems: 'center', padding: 20, borderRadius: 24, borderWidth: 1, gap: 16 },
  dateText: { fontSize: 16, fontWeight: 'bold' },
  dateSub: { fontSize: 12, marginTop: 2 },

  timelineItem: { flexDirection: 'row', paddingHorizontal: 24, minHeight: 110 },
  timelineTrack: { alignItems: 'center', width: 32, marginRight: 16 },
  timelineNode: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', zIndex: 2, borderWidth: 2, borderColor: 'rgba(255,255,255,0.1)', backgroundColor: 'white' },
  timelineLine: { width: 2, position: 'absolute', top: 32, bottom: -15, backgroundColor: 'rgba(0,0,0,0.15)', left: 15, zIndex: 1 },
  timelineContent: { flex: 1, paddingTop: 4, paddingBottom: 24 },

  logInteractiveArea: { paddingRight: 8 },
  logHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  logEvent: { fontSize: 16, fontWeight: 'bold' },
  logDesc: { fontSize: 13, lineHeight: 18 },
  logFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 12, gap: 8 },
  logTimeContainer: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logTime: { fontSize: 12, fontWeight: '600' },
  actionPrompt: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionPromptText: { fontSize: 12, fontWeight: 'bold' },
  chevronIcon: { marginLeft: 0 },

  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalBlur: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { width: '100%', padding: 24, borderTopLeftRadius: 32, borderTopRightRadius: 32, overflow: 'hidden' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  filterOptionsGrid: { gap: 12, marginBottom: 12 },
  filterOptionTile: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 20, borderWidth: 1, gap: 16 },
  filterIconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  filterOptionText: { flex: 1, fontSize: 16, fontWeight: 'bold' },

  calendarMock: { paddingVertical: 10 },
  datesRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dateCircle: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  dateCircleText: { fontSize: 14, fontWeight: 'bold' },
  confirmBtn: { height: 56, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  confirmBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' },

  analyzingState: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40, gap: 16 },
  analyzingText: { fontSize: 16, fontWeight: 'bold' },
  progressBarBg: { width: '100%', height: 8, borderRadius: 4, marginTop: 8, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },
  behaviorCard: { padding: 20, borderRadius: 24, borderWidth: 1, gap: 12 },
  behaviorHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  behaviorTitle: { flex: 1, fontSize: 15, fontWeight: 'bold' },
  behaviorText: { fontSize: 14, lineHeight: 22, fontWeight: '500' },
  techDataGrid: { flexDirection: 'row', gap: 12 },
  techDataItem: { flex: 1, padding: 12 },
  techLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  techValue: { fontSize: 13, fontWeight: 'bold', marginTop: 2 },
  modalBloom: { position: 'absolute', top: -50, right: -50, width: 150, height: 150, borderRadius: 75 }
});
