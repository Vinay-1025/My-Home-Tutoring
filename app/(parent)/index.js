import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  AlertCircle,
  Award,
  BookOpen,
  ChevronRight,
  Clock,
  Download,
  Link as LinkIcon,
  MessageSquare,
  TrendingUp,
  UserRound,
  X
} from 'lucide-react-native';
import React, { useState } from 'react';
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatCardUltra, StatusBadge } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { COLORS } from '../../src/theme/constants';
import { useTheme } from '../../src/context/ThemeContext';

const { width } = Dimensions.get('window');

/**
 * Mock Data for Demos (Synced with Admin)
 */
const MOCK_DEMOS = [
  {
    id: 'D1',
    student: 'Timmy Johnson',
    subject: 'Grade 8 Mathematics',
    tutor: 'Dr. Emily Carter',
    scheduledAt: '2026-04-24T14:00:00Z',
    status: 'Scheduled',
    meetLink: 'https://meet.google.com/abc-defg-hij'
  }
];

export default function ParentDashboard() {
  const { user, selectedChildId } = useAuth();
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const [selectedUpdate, setSelectedUpdate] = useState(null);

  const selectedChild = user?.children?.find(c => c.id === selectedChildId) || user?.children?.[0];

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Scheduled Demos Section */}
        {MOCK_DEMOS.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Scheduled Demos</Text>
              <StatusBadge label="New" type="primary" />
            </View>

            {MOCK_DEMOS.map((demo) => (
              <View key={demo.id} style={[styles.demoCard, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
                <View style={[styles.demoBloom, { backgroundColor: COLORS.primary }]} />
                <View style={styles.demoHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.demoSubject, { color: colors.text }]}>{demo.subject}</Text>
                    <Text style={[styles.demoStudent, { color: colors.textSecondary }]}>for {demo.student}</Text>
                  </View>
                  <StatusBadge label={demo.status} type="success" />
                </View>
                
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
                
                <View style={styles.demoMetaRow}>
                  <View style={styles.metaItem}>
                    <UserRound size={14} color={COLORS.secondary} />
                    <Text style={[styles.metaValue, { color: colors.text }]}>{demo.tutor}</Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Clock size={14} color={COLORS.primary} />
                    <Text style={[styles.metaValue, { color: colors.text }]}>
                      {new Date(demo.scheduledAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </Text>
                  </View>
                </View>

                {demo.meetLink && (
                  <TouchableOpacity style={[styles.meetBtn, { backgroundColor: COLORS.primary }]}>
                    <LinkIcon size={16} color="white" />
                    <Text style={styles.meetBtnText}>Join Virtual Session</Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Existing Updates Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Academic Pulse</Text>
          </View>
          {/* ... existing updates logic ... */}
          {[
            { id: '1', title: 'Calculus Quiz', status: 'Graded', date: 'Today', color: COLORS.success },
            { id: '2', title: 'English Essay', status: 'Submitted', date: 'Yesterday', color: COLORS.primary }
          ].map((update) => (
            <TouchableOpacity 
              key={update.id}
              style={[styles.updateCard, { backgroundColor: colors.surface }]}
              onPress={() => setSelectedUpdate(update)}
            >
              <View style={[styles.updateIndicator, { backgroundColor: update.color }]} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.updateTitle, { color: colors.text }]}>{update.title}</Text>
                <Text style={[styles.updateMeta, { color: colors.textSecondary }]}>{update.status} • {update.date}</Text>
              </View>
              <ChevronRight size={18} color={colors.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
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
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  demoCard: {
    borderRadius: 24,
    padding: 20,
    overflow: 'hidden',
    position: 'relative',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 3,
  },
  demoBloom: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 100,
    height: 100,
    borderRadius: 50,
    opacity: 0.05,
  },
  demoHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 16,
  },
  demoSubject: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  demoStudent: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    height: 1,
    width: '100%',
    marginBottom: 16,
    opacity: 0.5,
  },
  demoMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '700',
  },
  meetBtn: {
    height: 48,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  meetBtnText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  updateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    marginBottom: 12,
    gap: 16,
  },
  updateIndicator: {
    width: 4,
    height: 32,
    borderRadius: 2,
  },
  updateTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  updateMeta: {
    fontSize: 12,
    marginTop: 2,
  }
});
