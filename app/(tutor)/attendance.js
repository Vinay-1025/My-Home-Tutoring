import {
  Calendar as CalendarIcon,
  ChevronDown,
  Clock,
  DollarSign,
  FileText,
  History,
  Plus,
  Info
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { MonthYearPicker } from '../../src/components/MonthYearPicker';
import { Button, Card, StatusBadge } from '../../src/components/UI';
import { useTheme } from '../../src/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../src/theme/constants';

const { width } = Dimensions.get('window');

/**
 * Mock Data for Attendance Reports
 */
const MOCK_STUDENTS = [
  { id: 'S1', name: 'Timmy Johnson', subject: 'Grade 8 Math' },
  { id: 'S2', name: 'Maya Wilson', subject: 'Physics' },
  { id: 'S3', name: 'Arjun Sharma', subject: 'JEE Chemistry' }
];

const MOCK_REPORTS = [
  { 
    id: 'H1', 
    date: '2026-04-20', 
    student: 'Timmy Johnson', 
    duration: '1.5h', 
    status: 'Approved', 
    amount: '$45',
    syllabus: 'Chapter 4: Linear Equations finalized.',
    discussion: 'Student struggled with fractional coefficients but mastered the balancing method by the end of the session.'
  },
  { 
    id: 'H2', 
    date: '2026-04-18', 
    student: 'Maya Wilson', 
    duration: '2h', 
    status: 'Pending', 
    amount: '$60',
    syllabus: 'Introduction to Wave Optics.',
    discussion: 'Covered Huygens Principle; student noted confusion with double-slit interference math.'
  },
  { 
    id: 'H3', 
    date: '2026-04-15', 
    student: 'Arjun Sharma', 
    duration: '1h', 
    status: 'Approved', 
    amount: '$35',
    syllabus: 'Organic Chemistry Basics.',
    discussion: 'Nomenclature of alkanes and alkenes was discussed thoroughly.'
  },
];

export default function AttendanceScreen() {
  const { colors, isDark } = useTheme();
  const [activeMode, setActiveMode] = useState('Mark'); // Reports | Mark
  const [selectedStudents, setSelectedStudents] = useState(['S1']);
  const [selectedStatus, setSelectedStatus] = useState('Conducted');
  const [isSelectionModalVisible, setIsSelectionModalVisible] = useState(false);
  const [selectionType, setSelectionType] = useState('STUDENTS'); // STUDENTS | STATUS
  const [isDatePickerVisible, setIsDatePickerVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedReport, setSelectedReport] = useState(null);

  const toggleStudent = (id) => {
    if (selectedStudents.includes(id)) {
      if (selectedStudents.length > 1) {
        setSelectedStudents(selectedStudents.filter(sid => sid !== id));
      }
    } else {
      setSelectedStudents([...selectedStudents, id]);
    }
  };

  const renderReports = () => (
    <View style={styles.historyContainer}>
      {MOCK_REPORTS.map((item) => (
        <TouchableOpacity key={item.id} onPress={() => setSelectedReport(item)} activeOpacity={0.8}>
          <Card style={styles.historyCard}>
            <View style={styles.historyTop}>
              <View>
                <Text style={[styles.historyStudent, { color: colors.text }]}>{item.student}</Text>
                <Text style={[styles.historyDate, { color: colors.textSecondary }]}>{item.date}</Text>
              </View>
              <StatusBadge
                label={item.status}
                type={item.status === 'Approved' ? 'success' : 'warning'}
              />
            </View>
            <View style={[styles.cardDivider, { backgroundColor: colors.border }]} />
            <View style={styles.historyBottom}>
              <View style={styles.metaRow}>
                <Clock size={14} color={colors.textSecondary} />
                <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.duration}</Text>
              </View>
              <View style={styles.detailsMiniLink}>
                <Text style={{ color: COLORS.primary, fontSize: 12, fontWeight: 'bold' }}>View Report</Text>
                <Info size={12} color={COLORS.primary} />
              </View>
            </View>
          </Card>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <View style={styles.topNav}>
        <TouchableOpacity
          onPress={() => setActiveMode('Mark')}
          style={[styles.navItem, activeMode === 'Mark' && styles.activeNavItem]}
        >
          <Plus size={20} color={activeMode === 'Mark' ? COLORS.primary : colors.textSecondary} />
          <Text style={[styles.navText, { color: activeMode === 'Mark' ? colors.text : colors.textSecondary }]}>Log Session</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveMode('Reports')}
          style={[styles.navItem, activeMode === 'Reports' && styles.activeNavItem]}
        >
          <FileText size={20} color={activeMode === 'Reports' ? COLORS.primary : colors.textSecondary} />
          <Text style={[styles.navText, { color: activeMode === 'Reports' ? colors.text : colors.textSecondary }]}>Audit Reports</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {activeMode === 'Reports' && (
          <View style={[styles.actionRow, { justifyContent: 'space-between' }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Session Feedback</Text>
            <TouchableOpacity
              style={[styles.dateFilter, { borderColor: colors.border }]}
              onPress={() => setIsDatePickerVisible(true)}
            >
              <CalendarIcon size={18} color={COLORS.primary} />
              <Text style={[styles.dateFilterText, { color: colors.text }]}>
                {selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </Text>
              <ChevronDown size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>
        )}

        {activeMode === 'Mark' ? (
          <View style={styles.markSection}>
            <Card style={styles.markCard}>
              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Select Student(s)</Text>
                <TouchableOpacity 
                  onPress={() => { setSelectionType('STUDENTS'); setIsSelectionModalVisible(true); }}
                  style={[styles.pickerPlaceholder, { backgroundColor: colors.background, borderColor: colors.border }]}
                >
                  <Text style={{ color: colors.text, flex: 1 }} numberOfLines={1}>
                    {selectedStudents.map(id => MOCK_STUDENTS.find(s => s.id === id).name).join(', ')}
                  </Text>
                  <ChevronDown size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={styles.row}>
                <View style={[styles.inputGroup, { flex: 1, marginRight: 12 }]}>
                  <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Duration (Hours)</Text>
                  <TextInput
                    placeholder="e.g. 1.5"
                    placeholderTextColor={colors.textSecondary}
                    style={[styles.textInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                    keyboardType="numeric"
                  />
                </View>
                <View style={[styles.inputGroup, { flex: 1 }]}>
                  <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Status</Text>
                  <TouchableOpacity 
                    onPress={() => { setSelectionType('STATUS'); setIsSelectionModalVisible(true); }}
                    style={[styles.pickerPlaceholder, { backgroundColor: colors.background, borderColor: colors.border }]}
                  >
                    <Text style={{ color: colors.text }}>{selectedStatus}</Text>
                    <ChevronDown size={18} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Syllabus Covered</Text>
                <TextInput
                  placeholder="Identify chapters or modules finalized..."
                  placeholderTextColor={colors.textSecondary}
                  style={[styles.textInput, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Discussion Points</Text>
                <TextInput
                  placeholder="Topics discussed, challenges identified..."
                  placeholderTextColor={colors.textSecondary}
                  multiline
                  numberOfLines={3}
                  style={[styles.textArea, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                />
              </View>

              <Button
                title="Execute Attendance Log"
                onPress={() => setActiveMode('Reports')}
                style={styles.saveBtn}
              />
            </Card>
          </View>
        ) : renderReports()}
      </ScrollView>

      {/* Report Detail Modal */}
      <Modal
        visible={!!selectedReport}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedReport(null)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={StyleSheet.absoluteFill} onPress={() => setSelectedReport(null)} />
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeader}>
              <View>
                <Text style={[styles.modalTitle, { color: colors.text }]}>Academic Session Audit</Text>
                <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{selectedReport?.student} • {selectedReport?.date}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedReport(null)}>
                <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Close</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={[styles.detailSection, { borderLeftColor: COLORS.primary }]}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Syllabus Coverage</Text>
                <Text style={[styles.detailText, { color: colors.text }]}>{selectedReport?.syllabus}</Text>
              </View>

              <View style={[styles.detailSection, { borderLeftColor: COLORS.secondary }]}>
                <Text style={[styles.detailLabel, { color: colors.textSecondary }]}>Discussion & Feedback</Text>
                <Text style={[styles.detailText, { color: colors.text }]}>{selectedReport?.discussion}</Text>
              </View>

              <View style={styles.metaGridDetailed}>
                <View style={styles.detailMetaItem}>
                  <Clock size={16} color={colors.textSecondary} />
                  <Text style={[styles.detailMetaText, { color: colors.text }]}>{selectedReport?.duration} Recorded</Text>
                </View>
                <View style={styles.detailMetaItem}>
                  <DollarSign size={16} color={COLORS.success} />
                  <Text style={[styles.detailMetaText, { color: colors.text }]}>{selectedReport?.amount} Earned</Text>
                </View>
              </View>

              <View style={styles.modalFootnote}>
                <StatusBadge label={selectedReport?.status} type={selectedReport?.status === 'Approved' ? 'success' : 'warning'} />
                <Text style={{ color: colors.textSecondary, fontSize: 12, marginLeft: 12 }}>Verified Identity Asset</Text>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Selection Modal for Students/Status */}
      <Modal
        visible={isSelectionModalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setIsSelectionModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={StyleSheet.absoluteFill} 
            onPress={() => setIsSelectionModalVisible(false)} 
          />
          <View style={[styles.modalContent, { backgroundColor: colors.surface, paddingBottom: 40 }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                {selectionType === 'STUDENTS' ? 'Select Students' : 'Select Status'}
              </Text>
              <TouchableOpacity onPress={() => setIsSelectionModalVisible(false)}>
                <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Done</Text>
              </TouchableOpacity>
            </View>

            {selectionType === 'STUDENTS' ? (
              MOCK_STUDENTS.map((student) => (
                <TouchableOpacity 
                  key={student.id}
                  onPress={() => toggleStudent(student.id)}
                  style={[
                    styles.selectionItem, 
                    { borderBottomColor: colors.border },
                    selectedStudents.includes(student.id) && { backgroundColor: isDark ? 'rgba(239, 155, 17, 0.1)' : 'rgba(239, 155, 17, 0.05)' }
                  ]}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.selectionText, { color: colors.text }]}>{student.name}</Text>
                    <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{student.subject}</Text>
                  </View>
                  {selectedStudents.includes(student.id) && (
                    <View style={styles.checkCircle}>
                      <View style={[styles.checkInner, { backgroundColor: COLORS.primary }]} />
                    </View>
                  )}
                </TouchableOpacity>
              ))
            ) : (
              ['Conducted', 'Rescheduled', 'No Show', 'Cancelled'].map((status) => (
                <TouchableOpacity 
                  key={status}
                  onPress={() => { setSelectedStatus(status); setIsSelectionModalVisible(false); }}
                  style={[
                    styles.selectionItem, 
                    { borderBottomColor: colors.border },
                    selectedStatus === status && { backgroundColor: isDark ? 'rgba(239, 155, 17, 0.1)' : 'rgba(239, 155, 17, 0.05)' }
                  ]}
                >
                  <Text style={[styles.selectionText, { color: colors.text }]}>{status}</Text>
                  {selectedStatus === status && (
                    <View style={styles.checkCircle}>
                      <View style={[styles.checkInner, { backgroundColor: COLORS.primary }]} />
                    </View>
                  )}
                </TouchableOpacity>
              ))
            )}
          </View>
        </View>
      </Modal>

      <MonthYearPicker
        visible={isDatePickerVisible}
        onClose={() => setIsDatePickerVisible(false)}
        onSelect={(date) => {
          setSelectedDate(date);
          setIsDatePickerVisible(false);
        }}
        currentDate={selectedDate}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topNav: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    paddingTop: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
    gap: 20,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeNavItem: {
    borderBottomColor: COLORS.primary,
  },
  navText: {
    fontSize: 14,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 100,
  },
  qrSection: {
    alignItems: 'center',
  },
  infoBanner: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginTop: 24,
    gap: 12,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  ledgerHeader: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  ledgerStat: {
    flex: 1,
    padding: 20,
    borderRadius: 24,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  dateFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    gap: 10,
  },
  plusBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  dateFilterText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  historyCard: {
    padding: 20,
    marginBottom: 16,
  },
  historyTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  historyStudent: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 13,
    fontWeight: '600',
  },
  cardDivider: {
    height: 1,
    width: '100%',
    marginBottom: 16,
    opacity: 0.5,
  },
  historyBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 0,
    width: 60,
    height: 60,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    marginLeft: 4,
  },
  pickerPlaceholder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
  },
  textInput: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 16,
    fontWeight: '600',
  },
  textArea: {
    height: 100,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  saveBtn: {
    marginTop: 12,
    marginBottom: 24,
    height: 60,
    borderRadius: 20,
  },
  selectionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
  },
  selectionText: {
    fontSize: 16,
    fontWeight: '600',
  },
  checkCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  detailsMiniLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailSection: {
    borderLeftWidth: 3,
    paddingLeft: 16,
    marginBottom: 24,
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  detailText: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  metaGridDetailed: {
    flexDirection: 'row',
    gap: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  detailMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailMetaText: {
    fontSize: 14,
    fontWeight: '700',
  },
  modalFootnote: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  }
});
