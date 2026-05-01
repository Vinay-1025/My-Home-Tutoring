import { LinearGradient } from 'expo-linear-gradient';
import { 
  Calendar as CalendarIcon, 
  ChevronRight, 
  Clock, 
  Link as LinkIcon,
  Users, 
  UserRound,
  X,
  AlertCircle
} from 'lucide-react-native';
import { useState } from 'react';
import { Dimensions, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Button, Card, Input, StatCard, StatusBadge } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { COLORS } from '../../src/theme/constants';
import { useTheme } from '../../src/context/ThemeContext';

const { width } = Dimensions.get('window');

/**
 * Mock Data for Scheduled Demos (Synced with Admin)
 */
const MOCK_SCHEDULED_DEMOS = [
  {
    id: 'D1',
    student: 'Timmy Johnson',
    grade: 'Grade 8',
    subject: 'Grade 8 Mathematics',
    parent: 'Sarah Johnson',
    time: '24 Apr, 02:00 PM',
    status: 'Scheduled',
    meetLink: 'https://meet.google.com/abc-defg-hij'
  }
];

const UPCOMING_CLASSES = [
  { id: 'C1', student: 'Maya Wilson', grade: 'Class 12', subject: 'A-Level Physics', time: 'Tomorrow, 4:00 PM', status: 'Confirmed' },
  { id: 'C2', student: 'Arjun Sharma', grade: 'JEE Prep', subject: 'JEE Chemistry', time: 'Wed, 10:00 AM', status: 'Pending' }
];

export default function TutorDashboard() {
  const { user } = useAuth();
  const { colors, isDark } = useTheme();

  // Action Modal State
  const [isActionModalVisible, setIsActionModalVisible] = useState(false);
  const [actionType, setActionType] = useState(''); // 'reschedule' or 'cancel'
  const [selectedSessionId, setSelectedSessionId] = useState(null);
  const [actionData, setActionData] = useState({ date: '', time: '', reason: '' });

  const stats = [
    { label: 'Assigned', value: '6', icon: Users, color: COLORS.primary, trend: 'Tuitions' },
    { label: 'Upcoming', value: (MOCK_SCHEDULED_DEMOS.length + UPCOMING_CLASSES.length).toString(), icon: Clock, color: COLORS.warning, trend: 'Classes' },
  ];

  const handleAction = (id, type) => {
    setSelectedSessionId(id);
    setActionType(type);
    setIsActionModalVisible(true);
  };

  const confirmAction = () => {
    setIsActionModalVisible(false);
    setActionData({ date: '', time: '', reason: '' });
  };

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Bento Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} style={styles.statCardFixed} />
          ))}
        </View>

        {/* Scheduled Demos Section */}
        {MOCK_SCHEDULED_DEMOS.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Your Scheduled Demos</Text>
              <StatusBadge label="Priority" type="warning" />
            </View>

            {MOCK_SCHEDULED_DEMOS.map((demo) => (
              <View key={demo.id} style={[styles.demoCard, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
                <View style={[styles.demoBloom, { backgroundColor: COLORS.warning }]} />
                <View style={styles.demoHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.demoSubject, { color: colors.text }]}>{demo.subject}</Text>
                    <Text style={[styles.demoStudent, { color: colors.textSecondary }]}>{demo.student} • {demo.grade}</Text>
                  </View>
                  <StatusBadge label={demo.status} type="success" />
                </View>
                
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
                
                <View style={styles.demoMetaRow}>
                  <View style={styles.metaItem}>
                    <Clock size={14} color={COLORS.primary} />
                    <Text style={[styles.metaValue, { color: colors.text }]}>{demo.time}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <UserRound size={14} color={COLORS.secondary} />
                    <Text style={[styles.metaValue, { color: colors.text }]}>Parent: {demo.parent}</Text>
                  </View>
                </View>

                {demo.meetLink && (
                  <TouchableOpacity style={[styles.meetBtn, { backgroundColor: COLORS.secondary }]}>
                    <LinkIcon size={16} color="white" />
                    <Text style={styles.meetBtnText}>Join Virtual Room</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Upcoming Classes Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Upcoming Regular Classes</Text>
            <StatusBadge label="Management" type="primary" />
          </View>

          {UPCOMING_CLASSES.map((session) => (
            <View key={session.id} style={[styles.classCard, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
              <View style={styles.classHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.classSubject, { color: colors.text }]}>{session.subject}</Text>
                  <Text style={[styles.classStudent, { color: colors.textSecondary }]}>{session.student} • {session.grade}</Text>
                </View>
                <StatusBadge label={session.status} type={session.status === 'Confirmed' ? 'success' : 'warning'} />
              </View>

              <View style={[styles.divider, { backgroundColor: colors.border }]} />

              <View style={styles.classMeta}>
                <Clock size={14} color={COLORS.primary} />
                <Text style={[styles.metaValue, { color: colors.text }]}>{session.time}</Text>
              </View>

              <View style={styles.actionRow}>
                <TouchableOpacity 
                  onPress={() => handleAction(session.id, 'reschedule')}
                  style={[styles.actionBtn, { borderColor: COLORS.primary, borderWidth: 1 }]}
                >
                  <CalendarIcon size={14} color={COLORS.primary} />
                  <Text style={[styles.actionBtnText, { color: COLORS.primary }]}>Reschedule</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => handleAction(session.id, 'cancel')}
                  style={[styles.actionBtn, { backgroundColor: COLORS.error + '10' }]}
                >
                  <X size={14} color={COLORS.error} />
                  <Text style={[styles.actionBtnText, { color: COLORS.error }]}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>

      {/* Action Modal (Reschedule / Cancel) */}
      <Modal
        visible={isActionModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsActionModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity activeOpacity={1} style={styles.modalBlur} onPress={() => setIsActionModalVisible(false)} />
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={[styles.modalContent, { backgroundColor: colors.surface }]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>
                {actionType === 'reschedule' ? 'Reschedule Session' : 'Cancel Session'}
              </Text>
              <TouchableOpacity onPress={() => setIsActionModalVisible(false)}>
                <X size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalBody}>
              <View style={[styles.alertCard, { backgroundColor: actionType === 'reschedule' ? COLORS.primary + '10' : COLORS.error + '10' }]}>
                <AlertCircle size={20} color={actionType === 'reschedule' ? COLORS.primary : COLORS.error} />
                <Text style={[styles.alertText, { color: actionType === 'reschedule' ? COLORS.primary : COLORS.error }]}>
                  {actionType === 'reschedule' 
                    ? 'Changes will be sent to the Admin for approval.' 
                    : 'Cancellation requires 24h notice to avoid penalties.'}
                </Text>
              </View>

              {actionType === 'reschedule' && (
                <Input
                  label="Proposed New Time"
                  placeholder="e.g. Next Tuesday, 5:00 PM"
                  value={actionData.time}
                  onChangeText={(t) => setActionData({...actionData, time: t})}
                  containerStyle={{ marginBottom: 0 }}
                  labelStyle={styles.inputLabel}
                />
              )}

              <Input
                label="Reason / Message"
                placeholder="Provide a brief explanation..."
                multiline
                numberOfLines={3}
                value={actionData.reason}
                onChangeText={(r) => setActionData({...actionData, reason: r})}
                containerStyle={{ marginBottom: 0 }}
                labelStyle={styles.inputLabel}
                wrapperStyle={{ height: 120, alignItems: 'flex-start', paddingTop: 14, paddingBottom: 14 }}
                inputStyle={{ textAlignVertical: 'top', fontSize: 14, height: undefined }}
              />

              <Button 
                title={actionType === 'reschedule' ? 'Submit Request' : 'Confirm Cancellation'} 
                onPress={confirmAction}
                variant={actionType === 'cancel' ? 'outline' : 'primary'}
                style={[
                  { marginTop: 12 },
                  actionType === 'cancel' && { borderColor: COLORS.error }
                ]}
              />
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingTop: 24 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 24, gap: 16, marginBottom: 32 },
  statCardFixed: { width: (width - 48 - 16) / 2, flex: 0 },
  section: { paddingHorizontal: 24, marginBottom: 32 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  demoCard: { borderRadius: 24, padding: 20, overflow: 'hidden', position: 'relative', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.04, shadowRadius: 15, elevation: 3 },
  demoBloom: { position: 'absolute', top: -40, right: -40, width: 100, height: 100, borderRadius: 50, opacity: 0.05 },
  demoHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 16 },
  demoSubject: { fontSize: 16, fontWeight: 'bold' },
  demoStudent: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  divider: { height: 1, width: '100%', marginBottom: 16, opacity: 0.5 },
  demoMetaRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginBottom: 16 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  metaValue: { fontSize: 13, fontWeight: '700' },
  meetBtn: { height: 48, borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  meetBtnText: { color: 'white', fontSize: 14, fontWeight: 'bold' },
  classCard: { borderRadius: 24, padding: 20, marginBottom: 16, elevation: 2 },
  classHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  classSubject: { fontSize: 16, fontWeight: 'bold' },
  classStudent: { fontSize: 12, fontWeight: '600', marginTop: 2 },
  classMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  actionRow: { flexDirection: 'row', gap: 12 },
  actionBtn: { flex: 1, height: 44, borderRadius: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  actionBtnText: { fontSize: 13, fontWeight: 'bold' },
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalBlur: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  modalContent: { borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, paddingBottom: 40 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  modalBody: { gap: 20 },
  alertCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 14 },
  alertText: { flex: 1, fontSize: 12, fontWeight: '600' },
  inputLabel: { fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }
});
