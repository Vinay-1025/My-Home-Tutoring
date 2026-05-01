import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Info,
  TrendingUp,
  XSquare,
  Zap,
  ArrowLeft
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Dimensions, FlatList, LayoutAnimation, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { MonthYearPicker } from '../../src/components/MonthYearPicker';
import { StatCardUltra, StatusBadge } from '../../src/components/UI';
import { COLORS } from '../../src/theme/constants';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import Scanner from '../../src/features/attendance/Scanner';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'react-native';
const { width } = Dimensions.get('window');

export default function AttendanceScreen() {
  const { colors, isDark } = useTheme();
  const { user, selectedChildId, setSelectedChildId } = useAuth();
  const router = useRouter();
  const [showPicker, setShowPicker] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());
  const flatListRef = useRef(null);

  const selectedChild = user?.children?.find(c => c.id === selectedChildId) || user?.children?.[0];

  // Dynamic Date Generation for Navigator
  const generateDates = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const datesArray = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(year, month, i);
      const isPast = dateObj < new Date();
      datesArray.push({
        day: dayNames[dateObj.getDay()],
        date: i,
        status: isPast ? (i % 7 === 0 ? 'absent' : 'present') : 'none'
      });
    }
    return datesArray;
  };

  const [dates, setDates] = useState(generateDates(viewDate));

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
    } else if (flatListRef.current) {
      setTimeout(() => {
        flatListRef.current.scrollToOffset({ offset: 0, animated: true });
      }, 300);
    }
  }, [viewDate]);

  const attendanceStats = [
    { label: 'Present', value: '26', icon: CheckCircle2, color: COLORS.success, trend: '+2' },
    { label: 'Absent', value: '2', icon: XSquare, color: COLORS.error, trend: '-1' },
    { label: 'Monthly', value: '92%', icon: TrendingUp, color: COLORS.primary, trend: '+4%' },
    { label: 'Streak', value: '12', icon: Zap, color: COLORS.warning, trend: '🔥' },
  ];

  const attendanceLog = [
    { id: '1', date: 'April 21', status: 'Present', time: '02:00 PM', subject: 'Advanced Math', type: 'success' },
    { id: '2', date: 'April 20', status: 'Present', time: '10:00 AM', subject: 'Physics 101', type: 'success' },
    { id: '3', date: 'April 19', status: 'Absent', time: '04:30 PM', subject: 'Chemistry', type: 'error' },
    { id: '4', date: 'April 18', status: 'Present', time: '01:00 PM', subject: 'Advanced Math', type: 'success' },
  ];

  const handleDateSelect = (date) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setSelectedDate(date);
  };

  const onMonthYearSelect = (month, year) => {
    setViewDate(new Date(year, month, 1));
    setShowPicker(false);
  };

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <View style={[styles.eliteHeaderContainer, { backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.7)', shadowColor: colors.shadow }]}>
        <View style={styles.headerContent}>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
              <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                <ArrowLeft size={22} color={colors.text} />
              </TouchableOpacity>
              <View>
                <Text style={[styles.monthTitle, { color: colors.text }]}>
                  {viewDate.toLocaleString('default', { month: 'long' })} {viewDate.getFullYear()}
                </Text>
                <Text style={[styles.headerSubtitle, { color: COLORS.parent }]}>{selectedChild?.name}'s Presence</Text>
              </View>
            </View>
            
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={() => setShowScanner(true)}
                style={[styles.markBtn, { backgroundColor: COLORS.parent }]}
              >
                <Zap size={18} color="white" />
                <Text style={styles.markBtnText}>Mark</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowPicker(true)}
                style={[styles.calendarBtn, { backgroundColor: colors.surface }]}
              >
                <ChevronDown size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.childSwitcherContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.childScroll}>
            {user?.children?.map((child) => (
              <TouchableOpacity
                key={child.id}
                onPress={() => setSelectedChildId(child.id)}
                style={[
                  styles.childCard,
                  { backgroundColor: colors.surface },
                  selectedChildId === child.id && { borderColor: COLORS.parent, borderWidth: 2 }
                ]}
              >
                <Image source={{ uri: child.avatar }} style={styles.childAvatar} />
                <View style={styles.childInfo}>
                  <Text style={[styles.childName, { color: colors.text }]}>{child.name}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <FlatList
          ref={flatListRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={dates}
          keyExtractor={item => `dt-${item.date}`}
          contentContainerStyle={styles.calendarStrip}
          onScrollToIndexFailed={(info) => {
            const wait = new Promise(resolve => setTimeout(resolve, 500));
            wait.then(() => {
              flatListRef.current?.scrollToIndex({ index: info.index, animated: true, viewPosition: 0.5 });
            });
          }}
          getItemLayout={(data, index) => ({
            length: 58,
            offset: 58 * index,
            index,
          })}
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
                    backgroundColor: isSelected ? COLORS.parent : (isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.5)'),
                    borderColor: isSelected || isToday ? COLORS.parent : (isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)')
                  },
                  isSelected && styles.dateTileActive
                ]}
              >
                <Text style={[styles.dayLabel, { color: isSelected ? 'white' : COLORS.parent }]}>{item.day}</Text>
                <Text style={[styles.dateNumber, { color: isSelected ? 'white' : colors.text }]}>{item.date}</Text>
                
                {item.status !== 'none' && !isSelected && (
                  <View style={[
                    styles.statusDot, 
                    { backgroundColor: item.status === 'present' ? COLORS.success : COLORS.error }
                  ]} />
                )}
              </TouchableOpacity>
            );
          }}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.statsGrid}>
          {attendanceStats.map((stat, i) => (
            <StatCardUltra key={i} {...stat} width={(width - 48 - 16) / 2} />
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Session History</Text>
          </View>

          {attendanceLog.map((item) => (
            <TouchableOpacity key={item.id} activeOpacity={0.9} style={[styles.logCardElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
              <View style={[styles.cardBloom, { backgroundColor: item.status === 'Present' ? COLORS.success : COLORS.error, opacity: isDark ? 0.08 : 0.03 }]} />
              <View style={styles.logHeader}>
                <View style={styles.logTitleGroup}>
                  <Text style={[styles.logSubject, { color: colors.text }]}>{item.subject}</Text>
                  <Text style={[styles.logMeta, { color: colors.textSecondary }]}>{item.date} • {item.time}</Text>
                </View>
                <StatusBadge label={item.status} type={item.type} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <MonthYearPicker
        visible={showPicker}
        onClose={() => setShowPicker(false)}
        currentDate={viewDate}
        onSelect={onMonthYearSelect}
      />

      <Scanner
        visible={showScanner}
        onClose={() => setShowScanner(false)}
        onScan={(data) => {
          console.log('Scanned:', data);
          setShowScanner(false);
        }}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  eliteHeaderContainer: { 
    paddingTop: 60, 
    paddingBottom: 24, 
    borderBottomLeftRadius: 32, 
    borderBottomRightRadius: 32,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 10,
  },
  headerContent: { 
    paddingHorizontal: 24 
  },
  headerTop: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between' 
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthTitle: { 
    fontSize: 24, 
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  headerSubtitle: { 
    fontSize: 13, 
    fontWeight: '600', 
    marginTop: 2 
  },
  calendarBtn: { 
    width: 44, 
    height: 44, 
    borderRadius: 14, 
    alignItems: 'center', 
    justifyContent: 'center', 
    shadowOpacity: 0.1, 
    shadowRadius: 10, 
    elevation: 2 
  },
  markBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 10, 
    borderRadius: 14, 
    gap: 8, 
    shadowOpacity: 0.2, 
    shadowRadius: 10, 
    elevation: 4 
  },
  markBtnText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 14 
  },
  childSwitcherContainer: { 
    paddingHorizontal: 24, 
    marginVertical: 20 
  },
  childScroll: { 
    gap: 12 
  },
  childCard: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 10, 
    borderRadius: 18, 
    minWidth: 140, 
    shadowOpacity: 0.05, 
    shadowRadius: 10, 
    elevation: 2 
  },
  childAvatar: { 
    width: 32, 
    height: 32, 
    borderRadius: 10, 
    marginRight: 10 
  },
  childName: { 
    fontSize: 13, 
    fontWeight: 'bold' 
  },
  calendarStrip: { 
    paddingHorizontal: 24, 
    paddingBottom: 4,
    gap: 12 
  },
  dateTileElite: {
    width: 46,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    position: 'relative',
  },
  dateTileActive: { 
    shadowOpacity: 0.2, 
    shadowRadius: 10 
  },
  dayLabel: { 
    fontSize: 10, 
    fontWeight: '800', 
    marginBottom: 2, 
    textTransform: 'uppercase' 
  },
  dateNumber: { 
    fontSize: 17, 
    fontWeight: '900' 
  },
  statusDot: {
    position: 'absolute',
    bottom: 8,
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  scrollContent: { 
    paddingTop: 24 
  },
  statsGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    paddingHorizontal: 24, 
    gap: 16, 
    marginBottom: 32 
  },
  section: { 
    paddingHorizontal: 24, 
    marginBottom: 32 
  },
  sectionHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    letterSpacing: -0.4 
  },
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
  cardBloom: { 
    position: 'absolute', 
    top: -40, 
    right: -40, 
    width: 100, 
    height: 100, 
    borderRadius: 50 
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
  }
});
