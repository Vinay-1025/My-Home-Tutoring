import { useRouter } from 'expo-router';
import { ChevronRight, Download, FileText, PlayCircle, Star } from 'lucide-react-native';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Card } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function ParentCoursesScreen() {
  const { colors, isDark } = useTheme();
  const { user, selectedChildId } = useAuth();
  const router = useRouter();

  const selectedChild = user?.children?.find(c => c.id === selectedChildId) || user?.children?.[0];

  const myCourses = [
    {
      id: '1',
      title: 'Advanced Physics',
      tutor: 'Dr. Sarah Smith',
      progress: 0.65,
      lessons: '12/18',
      rating: 4.9,
      color: COLORS.parent,
      image: 'https://images.unsplash.com/photo-1509228468518-180dd48a52bc?w=400',
    },
    {
      id: '2',
      title: 'Mathematics: Calculus',
      tutor: 'Prof. Michael Ross',
      progress: 0.30,
      lessons: '4/14',
      rating: 4.7,
      color: COLORS.primary,
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400',
    },
    {
      id: '3',
      title: 'Data Science with Python',
      tutor: 'James Wilson',
      progress: 0.85,
      lessons: '22/26',
      rating: 4.8,
      color: COLORS.success,
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400',
    },
  ];

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        <View style={styles.heroSection}>
          <Text style={[styles.heroTitle, { color: colors.text }]}>{selectedChild?.name}'s Path</Text>
          <Text style={[styles.heroSubtitle, { color: colors.textSecondary }]}>3 active modules synchronized for {selectedChild?.grade}</Text>
        </View>

        <View style={styles.courseGrid}>
          {myCourses.map((course) => (
            <View key={course.id} style={[styles.courseCardUltra, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
              {/* Internal Color Bloom */}
              <View style={[styles.cardBloom, { backgroundColor: course.color, opacity: isDark ? 0.08 : 0.05 }]} />

              <View style={styles.courseHeader}>
                <Image source={{ uri: course.image }} style={styles.courseImage} />
                <View style={styles.glassRating}>
                  <Star size={10} color={COLORS.parent} fill={COLORS.parent} />
                  <Text style={styles.ratingText}>{course.rating}</Text>
                </View>
              </View>

              <View style={styles.courseContent}>
                <Text style={[styles.courseTitle, { color: colors.text }]}>{course.title}</Text>
                <Text style={[styles.courseTutor, { color: colors.textSecondary }]}>{course.tutor}</Text>

                <View style={styles.progressSection}>
                  <View style={styles.progressInfo}>
                    <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>MODALITY COMPLETION</Text>
                    <Text style={[styles.progressPercent, { color: colors.text }]}>{Math.round(course.progress * 100)}%</Text>
                  </View>
                  <View style={[styles.progressTrack, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9' }]}>
                    <View style={[styles.progressFill, { width: `${course.progress * 100}%`, backgroundColor: course.color }]} />
                  </View>
                </View>

                <View style={styles.courseFooter}>
                  <View style={styles.metaRow}>
                    <PlayCircle size={14} color={colors.textSecondary} />
                    <Text style={[styles.metaText, { color: colors.textSecondary }]}>{course.lessons} Units</Text>
                  </View>
                  <TouchableOpacity style={[styles.continueBtn, { backgroundColor: isDark ? 'rgba(246, 83, 102, 0.1)' : '#fff1f2' }]}>
                    <Text style={[styles.continueText, { color: COLORS.parent }]}>View Modules</Text>
                    <ChevronRight size={14} color={COLORS.parent} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Learning Vault</Text>
            <TouchableOpacity>
              <Text style={[styles.viewAllText, { color: COLORS.parent }]}>View Files</Text>
            </TouchableOpacity>
          </View>

          <Card style={styles.resourceCard}>
            <View style={styles.resourceItem}>
              <View style={[styles.fileIconBg, { backgroundColor: isDark ? 'rgba(246, 83, 102, 0.1)' : '#fff1f2' }]}>
                <FileText size={20} color={COLORS.parent} />
              </View>
              <View style={styles.fileInfo}>
                <Text style={[styles.fileName, { color: colors.text }]}>Unit 4: Mechanics Study Guide.pdf</Text>
                <Text style={[styles.fileMeta, { color: colors.textSecondary }]}>Physics • 1.2 MB</Text>
              </View>
              <TouchableOpacity style={styles.downloadIconBtn}>
                <Download size={18} color={COLORS.parent} />
              </TouchableOpacity>
            </View>
          </Card>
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
  heroSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: '500',
  },
  portalCard: {
    marginHorizontal: 24,
    marginBottom: 32,
    padding: 16,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  portalIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  portalContent: {
    flex: 1,
  },
  portalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  portalSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  courseGrid: {
    paddingHorizontal: 24,
    gap: 20,
    marginBottom: 32,
  },
  courseCardUltra: {
    borderRadius: 30,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
    position: 'relative',
  },
  cardBloom: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  courseHeader: {
    padding: 12,
    position: 'relative',
  },
  courseImage: {
    width: '100%',
    height: 180,
    borderRadius: 22,
  },
  glassRating: {
    position: 'absolute',
    top: 24,
    right: 24,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
  },
  ratingText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  courseContent: {
    padding: 20,
    paddingTop: 0,
  },
  courseTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  courseTutor: {
    fontSize: 14,
    marginBottom: 20,
    fontWeight: '500',
  },
  progressSection: {
    marginBottom: 20,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  progressPercent: {
    fontSize: 12,
    fontWeight: '800',
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
    gap: 6,
  },
  continueText: {
    fontSize: 13,
    fontWeight: 'bold',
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
    fontSize: 20,
    fontWeight: 'bold',
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  resourceCard: {
    padding: 16,
    borderRadius: 24,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  fileIconBg: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  fileInfo: {
    flex: 1,
  },
  fileName: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  fileMeta: {
    fontSize: 11,
    fontWeight: '600',
  },
  downloadIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(246, 83, 102, 0.05)',
  },
});
