import {
  Calendar as CalendarIcon,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Plus,
  Users,
  Video,
  X
} from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  LayoutAnimation,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { MonthYearPicker } from '../../src/components/MonthYearPicker';
import { Button, Input, StatusBadge } from '../../src/components/UI';
import { useTheme } from '../../src/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../src/theme/constants';

const { width } = Dimensions.get('window');

const PulseDot = () => {
  const animatedValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1.5,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.pulseDot,
        { transform: [{ scale: animatedValue }] }
      ]}
    />
  );
};

export default function ScheduleScreen() {
  const { colors, isDark } = useTheme();
  const [showPicker, setShowPicker] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const [expandedId, setExpandedId] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const flatListRef = useRef(null);

  const [newSession, setNewSession] = useState({
    title: '',
    student: '',
    time: '09:00 AM - 10:00 AM',
    type: 'Online'
  });

  // Dynamic Date Generation for Browsed Month
  const generateDatesForMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const datesArray = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(year, month, i);
      datesArray.push({
        day: dayNames[dateObj.getDay()],
        date: i,
        fullDate: dateObj
      });
    }
    return datesArray;
  };

  const [dates, setDates] = useState(generateDatesForMonth(viewDate));

  useEffect(() => {
    setDates(generateDatesForMonth(viewDate));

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
    } else if (flatListRef.current) {
      setTimeout(() => {
        flatListRef.current.scrollToOffset({ offset: 0, animated: true });
      }, 300);
    }
  }, [viewDate]);

  const [scheduleData, setScheduleData] = useState([
    {
      id: '1',
      title: 'Advanced Mathematics',
      student: 'Alex Johnson',
      time: '02:00 PM - 03:30 PM',
      type: 'Online',
      status: 'Live',
      date: 21,
      color: COLORS.primary,
      notes: 'Focus on integration by parts. Review last homework.',
      materials: ['Calculus Textbook', 'Notebook']
    },
    {
      id: '2',
      title: 'Physics 101',
      student: 'Maria Garcia',
      time: '04:00 PM - 05:00 PM',
      type: 'In-person',
      status: 'Upcoming',
      date: 21,
      color: COLORS.secondary,
      notes: 'Newtonian mechanics quiz prep.',
      materials: ['Formula Sheet']
    }
  ]);

  const filteredSchedule = scheduleData.filter(item => item.date === selectedDate);

  const toggleExpand = (id) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDateSelect = (date) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedDate(date);
  };

  const onMonthYearSelect = (month, year) => {
    setViewDate(new Date(year, month, 1));
    setShowPicker(false);
  };

  const handleCreateSession = () => {
    if (!newSession.title || !newSession.student) return;
    const session = {
      id: Date.now().toString(),
      ...newSession,
      status: 'Upcoming',
      date: selectedDate,
      color: COLORS.primary,
      notes: '',
      materials: []
    };
    setScheduleData([session, ...scheduleData]);
    setIsModalVisible(false);
    setNewSession({ title: '', student: '', time: '09:00 AM - 10:00 AM', type: 'Online' });
  };

  const currentMonthName = viewDate.toLocaleString('default', { month: 'long' });

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      {/* Interactive Header with Dynamic Month Generation */}
      <View style={[styles.header, { backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.7)', shadowColor: colors.shadow }]}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setShowPicker(true)}
            style={styles.headerTitleGroup}
          >
            <View style={styles.titleRow}>
              <Text style={[styles.monthTitle, { color: colors.text }]}>
                {viewDate.toLocaleString('default', { month: 'long' })} {viewDate.getFullYear()}
              </Text>
              <ChevronDown size={20} color={COLORS.primary} style={{ marginLeft: 6 }} />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.addBtnUltra, {
              backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.7)',
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
              shadowColor: colors.shadow
            }]}
            onPress={() => setIsModalVisible(true)}
            activeOpacity={0.8}
          >
            <Plus size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.headerSubtitle, { color: COLORS.primary }]}>Tutor Workload</Text>

        <FlatList
          ref={flatListRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={dates}
          keyExtractor={item => item.date.toString()}
          contentContainerStyle={styles.dateStripList}
          getItemLayout={(data, index) => ({ length: 58, offset: 58 * index, index })}
          renderItem={({ item }) => {
            const isToday = item.date === new Date().getDate() &&
              viewDate.getMonth() === new Date().getMonth() &&
              viewDate.getFullYear() === new Date().getFullYear();
            const isSelected = selectedDate === item.date;
            return (
              <TouchableOpacity
                style={[
                  styles.dateItem,
                  {
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.5)',
                    borderColor: isSelected || isToday ? COLORS.primary : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)')
                  },
                  isSelected && styles.dateItemActive
                ]}
                onPress={() => handleDateSelect(item.date)}
                activeOpacity={0.8}
              >
                <Text style={[styles.dayLabel, { color: isSelected ? 'white' : COLORS.primary }]}>{item.day}</Text>
                <Text style={[styles.dateNumber, { color: isSelected ? 'white' : colors.text }]}>{item.date}</Text>
              </TouchableOpacity>
            );
          }}
        />
        <MonthYearPicker
          visible={showPicker}
          onClose={() => setShowPicker(false)}
          currentDate={viewDate}
          onSelect={onMonthYearSelect}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        <View style={styles.timelineSection}>
          <View style={styles.agendaHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>{selectedDate === new Date().getDate() ? 'Today' : `${currentMonthName} ${selectedDate}`}'s Sessions</Text>
            <View style={styles.badgeWrapper}>
              <StatusBadge label={`${filteredSchedule.length} Slotted`} type="secondary" />
            </View>
          </View>

          {filteredSchedule.length > 0 ? (
            filteredSchedule.map((session) => (
              <TouchableOpacity
                key={session.id}
                activeOpacity={0.9}
                onPress={() => toggleExpand(session.id)}
                style={[styles.sessionCardUltra, { backgroundColor: colors.surface, shadowColor: colors.shadow }, expandedId === session.id && styles.sessionCardExpanded]}
              >
                <View style={[styles.cardBloom, { backgroundColor: session.color }]} />

                <View style={styles.cardMain}>
                  <View style={styles.timeColumn}>
                    <Text style={[styles.startTime, { color: colors.text }]}>{session.time.split(' - ')[0]}</Text>
                    <View style={styles.verticalLinkContainer}>
                      <View style={[styles.verticalLink, { backgroundColor: colors.border }]} />
                    </View>
                    <Text style={[styles.endTime, { color: colors.textSecondary }]}>{session.time.split(' - ')[1]}</Text>
                  </View>

                  <View style={styles.sessionInfo}>
                    <View style={styles.sessionHeaderRow}>
                      <View style={styles.titleRow}>
                        <Text style={[styles.sessionTitle, { color: colors.text }]} numberOfLines={1}>{session.title}</Text>
                        {session.status === 'Live' && <PulseDot />}
                      </View>
                      <View style={styles.statusBadgeWrapper}>
                        <StatusBadge
                          label={session.status}
                          type={session.status === 'Live' ? 'error' : session.status === 'Completed' ? 'success' : 'primary'}
                        />
                      </View>
                    </View>

                    <View style={styles.metaGrid}>
                      <View style={styles.metaItem}>
                        <Users size={14} color={colors.textSecondary} />
                        <Text style={[styles.metaText, { color: colors.textSecondary }]} numberOfLines={1}>{session.student}</Text>
                      </View>
                      <View style={styles.metaItem}>
                        {session.type === 'Online' ? <Video size={14} color={colors.textSecondary} /> : <MapPin size={14} color={colors.textSecondary} />}
                        <Text style={[styles.metaText, { color: colors.textSecondary }]}>{session.type}</Text>
                      </View>
                    </View>

                    {expandedId === session.id && (
                      <View style={styles.expandedContent}>
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                        <Text style={[styles.notesTitle, { color: colors.textSecondary }]}>Instructions</Text>
                        <Text style={[styles.notesText, { color: colors.text }]}>{session.notes || 'No specific instructions added.'}</Text>

                        <View style={styles.actionRowUltra}>
                          <TouchableOpacity style={[styles.secondaryActionBtn, { borderColor: colors.border, borderWidth: 1 }]}>
                            <CalendarIcon size={16} color={colors.textSecondary} />
                            <Text style={[styles.secondaryActionText, { color: colors.textSecondary }]}>Reschedule</Text>
                          </TouchableOpacity>
                          <TouchableOpacity style={[styles.secondaryActionBtn, { borderColor: COLORS.error, borderWidth: 1 }]}>
                            <X size={16} color={COLORS.error} />
                            <Text style={[styles.secondaryActionText, { color: COLORS.error }]}>Cancel Session</Text>
                          </TouchableOpacity>
                        </View>

                        <TouchableOpacity style={styles.startBtnUltra}>
                          <Text style={styles.startBtnText}>
                            {session.status === 'Live' ? 'Join Virtual room' : 'Start Session'}
                          </Text>
                          <ChevronRight size={18} color="white" />
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <CalendarIcon size={48} color={colors.textSecondary} />
              <Text style={[styles.emptyTitle, { color: colors.text }]}>Free Slot</Text>
              <Text style={[styles.emptyDesc, { color: colors.textSecondary }]}>No sessions scheduled for this date.</Text>
            </View>
          )}
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>

      {/* Add Session Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "padding"}
            style={[styles.modalContentUltra, { backgroundColor: colors.surface }]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>New Entry</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(false)} style={styles.closeBtn}>
                <X size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Input
                label="Subject Title"
                placeholder="Ex: Advanced Math"
                value={newSession.title}
                onChangeText={(t) => setNewSession({ ...newSession, title: t })}
              />

              <Input
                label="Target Student"
                placeholder="Name"
                value={newSession.student}
                onChangeText={(t) => setNewSession({ ...newSession, student: t })}
              />

              <View style={styles.modalRow}>
                <View style={styles.halfInput}>
                  <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Timing</Text>
                  <View style={[styles.pickerPlaceholder, { backgroundColor: colors.background, borderColor: colors.border }]}>
                    <Clock size={16} color={colors.textSecondary} />
                    <Text style={[styles.pickerText, { color: colors.text }]}>09:00 - 10:00</Text>
                  </View>
                </View>
                <View style={styles.halfInput}>
                  <Text style={[styles.inputLabel, { color: colors.textSecondary }]}>Modality</Text>
                  <View style={[styles.typeSwitcher, { backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f1f5f9' }]}>
                    <TouchableOpacity
                      style={[styles.typeOption, newSession.type === 'Online' && [styles.typeOptionActive, { backgroundColor: colors.surface }]]}
                      onPress={() => setNewSession({ ...newSession, type: 'Online' })}
                    >
                      <Text style={[styles.typeOptionText, { color: colors.textSecondary }, newSession.type === 'Online' && styles.typeOptionTextActive]}>Online</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[styles.typeOption, newSession.type === 'In-person' && [styles.typeOptionActive, { backgroundColor: colors.surface }]]}
                      onPress={() => setNewSession({ ...newSession, type: 'In-person' })}
                    >
                      <Text style={[styles.typeOptionText, { color: colors.textSecondary }, newSession.type === 'In-person' && styles.typeOptionTextActive]}>Visit</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <Button
                title="Create Appointment"
                onPress={handleCreateSession}
                style={styles.saveBtnUltra}
              />
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 12,
    // borderBottomLeftRadius: 32,
    // borderBottomRightRadius: 32,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
    zIndex: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  headerTitleGroup: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  monthTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 2,
    fontWeight: '600',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  addBtnUltra: {
    backgroundColor: COLORS.secondary,
    width: 35,
    height: 35,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    shadowColor: COLORS.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  dateStripList: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 12,
  },
  dateItem: {
    width: 46,
    height: 55,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 1,
  },
  dateItemActive: {
    backgroundColor: COLORS.primary,
  },
  dayLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  dayLabelActive: {
    color: 'white',
    opacity: 0.8,
  },
  dateNumber: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dateNumberActive: {
    color: 'white',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'white',
  },
  scrollContent: {
    paddingTop: 32,
  },
  timelineSection: {
    paddingHorizontal: 24,
  },
  agendaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  badgeWrapper: {
    alignItems: 'flex-end',
  },
  sessionCardUltra: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  sessionCardExpanded: {
    shadowOpacity: 0.08,
    shadowRadius: 25,
  },
  cardBloom: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.03,
  },
  cardMain: {
    flexDirection: 'row',
    gap: 16,
  },
  timeColumn: {
    alignItems: 'center',
    width: 70,
    justifyContent: 'center',
  },
  startTime: {
    fontSize: 12,
    fontWeight: '800',
  },
  endTime: {
    fontSize: 10,
    fontWeight: '600',
  },
  verticalLinkContainer: {
    height: 16,
    width: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
  },
  verticalLink: {
    width: 2,
    flex: 1,
    borderRadius: 1,
  },
  sessionInfo: {
    flex: 1,
  },
  sessionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  sessionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.error,
  },
  statusBadgeWrapper: {
    marginLeft: 8,
  },
  metaGrid: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: '50%',
  },
  metaText: {
    fontSize: 12,
    fontWeight: '500',
  },
  expandedContent: {
    marginTop: 20,
  },
  divider: {
    height: 1,
    marginBottom: 16,
  },
  notesTitle: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  notesText: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  startBtnUltra: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  startBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  actionRowUltra: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  secondaryActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 48,
    borderRadius: 12,
  },
  secondaryActionText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
  },
  emptyDesc: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContentUltra: {
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  closeBtn: {
    padding: 4,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 8,
    marginLeft: 4,
  },
  modalInput: {
    marginBottom: 20,
    borderWidth: 0,
    height: 60,
    borderRadius: 18,
  },
  modalRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  halfInput: {
    flex: 1,
  },
  pickerPlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    height: 60,
    paddingHorizontal: 18,
    borderRadius: 18,
    borderWidth: 1.5,
  },
  pickerText: {
    fontSize: 14,
    fontWeight: '600',
  },
  typeSwitcher: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 18,
    height: 60,
  },
  typeOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  typeOptionActive: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  typeOptionText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  typeOptionTextActive: {
    color: COLORS.primary,
  },
  saveBtnUltra: {
    backgroundColor: COLORS.secondary,
    height: 56,
    borderRadius: 16,
    marginTop: 10,
  }
});
