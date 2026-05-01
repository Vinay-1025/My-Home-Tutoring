import { LinearGradient } from 'expo-linear-gradient';
import {
  AlertCircle,
  Award,
  Clock,
  Filter,
  Search,
  Target,
  TrendingUp,
  Users
} from 'lucide-react-native';
import { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';

const { width } = Dimensions.get('window');

export default function StudentsScreen() {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const classStats = [
    { label: 'Avg. Attendance', value: '86%', trend: '+4%', icon: Clock, color: COLORS.success },
    { label: 'Active Learners', value: '45', trend: 'Stable', icon: Users, color: '#10b981' },
    { label: 'Top Mastery', value: '98%', trend: 'A+', icon: Target, color: COLORS.primary },
  ];

  const students = [
    {
      id: '1',
      name: 'Alex Johnson',
      course: 'Advanced Math',
      attendance: '95%',
      // grade: 'A',
      trend: 'up',
      status: 'stable',
      color: COLORS.primary,
      avatar: 'https://i.pravatar.cc/150?u=alex'
    },
    {
      id: '2',
      name: 'Maria Garcia',
      course: 'Physics 101',
      attendance: '88%',
      // grade: 'B+',
      trend: 'up',
      status: 'improving',
      color: COLORS.success,
      avatar: 'https://i.pravatar.cc/150?u=maria'
    },
    {
      id: '3',
      name: 'James Wilson',
      course: 'Advanced Math',
      attendance: '72%',
      // grade: 'C',
      trend: 'down',
      status: 'at-risk',
      color: COLORS.error,
      avatar: 'https://i.pravatar.cc/150?u=james'
    },
    {
      id: '4',
      name: 'Sophie Chen',
      course: 'Advanced Math',
      attendance: '92%',
      // grade: 'A-',
      trend: 'up',
      status: 'top-performer',
      color: COLORS.secondary,
      avatar: 'https://i.pravatar.cc/150?u=sophie'
    },
  ];

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      {/* Search Header - Refined for Perfect Alignment */}
      <View style={[styles.searchHeader, { backgroundColor: colors.background }]}>
        <View style={styles.searchContainer}>
          <View style={[styles.searchInner, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
            <Search size={18} color={colors.textSecondary} />
            <TextInput
              placeholder="Search students or subjects..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: colors.text }]}
              placeholderTextColor={colors.textSecondary}
            />
          </View>
          <TouchableOpacity style={[styles.filterBtn, { backgroundColor: COLORS.secondary, shadowColor: COLORS.secondary }]}>
            <Filter size={18} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Glassmorphic Class Hero */}
        <View style={styles.heroWrapper}>
          <View style={[styles.heroBackground, { backgroundColor: isDark ? '#1e293b' : '#e2e8f0' }]}>
            <View style={[styles.heroBloom, { backgroundColor: COLORS.primary }]} />
            <View style={[styles.heroBloomSmall, { backgroundColor: COLORS.secondary }]} />
          </View>

          <View style={[styles.heroGlass, { backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.7)' }]}>
            <View style={styles.heroHeader}>
              <View>
                <Text style={[styles.heroTitle, { color: colors.text }]}>Class Overview</Text>
                <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>Monitoring 45 Students</Text>
              </View>
              <View style={[styles.awardIconBg, { backgroundColor: colors.surface }]}>
                <Award size={24} color={COLORS.primary} />
              </View>
            </View>

            <View style={styles.heroStatsGrid}>
              {classStats.map((stat, i) => (
                <View key={i} style={styles.heroStatItem}>
                  <View style={[styles.heroStatIconBox, { backgroundColor: colors.surface }]}>
                    <stat.icon size={16} color={stat.color} />
                  </View>
                  <Text style={[styles.heroStatValue, { color: colors.text }]}>{stat.value}</Text>
                  <Text style={[styles.heroStatLabel, { color: colors.textSecondary }]}>{stat.label}</Text>
                  <View style={styles.trendRow}>
                    <TrendingUp size={10} color="#10b981" />
                    <Text style={styles.trendText}>{stat.trend}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Improved Student Roster */}
        <View style={styles.rosterSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Tution Details</Text>
            {/* <View style={[styles.activePill, { backgroundColor: colors.surface, borderColor: colors.border }]}> */}
            {/* <View style={styles.pulseDot} /> */}
            {/* <Text style={styles.activeText}>Live Updates</Text> */}
            {/* </View> */}
          </View>

          {filteredStudents.map((stu) => (
            <TouchableOpacity key={stu.id} style={[styles.studentCardElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]} activeOpacity={0.9}>
              <View style={[styles.cardAccentBloom, { backgroundColor: stu.color, opacity: isDark ? 0.08 : 0.03 }]} />

              <View style={styles.cardMainRow}>
                <View style={styles.avatarWrapper}>
                  <Image source={{ uri: stu.avatar }} style={[styles.avatarElite, { borderColor: isDark ? colors.background : '#f8fafc' }]} />
                  {stu.status === 'at-risk' && (
                    <View style={styles.riskIndicator}>
                      <AlertCircle size={10} color="white" />
                    </View>
                  )}
                </View>

                <View style={styles.studentDetail}>
                  <View style={styles.nameRow}>
                    <Text style={[styles.studentNameElite, { color: colors.text }]}>{stu.name}</Text>
                    {stu.status === 'top-performer' && <Award size={14} color={COLORS.primary} />}
                  </View>
                  <Text style={[styles.studentCourseElite, { color: colors.textSecondary }]}>{stu.course}</Text>

                  <View style={styles.statusPills}>
                    <View style={[styles.statusPill, { backgroundColor: colors.background }]}>
                      <Text style={[styles.statusPillText, { color: colors.textSecondary }]}>{stu.status.replace('-', ' ')}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.cardRight}>
                  <Text style={[styles.cardGrade, { color: colors.text }]}>{stu.grade}</Text>
                  {/* <View style={[styles.trendBadge, { backgroundColor: colors.background }]}>
                    {stu.trend === 'up' ? (
                      <TrendingUp size={12} color="#10b981" />
                    ) : (
                      <TrendingDown size={12} color="#ef4444" />
                    )}
                  </View> */}
                </View>
              </View>

              <View style={[styles.actionHub, { backgroundColor: colors.background }]}>
                <View style={styles.metricHub}>
                  <View style={styles.hubItem}>
                    <Text style={[styles.hubLabel, { color: colors.textSecondary }]}>Attendance</Text>
                    <Text style={[styles.hubValue, { color: colors.text }]}>{stu.attendance}</Text>
                  </View>
                  <View style={[styles.hubDivider, { backgroundColor: colors.border }]} />
                  <View style={styles.hubItem}>
                    <Text style={[styles.hubLabel, { color: colors.textSecondary }]}>Sessions</Text>
                    <Text style={[styles.hubValue, { color: colors.text }]}>12/20</Text>
                  </View>
                </View>

                {/* <View style={styles.btnRow}>
                  <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <Phone size={16} color={colors.textSecondary} />
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: COLORS.secondary, borderColor: COLORS.secondary }]}>
                    <MessageSquare size={16} color="white" />
                  </TouchableOpacity>
                  <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                    <ChevronRight size={18} color={colors.textSecondary} />
                  </TouchableOpacity>
                </View> */}
              </View>
            </TouchableOpacity>
          ))}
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
  searchHeader: {
    paddingTop: 12,
    paddingHorizontal: 24,
    paddingBottom: 8,
    zIndex: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 10,
    padding: 0,
  },
  filterBtn: {
    backgroundColor: COLORS.tutor,
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.tutor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  scrollContent: {
    paddingTop: 24,
  },
  heroWrapper: {
    marginHorizontal: 24,
    marginBottom: 32,
    height: 180,
    borderRadius: 30,
    overflow: 'hidden',
    position: 'relative',
  },
  heroBackground: {
    ...StyleSheet.absoluteFillObject,
  },
  heroBloom: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    opacity: 0.3,
  },
  heroBloomSmall: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 80,
    height: 80,
    borderRadius: 40,
    opacity: 0.2,
  },
  heroGlass: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  awardIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  heroStatsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  heroStatItem: {
    flex: 1,
  },
  heroStatIconBox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  heroStatValue: {
    fontSize: 18,
    fontWeight: '800',
  },
  heroStatLabel: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  trendText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#10b981',
  },
  rosterSection: {
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: -0.4,
  },
  activePill: {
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
    backgroundColor: '#10b981',
  },
  activeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#10b981',
    textTransform: 'uppercase',
  },
  studentCardElite: {
    borderRadius: 28,
    padding: 20,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  cardAccentBloom: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  cardMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: 16,
  },
  avatarElite: {
    width: 64,
    height: 64,
    borderRadius: 20,
    borderWidth: 4,
  },
  riskIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  studentDetail: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 2,
  },
  studentNameElite: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  studentCourseElite: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 10,
  },
  statusPills: {
    flexDirection: 'row',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardRight: {
    alignItems: 'center',
    gap: 4,
  },
  cardGrade: {
    fontSize: 24,
    fontWeight: '900',
  },
  trendBadge: {
    padding: 6,
    borderRadius: 10,
  },
  actionHub: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    padding: 12,
  },
  metricHub: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hubItem: {
    alignItems: 'center',
  },
  hubLabel: {
    fontSize: 9,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  hubValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  hubDivider: {
    width: 1,
    height: 20,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  }
});
