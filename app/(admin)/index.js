import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState, useMemo } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar as CalendarIcon,
  CheckCircle,
  CheckCircle2,
  ChevronRight,
  Clock,
  Link as LinkIcon,
  Lock,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Target,
  TrendingUp,
  UserPlus,
  UserRound,
  Users,
  X
} from 'lucide-react-native';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';
import { Button, StatCardUltra, StatusBadge } from '../../src/components/UI';

const { width, height } = Dimensions.get('window');

/**
 * Mock Data
 */
const INITIAL_DEMOS = [
  { id: 'D1', parent: 'Sarah Johnson', student: 'Timmy Johnson', subject: 'Grade 8 Mathematics', tutor: 'Dr. Emily Carter', grade: 'Grade 8', scheduledAt: '2026-04-24T14:00:00Z', status: 'Scheduled', meetLink: 'https://meet.google.com/abc-defg-hij' },
  { id: 'D2', parent: 'Robert Wilson', student: 'Maya Wilson', subject: 'A-Level Physics', grade: 'Class 12', tutor: 'None Assigned', scheduledAt: null, status: 'Requested' }
];

const LARGE_TUTOR_LIST = Array.from({ length: 200 }, (_, i) => ({
  id: `T${i}`,
  name: i === 0 ? 'Dr. Emily Carter' : i === 1 ? 'Prof. Rajesh K.' : `Mentor ${i + 1}`,
  subject: ['Math', 'Physics', 'Chemistry', 'English'][i % 4]
}));

const HOURS = Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0'));
const MINUTES = ['00', '15', '30', '45'];
const PERIODS = ['AM', 'PM'];

export default function AdminDashboard() {
  const { colors, isDark } = useTheme();
  const { user } = useAuth();
  const router = useRouter();

  const [demos, setDemos] = useState(INITIAL_DEMOS);
  const [isAssignModalVisible, setIsAssignModalVisible] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showMentorSelector, setShowMentorSelector] = useState(false);
  const [mentorSearch, setMentorSearch] = useState('');
  
  const [selectedDemo, setSelectedDemo] = useState(null);
  const [assignData, setAssignData] = useState({
    tutor: null,
    date: '',
    time: { hour: '10', minute: '00', period: 'AM' },
    meetLink: ''
  });

  const filteredTutors = useMemo(() => {
    return LARGE_TUTOR_LIST.filter(t => 
      t.name.toLowerCase().includes(mentorSearch.toLowerCase()) ||
      t.subject.toLowerCase().includes(mentorSearch.toLowerCase())
    );
  }, [mentorSearch]);

  const stats = [
    { label: 'Active Classes', value: '142', icon: Activity, color: COLORS.primary, trend: '+12' },
    { label: 'Demo Inquiries', value: demos.filter(d => d.status === 'Requested').length.toString(), icon: BookOpen, color: COLORS.secondary, trend: 'New' },
    { label: 'Total Tutors', value: '85', icon: UserRound, color: COLORS.primary, trend: '+3' },
    { label: 'Revenue', value: '$12,480', icon: TrendingUp, color: COLORS.success, trend: '+18%' },
  ];

  const handleAssign = () => {
    if (!selectedDemo || !assignData.tutor || !assignData.date) return;
    
    const timeString = `${assignData.time.hour}:${assignData.time.minute} ${assignData.time.period}`;
    const updatedDemos = demos.map(d => {
      if (d.id === selectedDemo.id) {
        return {
          ...d,
          tutor: assignData.tutor.name,
          scheduledAt: `${assignData.date}T10:00:00Z`,
          customTime: timeString,
          status: 'Scheduled',
          meetLink: assignData.meetLink
        };
      }
      return d;
    });

    setDemos(updatedDemos);
    setIsAssignModalVisible(false);
    setAssignData({ tutor: null, date: '', time: { hour: '10', minute: '00', period: 'AM' }, meetLink: '' });
  };

  const renderDemoItem = (item) => (
    <View key={item.id} style={[styles.demoCardElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
      <View style={[styles.cardBloomSmall, { backgroundColor: item.status === 'Scheduled' ? COLORS.success : COLORS.primary, opacity: isDark ? 0.08 : 0.1 }]} />
      <View style={styles.demoHeader}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.demoSubject, { color: colors.text }]} numberOfLines={1}>{item.subject}</Text>
          <Text style={[styles.demoStudent, { color: colors.textSecondary }]}>{item.student} • {item.grade}</Text>
        </View>
        <StatusBadge label={item.status} type={item.status === 'Scheduled' ? 'success' : 'warning'} />
      </View>
      <View style={[styles.divider, { backgroundColor: colors.border }]} />
      <View style={styles.demoMetaRow}>
        <View style={styles.metaItem}>
          <UserRound size={14} color={COLORS.secondary} />
          <Text style={[styles.metaText, { color: item.tutor === 'None Assigned' ? COLORS.error : colors.text }]} numberOfLines={1}>{item.tutor}</Text>
        </View>
        {item.scheduledAt ? (
          <View style={styles.dateTag}>
            <Clock size={12} color={COLORS.primary} />
            <Text style={[styles.dateText, { color: colors.text }]}>
              {new Date(item.scheduledAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
              {item.customTime ? ` • ${item.customTime}` : ''}
            </Text>
          </View>
        ) : (
          <TouchableOpacity onPress={() => { setSelectedDemo(item); setIsAssignModalVisible(true); }} style={styles.assignBtnMini}>
            <UserPlus size={14} color="white" /><Text style={styles.assignBtnText}>Assign</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.statsGrid}>
          {stats.map((stat, i) => (
            <StatCardUltra key={i} {...stat} width={(width - 48 - 16) / 2} />
          ))}
        </View>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Requested Demos</Text>
              <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>Incoming student session requests</Text>
            </View>
          </View>
          <View style={styles.demoList}>{demos.map(renderDemoItem)}</View>
        </View>
        <View style={{ height: 60 }} />
      </ScrollView>

      {/* Main Assignment Modal */}
      <Modal visible={isAssignModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <TouchableOpacity activeOpacity={1} style={styles.modalBlur} onPress={() => setIsAssignModalVisible(false)} />
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Assign Global Mentor</Text>
              <TouchableOpacity onPress={() => setIsAssignModalVisible(false)}><X size={20} color={colors.textSecondary} /></TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              {/* Mentor Selection */}
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Select Mentor</Text>
                <TouchableOpacity 
                  onPress={() => setShowMentorSelector(true)}
                  style={[styles.inputPlaceholder, { backgroundColor: colors.background, borderColor: colors.border }]}
                >
                  <UserRound size={18} color={COLORS.primary} />
                  <Text style={[styles.placeholderText, { color: assignData.tutor ? colors.text : colors.textSecondary }]}>
                    {assignData.tutor ? `${assignData.tutor.name}` : 'Search Mentor...'}
                  </Text>
                  <ChevronRight size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>

              {/* Date & Visual Time Picker Row */}
              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Date</Text>
                  <TouchableOpacity onPress={() => setShowCalendar(true)} style={[styles.inputPlaceholder, { backgroundColor: colors.background, borderColor: colors.border }]}>
                    <CalendarIcon size={16} color={COLORS.primary} />
                    <Text style={[styles.placeholderText, { color: assignData.date ? colors.text : colors.textSecondary, fontSize: 13 }]}>
                      {assignData.date || 'Pick Date'}
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Time</Text>
                  <TouchableOpacity onPress={() => setShowTimePicker(true)} style={[styles.inputPlaceholder, { backgroundColor: colors.background, borderColor: colors.border }]}>
                    <Clock size={16} color={COLORS.primary} />
                    <Text style={[styles.placeholderText, { color: colors.text, fontSize: 13 }]}>
                      {`${assignData.time.hour}:${assignData.time.minute} ${assignData.time.period}`}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Virtual Meet Link</Text>
                <TextInput
                  placeholder="https://meet.google.com/..."
                  placeholderTextColor={colors.textSecondary}
                  style={[styles.input, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                  value={assignData.meetLink}
                  onChangeText={(t) => setAssignData({...assignData, meetLink: t})}
                />
              </View>

              <Button title="Confirm Assignment" onPress={handleAssign} disabled={!assignData.tutor || !assignData.date} />
            </View>
          </View>
        </View>

        {/* Visual Time Picker Modal */}
        <Modal visible={showTimePicker} transparent animationType="fade">
          <View style={styles.selectorOverlay}>
            <View style={[styles.timePickerContent, { backgroundColor: colors.surface }]}>
              <Text style={[styles.selectorTitle, { color: colors.text, marginBottom: 20 }]}>Select Session Time</Text>
              
              <View style={styles.timeSelectorRow}>
                {/* Hours */}
                <View style={styles.timeColumn}>
                  <Text style={styles.columnLabel}>Hour</Text>
                  <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false} style={{ height: 150 }}>
                    {HOURS.map(h => (
                      <TouchableOpacity key={h} onPress={() => setAssignData({...assignData, time: {...assignData.time, hour: h}})} style={[styles.timeItem, assignData.time.hour === h && { backgroundColor: COLORS.primary + '20' }]}>
                        <Text style={[styles.timeText, { color: colors.text }, assignData.time.hour === h && { color: COLORS.primary, fontWeight: 'bold' }]}>{h}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>

                {/* Minutes */}
                <View style={styles.timeColumn}>
                  <Text style={styles.columnLabel}>Min</Text>
                  <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false} style={{ height: 150 }}>
                    {MINUTES.map(m => (
                      <TouchableOpacity key={m} onPress={() => setAssignData({...assignData, time: {...assignData.time, minute: m}})} style={[styles.timeItem, assignData.time.minute === m && { backgroundColor: COLORS.primary + '20' }]}>
                        <Text style={[styles.timeText, { color: colors.text }, assignData.time.minute === m && { color: COLORS.primary, fontWeight: 'bold' }]}>{m}</Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>

                {/* AM/PM */}
                <View style={styles.timeColumn}>
                  <Text style={styles.columnLabel}>Period</Text>
                  <View style={{ gap: 10 }}>
                    {PERIODS.map(p => (
                      <TouchableOpacity key={p} onPress={() => setAssignData({...assignData, time: {...assignData.time, period: p}})} style={[styles.timeItem, assignData.time.period === p && { backgroundColor: COLORS.primary + '20' }]}>
                        <Text style={[styles.timeText, { color: colors.text }, assignData.time.period === p && { color: COLORS.primary, fontWeight: 'bold' }]}>{p}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              </View>

              <TouchableOpacity style={[styles.setBtn, { backgroundColor: COLORS.primary }]} onPress={() => setShowTimePicker(false)}>
                <Text style={styles.setBtnText}>Set Time</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* Mentor Selector Modal */}
        <Modal visible={showMentorSelector} transparent animationType="fade">
          <View style={styles.selectorOverlay}>
            <View style={[styles.selectorContent, { backgroundColor: colors.surface }]}>
              <View style={styles.selectorHeader}>
                <Text style={[styles.selectorTitle, { color: colors.text }]}>Select Mentor</Text>
                <TouchableOpacity onPress={() => setShowMentorSelector(false)}><X size={20} color={colors.textSecondary} /></TouchableOpacity>
              </View>
              <View style={[styles.searchBar, { backgroundColor: colors.background }]}>
                <Search size={18} color={colors.textSecondary} />
                <TextInput placeholder="Search..." placeholderTextColor={colors.textSecondary} style={[styles.searchInput, { color: colors.text }]} value={mentorSearch} onChangeText={setMentorSearch} />
              </View>
              <FlatList
                data={filteredTutors}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                  <TouchableOpacity onPress={() => { setAssignData({...assignData, tutor: item}); setShowMentorSelector(false); }} style={[styles.mentorItem, { borderBottomColor: colors.border }]}>
                    <View style={styles.mentorAvatar}><Text style={styles.avatarText}>{item.name[0]}</Text></View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.mentorName, { color: colors.text }]}>{item.name}</Text>
                      <Text style={[styles.mentorSubject, { color: colors.textSecondary }]}>{item.subject}</Text>
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </Modal>

        {/* Calendar Modal */}
        <Modal visible={showCalendar} transparent animationType="fade">
          <View style={styles.calendarOverlay}>
            <View style={[styles.calendarContent, { backgroundColor: colors.surface }]}>
              <Calendar theme={{ calendarBackground: colors.surface, textSectionTitleColor: colors.textSecondary, selectedDayBackgroundColor: COLORS.primary, selectedDayTextColor: '#ffffff', todayTextColor: COLORS.primary, dayTextColor: colors.text, arrowColor: COLORS.primary, monthTextColor: colors.text }} onDayPress={(day) => { setAssignData({...assignData, date: day.dateString}); setShowCalendar(false); }} />
              <TouchableOpacity style={styles.calendarCloseBtn} onPress={() => setShowCalendar(false)}><Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Cancel</Text></TouchableOpacity>
            </View>
          </View>
        </Modal>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingTop: 32 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 24, gap: 16, marginBottom: 32 },
  section: { paddingHorizontal: 24, marginBottom: 32 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', letterSpacing: -0.5 },
  sectionSubtitle: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  demoList: { gap: 16 },
  demoCardElite: { borderRadius: 24, padding: 20, overflow: 'hidden', position: 'relative', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 15, elevation: 3 },
  cardBloomSmall: { position: 'absolute', top: -40, right: -40, width: 100, height: 100, borderRadius: 50 },
  demoHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 16 },
  demoSubject: { fontSize: 16, fontWeight: 'bold', letterSpacing: -0.3 },
  demoStudent: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  divider: { height: 1, width: '100%', marginBottom: 16, opacity: 0.5 },
  demoMetaRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  metaText: { fontSize: 13, fontWeight: '700' },
  dateTag: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, backgroundColor: 'rgba(0,0,0,0.03)' },
  dateText: { fontSize: 11, fontWeight: '800' },
  assignBtnMini: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: COLORS.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  assignBtnText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalBlur: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  modalContent: { borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, paddingBottom: 40 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  modalBody: { gap: 20 },
  inputGroup: { gap: 8 },
  inputLabel: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', marginLeft: 4, letterSpacing: 0.5 },
  input: { height: 52, borderRadius: 14, borderWidth: 1, paddingHorizontal: 16, fontSize: 14, fontWeight: '600' },
  inputPlaceholder: { height: 52, borderRadius: 14, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 12 },
  placeholderText: { fontSize: 14, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 12 },
  selectorOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  selectorContent: { borderRadius: 24, padding: 20, height: height * 0.7 },
  selectorHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  selectorTitle: { fontSize: 18, fontWeight: 'bold' },
  searchBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, borderRadius: 14, marginBottom: 20, height: 48 },
  searchInput: { flex: 1, marginLeft: 12, fontSize: 14, fontWeight: '600' },
  mentorItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, gap: 16 },
  mentorAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.primaryLight, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: COLORS.primary, fontWeight: 'bold', fontSize: 16 },
  mentorName: { fontSize: 15, fontWeight: 'bold' },
  mentorSubject: { fontSize: 12, marginTop: 2 },
  timePickerContent: { borderRadius: 32, padding: 24, alignItems: 'center' },
  timeSelectorRow: { flexDirection: 'row', gap: 20, justifyContent: 'center', width: '100%' },
  timeColumn: { alignItems: 'center', width: 60 },
  columnLabel: { fontSize: 10, fontWeight: '800', textTransform: 'uppercase', marginBottom: 10, color: COLORS.primary },
  timeItem: { width: '100%', paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  timeText: { fontSize: 18, fontWeight: '600' },
  setBtn: { marginTop: 30, width: '100%', height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  setBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  calendarOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  calendarContent: { borderRadius: 24, padding: 16 },
  calendarCloseBtn: { alignSelf: 'center', marginTop: 16, padding: 10 }
});
