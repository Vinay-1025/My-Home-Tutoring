import { useRouter } from 'expo-router';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  MessageSquare,
  Target,
  TrendingUp,
  X,
  XSquare,
  Zap
} from 'lucide-react-native';
import { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  LayoutAnimation,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { MonthYearPicker } from '../../src/components/MonthYearPicker';
import { StatCardUltra, StatusBadge } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import Scanner from '../../src/features/attendance/Scanner';
import { COLORS } from '../../src/theme/constants';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

/**
 * Ultra-Elite Mastery Ring
 */
const MasteryRingElite = ({ progress, color = COLORS.primary, size = 60 }) => {
  const { isDark } = useTheme();

  return (
    <View style={[styles.ringWrapper, { width: size, height: size }]}>
      <View style={[styles.ringBg, { width: size, height: size, borderColor: isDark ? 'rgba(255,255,255,0.05)' : `${color}15` }]} />
      <View style={[styles.ringFillElite, {
        width: size,
        height: size,
        borderColor: color,
        borderBottomColor: 'transparent',
        borderLeftColor: 'transparent',
        transform: [{ rotate: `${(progress * 270) - 45}deg` }]
      }]} />
      <View style={styles.ringInner}>
        <Text style={[styles.ringValue, { color }]}>{Math.round(progress * 100)}%</Text>
      </View>
    </View>
  );
};

export default function ReportsScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const { user, selectedChildId } = useAuth();
  const [activeHub, setActiveHub] = useState('Analysis'); // Analysis | Presence
  const [showPicker, setShowPicker] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const flatListRef = useRef(null);

  const selectedChild = user?.children?.find(c => c.id === selectedChildId) || user?.children?.[0];

  // Date selection options (Mocked for Apr 2026)
  const reportDates = [12, 15, 19, 23];

  // Dynamic Date Generation
  const generateDatesForMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const datesArray = [];
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(year, month, i);
      datesArray.push({
        day: dayNames[dateObj.getDay()],
        date: i,
        hasLog: month === 3 && reportDates.includes(i)
      });
    }
    return datesArray;
  };

  const [dates, setDates] = useState(generateDatesForMonth(viewDate));

  useEffect(() => {
    setDates(generateDatesForMonth(viewDate));
  }, [viewDate]);

  useEffect(() => {
    // Auto-scroll to current date if viewing current month
    const today = new Date();
    if (viewDate.getMonth() === today.getMonth() && viewDate.getFullYear() === today.getFullYear()) {
      const todayIndex = dates.findIndex(d => d.date === today.getDate());
      if (todayIndex !== -1 && flatListRef.current) {
        setTimeout(() => {
          flatListRef.current?.scrollToIndex({
            index: todayIndex,
            animated: true,
            viewPosition: 0.5 // Center the item
          });
        }, 500); // Small delay to ensure FlatList is rendered
      }
    }
  }, [dates, viewDate]);

  const onMonthYearSelect = (month, year) => {
    setViewDate(new Date(year, month, 1));
    setShowPicker(false);
  };

  const subjects = [
    { name: 'Advanced Math', grade: 'A', progress: 0.92, status: 'Exceeding', color: COLORS.primary, feedback: 'Demonstrating exceptional logical reasoning.' },
    { name: 'Physics 101', grade: 'B+', progress: 0.78, status: 'On Track', color: COLORS.secondary, feedback: 'Good progress in mechanics; needs lab focus.' },
    { name: 'Chemistry', grade: 'B', progress: 0.65, status: 'Improving', color: COLORS.primary, feedback: 'Strong improvement in periodic theory.' },
  ];

  const tutorFeedback = [
    {
      id: '1',
      tutor: 'Dr. Alex Johnson',
      subject: 'Math',
      text: "His grasp of complex integrals has reached master level. Extremely diligent this term.",
      date: 'Today',
      initials: 'AJ'
    },
    {
      id: '2',
      tutor: 'Maria Garcia',
      subject: 'Physics',
      text: "Excellent practical work. I've suggested some advanced reading on quantum basics for next month.",
      date: '2d ago',
      initials: 'MG'
    }
  ];

  const attendanceLog = [
    { id: '1', date: 'April 21', status: 'Present', time: '02:00 PM', subject: 'Advanced Math', type: 'success' },
    { id: '2', date: 'April 20', status: 'Present', time: '10:00 AM', subject: 'Physics 101', type: 'success' },
    { id: '3', date: 'April 19', status: 'Absent', time: '04:30 PM', subject: 'Chemistry', type: 'error' },
    { id: '4', date: 'April 18', status: 'Present', time: '01:00 PM', subject: 'Advanced Math', type: 'success' },
  ];

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      {/* Elite Glassmorphic Audit Header */}
      <View style={[styles.eliteHeaderContainer, { backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.7)', shadowColor: colors.shadow }]}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View style={styles.titleGroup}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setShowPicker(true)}
                style={styles.monthSelectorBtn}
              >
                <View style={styles.titleRow}>
                  <Text style={[styles.monthTitle, { color: colors.text }]}>
                    {viewDate.toLocaleString('default', { month: 'long' })} {viewDate.getFullYear()}
                  </Text>
                  <ChevronDown size={18} color={COLORS.primary} style={{ marginLeft: 6 }} />
                </View>
              </TouchableOpacity>
              <Text style={[styles.headerSubtitle, { color: COLORS.primary }]}>Governance Terminal</Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setShowScanner(true)}
                style={[styles.markBtn, { backgroundColor: COLORS.parent }]}
              >
                <Zap size={16} color="white" />
                <Text style={styles.markBtnText}>Mark Attendance</Text>
              </TouchableOpacity>
            </View>
          </View>

          <FlatList
            ref={flatListRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            data={dates}
            keyExtractor={item => `dt-nav-${item.date}`}
            contentContainerStyle={styles.calendarStrip}
            getItemLayout={(data, index) => ({ length: 58, offset: 58 * index, index })}
            renderItem={({ item }) => {
              const isSelected = selectedDate === item.date;
              const activeColor = COLORS.primary;
              const isToday = item.date === new Date().getDate() &&
                viewDate.getMonth() === new Date().getMonth() &&
                viewDate.getFullYear() === new Date().getFullYear();

              return (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setSelectedDate(item.date)}
                  style={[
                    styles.dateTileElite,
                    {
                      backgroundColor: isSelected ? activeColor : (isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.5)'),
                      borderColor: isSelected
                        ? activeColor
                        : (isToday ? COLORS.primary : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)')),
                      borderWidth: isToday || isSelected ? 2 : 1
                    },
                    isSelected && styles.dateTileActive
                  ]}
                >
                  <Text style={[styles.dayLabel, { color: isSelected ? 'white' : activeColor }]}>{item.day}</Text>
                  <Text style={[styles.dateNumber, { color: isSelected ? 'white' : colors.text }]}>{item.date}</Text>
                  {item.hasLog && !isSelected && activeHub === 'Presence' && (
                    <View style={[styles.statusDotElite, { backgroundColor: COLORS.success }]} />
                  )}
                  {isToday && !isSelected && (
                    <View style={[styles.statusDotElite, { backgroundColor: COLORS.primary, bottom: 4, width: 4, height: 4 }]} />
                  )}
                </TouchableOpacity>
              );
            }}
          />
          {/* Business Hub Switcher */}
          <View style={[styles.hubSwitcher, { backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }]}>
            {['Analysis', 'Presence'].map((hub) => (
              <TouchableOpacity
                key={hub}
                onPress={() => {
                  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
                  setActiveHub(hub);
                }}
                style={[
                  styles.hubBtn,
                  activeHub === hub && { backgroundColor: colors.surface, shadowColor: colors.shadow }
                ]}
              >
                <Text style={[
                  styles.hubBtnText,
                  { color: activeHub === hub ? COLORS.parent : colors.textSecondary }
                ]}>{hub}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </View>
      <MonthYearPicker
        visible={showPicker}
        onClose={() => setShowPicker(false)}
        currentDate={viewDate}
        onSelect={onMonthYearSelect}
      />

      {/* Detailed Subject Audit Modal */}
      <Modal
        visible={!!selectedSubject}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedSubject(null)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalBlur}
            onPress={() => setSelectedSubject(null)}
          />
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={[styles.modalBloom, { backgroundColor: selectedSubject?.color || COLORS.primary }]} />

            <View style={styles.detailHeader}>
              <View>
                <Text style={[styles.detailTitle, { color: colors.text }]}>{selectedSubject?.name}</Text>
                <Text style={[styles.detailSubtitle, { color: colors.textSecondary }]}>Audit Log Summary</Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedSubject(null)} style={styles.closeBtn}>
                <X size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.detailBody}>
              <View style={styles.detailMasterySection}>
                <MasteryRingElite progress={selectedSubject?.progress || 0} color={selectedSubject?.color} size={100} />
                <View style={styles.detailStatsRow}>
                  <View style={styles.detailStatBox}>
                    <Text style={[styles.detailStatValue, { color: colors.text }]}>{selectedSubject?.grade}</Text>
                    <Text style={[styles.detailStatLabel, { color: colors.textSecondary }]}>CURRENT GRADE</Text>
                  </View>
                  <View style={[styles.detailStatDivider, { backgroundColor: colors.border }]} />
                  <View style={styles.detailStatBox}>
                    <Text style={[styles.detailStatValue, { color: colors.text }]}>{selectedSubject?.status}</Text>
                    <Text style={[styles.detailStatLabel, { color: colors.textSecondary }]}>PERFORMANCE</Text>
                  </View>
                </View>
              </View>

              <View style={[styles.feedbackSection, { backgroundColor: colors.background }]}>
                <Text style={[styles.feedbackTitle, { color: colors.text }]}>Tutor Insights</Text>
                <Text style={[styles.feedbackText, { color: colors.textSecondary }]}>{selectedSubject?.feedback}</Text>
              </View>

              <TouchableOpacity activeOpacity={0.8} style={[styles.exportActionBtn, { backgroundColor: COLORS.primary }]}>
                <Download size={20} color="white" />
                <Text style={styles.exportActionText}>Export Detailed Audit Log</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {activeHub === 'Presence' && (
          <View style={styles.presenceView}>
            <View style={styles.statsGrid}>
              {[
                { label: 'Present', value: '26', icon: CheckCircle2, color: COLORS.success, trend: '+2' },
                { label: 'Absent', value: '2', icon: XSquare, color: COLORS.error, trend: '-1' },
                { label: 'Monthly', value: '92%', icon: TrendingUp, color: COLORS.parent, trend: '+4%' },
                { label: 'Streak', value: '12', icon: Zap, color: COLORS.warning, trend: '🔥' },
              ].map((stat, i) => (
                <StatCardUltra key={i} {...stat} width={(width - 48 - 16) / 2} />
              ))}
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Attendance Log</Text>
              </View>
              {attendanceLog.map((item) => (
                <View key={item.id} style={[styles.logCardElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
                  <View style={[styles.cardBloom, { backgroundColor: item.status === 'Present' ? COLORS.success : COLORS.error, opacity: isDark ? 0.08 : 0.03 }]} />
                  <View style={styles.logHeader}>
                    <View style={styles.logTitleGroup}>
                      <Text style={[styles.logSubject, { color: colors.text }]}>{item.subject}</Text>
                      <Text style={[styles.logMeta, { color: colors.textSecondary }]}>{item.date} • {item.time}</Text>
                    </View>
                    <StatusBadge label={item.status} type={item.type} />
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeHub === 'Analysis' && (
          <>
            {/* Academic Command Center - Consolidated Hero */}
            <View style={styles.heroSection}>
              <View style={[styles.heroCard, { backgroundColor: isDark ? colors.surface : '#e2e8f0', shadowColor: colors.shadow }]}>
                <View style={styles.heroBackground}>
                  <View style={[styles.heroBloom, { backgroundColor: COLORS.primary }]} />
                  <View style={[styles.heroBloomSmall, { backgroundColor: COLORS.secondary }]} />
                </View>

                <View style={[styles.heroGlass, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.7)' }]}>
                  <View style={styles.heroHeader}>
                    <View>
                      <Text style={[styles.heroLabel, { color: colors.textSecondary }]}>Governance Hub</Text>
                      <View style={styles.heroMain}>
                        <Text style={[styles.heroValue, { color: colors.text }]}>3.8 GPA</Text>
                        <View style={[styles.heroTrend, { backgroundColor: 'rgba(239, 155, 17, 0.2)' }]}>
                          <TrendingUp size={14} color={COLORS.primary} />
                          <Text style={[styles.heroTrendText, { color: COLORS.primary }]}>+0.2</Text>
                        </View>
                      </View>
                    </View>
                    <View style={[styles.heroIconBox, { backgroundColor: colors.surface }]}>
                      <Award size={32} color={COLORS.primary} opacity={0.6} />
                    </View>
                  </View>

                  <View style={[styles.heroDivider, { backgroundColor: colors.border }]} />

                  <View style={styles.heroStatsRow}>
                    <View style={styles.innerHeroStat}>
                      <Text style={[styles.innerStatLabel, { color: colors.textSecondary }]}>COMPLETION</Text>
                      <View style={styles.innerStatValueRow}>
                        <Target size={14} color={COLORS.primary} />
                        <Text style={[styles.innerStatValue, { color: colors.text }]}>88%</Text>
                      </View>
                    </View>
                    <View style={[styles.heroStatSeparator, { backgroundColor: colors.border }]} />
                    <View style={styles.innerHeroStat}>
                      <Text style={[styles.innerStatLabel, { color: colors.textSecondary }]}>ENGAGEMENT</Text>
                      <View style={styles.innerStatValueRow}>
                        <Zap size={14} color={COLORS.primary} />
                        <Text style={[styles.innerStatValue, { color: colors.text }]}>High</Text>
                      </View>
                    </View>
                    <View style={[styles.heroStatSeparator, { backgroundColor: colors.border }]} />
                    <View style={styles.innerHeroStat}>
                      <Text style={[styles.innerStatLabel, { color: colors.textSecondary }]}>QUIZ AVG</Text>
                      <View style={styles.innerStatValueRow}>
                        <BookOpen size={14} color={COLORS.primary} />
                        <Text style={[styles.innerStatValue, { color: colors.text }]}>85%</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </>
        )}

        {/* Subject Mastery Overviews */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Academic Mastery</Text>
            <TouchableOpacity style={[styles.exportBtn, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
              <Download size={16} color={COLORS.primary} />
              <Text style={styles.exportText}>Export</Text>
            </TouchableOpacity>
          </View>

          {subjects.map((sub, i) => (
            <TouchableOpacity
              key={i}
              activeOpacity={0.9}
              onPress={() => setSelectedSubject(sub)}
              style={[styles.masteryCardElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}
            >
              <View style={[styles.cardBloom, { backgroundColor: sub.color, opacity: isDark ? 0.1 : 0.15 }]} />
              <View style={styles.masteryMain}>
                <MasteryRingElite progress={sub.progress} color={sub.color} />
                <View style={styles.masteryInfo}>
                  <Text style={[styles.subjectName, { color: colors.text }]}>{sub.name}</Text>
                  <Text style={[styles.masteryFeedback, { color: colors.textSecondary }]} numberOfLines={2}>{sub.feedback}</Text>
                </View>

                <View style={styles.gradeColumn}>
                  <StatusBadge label={sub.status} type={sub.status === 'Exceeding' ? 'success' : 'primary'} />
                  <View style={[styles.gradeBox, { backgroundColor: colors.background }]}>
                    <Text style={[styles.gradeValue, { color: colors.text }]}>{sub.grade}</Text>
                    <Text style={[styles.gradeLabel, { color: colors.textSecondary }]}>GRADE</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tutor Insight Timeline */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Tutor Insights</Text>
            <View style={[styles.indicatorPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={styles.pulseDot} />
              <Text style={styles.indicatorText}>New Feedback</Text>
            </View>
          </View>

          <View style={styles.timeline}>
            {tutorFeedback.map((item, i) => (
              <View key={item.id} style={styles.timelineItem}>
                <View style={styles.timelineLeft}>
                  <View style={[styles.avatarElite, { backgroundColor: isDark ? 'rgba(239, 155, 17, 0.1)' : 'rgba(239, 155, 17, 0.05)', borderColor: colors.background }]}>
                    <Text style={[styles.avatarText, { color: COLORS.primary }]}>{item.initials}</Text>
                  </View>
                  {i < tutorFeedback.length - 1 && <View style={[styles.timelineLink, { backgroundColor: colors.border }]} />}
                </View>

                <View style={styles.timelineContent}>
                  <View style={[styles.bubbleElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
                    <View style={styles.bubbleHeader}>
                      <Text style={[styles.tutorName, { color: colors.text }]}>{item.tutor} • {item.subject}</Text>
                      <Text style={[styles.bubbleDate, { color: colors.textSecondary }]}>{item.date}</Text>
                    </View>
                    <Text style={[styles.bubbleText, { color: colors.textSecondary }]}>{item.text}</Text>
                    <View style={styles.bubbleFooter}>
                      <TouchableOpacity style={[styles.replyBtn, { backgroundColor: isDark ? 'rgba(239, 155, 17, 0.1)' : 'rgba(239, 155, 17, 0.05)' }]}>
                        <MessageSquare size={14} color={COLORS.primary} />
                        <Text style={[styles.replyText, { color: COLORS.primary }]}>Discuss</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Global Progress CTA */}
        <View style={styles.section}>
          <TouchableOpacity activeOpacity={0.9} style={[styles.reportCtaElite, { backgroundColor: COLORS.primary, shadowColor: COLORS.primary }]}>
            <View style={styles.ctaIconBox}>
              <FileText size={24} color="white" />
            </View>
            <View style={styles.ctaTextContent}>
              <Text style={styles.ctaTitle}>Full Term Review</Text>
              <Text style={styles.ctaDesc}>Download the official Q1 academic transcript PDF.</Text>
            </View>
            <View style={styles.ctaActionBtn}>
              <Download size={20} color="white" />
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>

      <Modal
        visible={showScanner}
        animationType="slide"
        onRequestClose={() => setShowScanner(false)}
      >
        <Scanner
          onComplete={() => {
            setShowScanner(false);
          }}
          onCancel={() => setShowScanner(false)}
        />
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 24,
  },
  heroSection: {
    marginBottom: 24,
    paddingHorizontal: 24,
  },
  heroCard: {
    minHeight: 180,
    borderRadius: 32,
    position: 'relative',
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },
  heroBackground: { ...StyleSheet.absoluteFillObject },
  heroBloom: { position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: 70, opacity: 0.5 },
  heroBloomSmall: { position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: 40, opacity: 0.2 },
  heroGlass: { ...StyleSheet.absoluteFillObject, padding: 24, justifyContent: 'space-between' },
  heroHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroIconBox: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  heroDivider: { height: 1, marginVertical: 16 },
  heroStatsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  innerHeroStat: { flex: 1, alignItems: 'center' },
  heroStatSeparator: { width: 1, height: 30 },
  innerStatLabel: { fontSize: 8, fontWeight: '800', letterSpacing: 1, marginBottom: 6, textTransform: 'uppercase' },
  innerStatValueRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  innerStatValue: { fontSize: 14, fontWeight: 'bold' },
  heroLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  heroMain: { flexDirection: 'row', alignItems: 'baseline', gap: 16 },
  heroValue: { fontSize: 36, fontWeight: '900' },
  heroTrend: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 99, gap: 6 },
  heroTrendText: { fontSize: 11, fontWeight: 'bold' },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: -0.4,
  },
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  exportText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  masteryCardElite: {
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  cardBloom: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  masteryMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  masteryInfo: {
    flex: 1,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  masteryFeedback: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  gradeColumn: {
    alignItems: 'center',
    gap: 8,
  },
  gradeBox: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    minWidth: 55,
  },
  gradeValue: {
    fontSize: 18,
    fontWeight: '900',
  },
  gradeLabel: {
    fontSize: 8,
    fontWeight: '800',
    marginTop: 2,
  },
  ringWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringBg: {
    position: 'absolute',
    borderWidth: 5,
    borderRadius: 99,
  },
  ringFillElite: {
    position: 'absolute',
    borderWidth: 5,
    borderRadius: 99,
  },
  ringInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringValue: {
    fontSize: 12,
    fontWeight: '900',
  },
  indicatorPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.error,
  },
  indicatorText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.error,
    textTransform: 'uppercase',
  },
  timeline: {
    paddingLeft: 4,
  },
  timelineItem: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  timelineLeft: {
    alignItems: 'center',
  },
  avatarElite: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    zIndex: 2,
  },
  avatarText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  timelineLink: {
    width: 2,
    flex: 1,
    marginVertical: 4,
  },
  timelineContent: {
    flex: 1,
  },
  bubbleElite: {
    borderRadius: 24,
    borderTopLeftRadius: 4,
    padding: 16,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 2,
  },
  bubbleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tutorName: {
    fontSize: 13,
    fontWeight: '800',
  },
  bubbleDate: {
    fontSize: 10,
    fontWeight: '600',
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  bubbleFooter: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
  replyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  replyText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  reportCtaElite: {
    borderRadius: 28,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
  },
  ctaIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaTextContent: {
    flex: 1,
  },
  ctaTitle: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  ctaDesc: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 11,
    lineHeight: 18,
  },
  ctaActionBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  eliteHeaderContainer: {
    paddingTop: 20,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 10,
    overflow: 'hidden',
  },
  headerContent: { paddingTop: 0 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 24, marginBottom: 20 },
  titleGroup: { flex: 1 },
  monthSelectorBtn: { alignSelf: 'flex-start' },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  monthTitle: { fontSize: 20, fontWeight: 'bold' },
  headerSubtitle: { fontSize: 13, fontWeight: '600', marginTop: 1 },
  hubSwitcher: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 16,
    marginBottom: 0,
    gap: 4,
  },
  hubBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hubBtnText: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  presenceView: { flex: 1 },
  analysisView: { flex: 1 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 24, gap: 16, marginTop: 16 },
  healthPill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  healthText: { fontSize: 10, fontWeight: 'bold' },
  markBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 12,
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2
  },
  markBtnText: { color: 'white', fontWeight: 'bold', fontSize: 11 },
  logCardElite: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden'
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start'
  },
  logTitleGroup: {
    flex: 1
  },
  logSubject: {
    fontSize: 17,
    fontWeight: 'bold'
  },
  logMeta: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500'
  },
  calendarStrip: { paddingHorizontal: 20, paddingBottom: 15, gap: 12 },
  dateTileElite: {
    width: 46,
    height: 55,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  dateTileActive: { shadowOpacity: 0.2, shadowRadius: 10 },
  dayLabel: { fontSize: 11, fontWeight: '800', marginBottom: 4, textTransform: 'uppercase' },
  dateNumber: { fontSize: 18, fontWeight: '900' },
  statusDotElite: { position: 'absolute', top: 6, right: 6, width: 6, height: 6, borderRadius: 3 },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalBlur: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContent: {
    width: '100%',
    borderRadius: 32,
    overflow: 'hidden',
    position: 'relative',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.2,
    shadowRadius: 30,
    elevation: 10,
  },
  modalBloom: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    opacity: 0.1,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingBottom: 0,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  detailSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
    textTransform: 'uppercase',
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailBody: {
    padding: 24,
  },
  detailMasterySection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  detailStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginTop: 24,
    backgroundColor: 'rgba(0,0,0,0.02)',
    borderRadius: 20,
    padding: 16,
  },
  detailStatBox: {
    flex: 1,
    alignItems: 'center',
  },
  detailStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  detailStatLabel: {
    fontSize: 8,
    fontWeight: '800',
    marginTop: 4,
  },
  detailStatDivider: {
    width: 1,
    height: 30,
    opacity: 0.5,
  },
  feedbackSection: {
    padding: 20,
    borderRadius: 24,
    marginBottom: 24,
  },
  feedbackTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 14,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  exportActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
    borderRadius: 20,
    gap: 12,
  },
  exportActionText: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
