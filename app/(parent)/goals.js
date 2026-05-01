import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { Card, StatCardUltra, StatusBadge } from '../../src/components/UI';
import { 
  Target, 
  TrendingUp, 
  Zap, 
  Award, 
  ChevronRight,
  Plus,
  BookOpen,
  Trophy,
  Star,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../src/theme/constants';
import { useTheme } from '../../src/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function GoalsScreen() {
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const goalStats = [
    { label: 'Active', value: '4', icon: Target, color: COLORS.primary, trend: 'Next: Math' },
    { label: 'Achieved', value: '12', icon: Trophy, color: COLORS.success, trend: 'Total' },
  ];

  const activeGoals = [
    { 
      id: '1', 
      title: 'Master Calculus Integrals', 
      category: 'Academic', 
      progress: 0.85, 
      deadline: 'May 15', 
      status: 'On track',
      color: COLORS.primary,
      icon: TrendingUp
    },
    { 
      id: '2', 
      title: 'Consistent Attendance', 
      category: 'Behavioral', 
      progress: 0.94, 
      deadline: 'Ongoing', 
      status: 'Elite',
      color: COLORS.success,
      icon: Zap
    },
    { 
      id: '3', 
      title: 'Physics Project Completion', 
      category: 'Project', 
      progress: 0.45, 
      deadline: 'May 20', 
      status: 'Needs Focus',
      color: COLORS.error,
      icon: BookOpen
    }
  ];

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      {/* Elite Header */}
      <View style={[styles.eliteHeaderContainer, { backgroundColor: isDark ? 'rgba(15, 23, 42, 0.4)' : 'rgba(255, 255, 255, 0.7)', shadowColor: colors.shadow }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft size={22} color={colors.text} />
          </TouchableOpacity>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Strategic Goals</Text>
            <Text style={[styles.headerSubtitle, { color: COLORS.parent }]}>Growth & Milestones</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Goals Hero - Bento Stat Grid */}
        <View style={styles.statsGrid}>
          {goalStats.map((stat, i) => (
            <StatCardUltra key={i} {...stat} width={(width - 48 - 16) / 2} />
          ))}
        </View>

        {/* Milestone Tracker Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Strategic Roadmap</Text>
            <TouchableOpacity style={[styles.addBtnUltra, { backgroundColor: COLORS.primary, shadowColor: COLORS.primary }]}>
              <Plus size={18} color="white" />
              <Text style={styles.addBtnText}>Propose Goal</Text>
            </TouchableOpacity>
          </View>

          {activeGoals.map((goal) => (
            <TouchableOpacity key={goal.id} activeOpacity={0.9} style={[styles.goalCardElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
              <View style={[styles.cardBloom, { backgroundColor: goal.color, opacity: isDark ? 0.08 : 0.03 }]} />
              
              <View style={styles.goalHeader}>
                <View style={[styles.iconBox, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : `${goal.color}10` }]}>
                  <goal.icon size={22} color={goal.color} />
                </View>
                <View style={styles.goalTitleGroup}>
                  <Text style={[styles.goalTitle, { color: colors.text }]}>{goal.title}</Text>
                  <Text style={[styles.goalCategory, { color: colors.textSecondary }]}>{goal.category} • {goal.deadline}</Text>
                </View>
                <View style={styles.statusBadgeBox}>
                  <StatusBadge 
                    label={goal.status} 
                    type={goal.status === 'Elite' ? 'success' : goal.status === 'Needs Focus' ? 'error' : 'primary'} 
                  />
                </View>
              </View>

              <View style={styles.progressSection}>
                <View style={[styles.progressFullBar, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9' }]}>
                  <View style={[styles.progressFill, { width: `${goal.progress * 100}%`, backgroundColor: goal.color }]} />
                </View>
                <View style={styles.progressLabelRow}>
                  <Text style={[styles.progressValue, { color: colors.text }]}>{Math.round(goal.progress * 100)}% Complete</Text>
                  {goal.status === 'Elite' && (
                    <View style={styles.pulseContainer}>
                      <View style={styles.pulseDot} />
                      <Text style={styles.pulseText}>Exceptional Pace</Text>
                    </View>
                  )}
                </View>
              </View>

              <View style={[styles.cardFooter, { borderTopColor: colors.border }]}>
                <View style={styles.rewardHint}>
                  <Star size={14} color="#f59e0b" />
                  <Text style={[styles.rewardText, { color: colors.textSecondary }]}>Unlocks Scholar Badge</Text>
                </View>
                <ChevronRight size={18} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Completed Milestones Trophies */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Achievements</Text>
          <View style={styles.achievementBento}>
            <View style={[styles.achievementCard, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
              <View style={[styles.trophyIconBg, { backgroundColor: isDark ? 'rgba(245, 158, 11, 0.1)' : '#fffbeb' }]}>
                <Trophy size={20} color="#f59e0b" />
              </View>
              <Text style={[styles.achievementName, { color: colors.text }]}>Unit Topper</Text>
              <Text style={[styles.achievementDate, { color: colors.textSecondary }]}>Apr 12</Text>
            </View>
            <View style={[styles.achievementCard, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
              <View style={[styles.trophyIconBg, { backgroundColor: isDark ? 'rgba(168, 85, 247, 0.1)' : '#fdf4ff' }]}>
                <CheckCircle2 size={20} color="#a855f7" />
              </View>
              <Text style={[styles.achievementName, { color: colors.text }]}>100% Attendance</Text>
              <Text style={[styles.achievementDate, { color: colors.textSecondary }]}>Mar 2026</Text>
            </View>
          </View>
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
    paddingTop: 24,
  },
  eliteHeaderContainer: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 10,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 16,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 16,
    marginBottom: 32,
  },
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
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: -0.4,
  },
  addBtnUltra: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  addBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
  goalCardElite: {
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
  cardBloom: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalTitleGroup: {
    flex: 1,
  },
  goalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    letterSpacing: -0.3,
  },
  goalCategory: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: '600',
  },
  statusBadgeBox: {
    alignItems: 'flex-end',
  },
  progressSection: {
    marginBottom: 20,
  },
  progressFullBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressValue: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  pulseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.success,
  },
  pulseText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.success,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
  },
  rewardHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rewardText: {
    fontSize: 12,
    fontWeight: '600',
  },
  achievementBento: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  achievementCard: {
    flex: 1,
    borderRadius: 24,
    padding: 16,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  trophyIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  achievementName: {
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  achievementDate: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: '600',
  }
});
