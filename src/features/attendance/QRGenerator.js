import { Clock, RefreshCcw, Users } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Card } from '../../components/UI';
import { useTheme } from '../../context/ThemeContext';
import { COLORS } from '../../theme/constants';

export default function QRGenerator() {
  const { colors, isDark } = useTheme();
  const [qrValue, setQrValue] = useState('session_123_init');
  const [timeLeft, setTimeLeft] = useState(5);
  const [activeStudents, setActiveStudents] = useState(12);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          generateNewQR();
          return 5;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const generateNewQR = () => {
    const newVal = 'session_123_' + Math.random().toString(36).substr(2, 9);
    setQrValue(newVal);
  };

  return (
    <View style={styles.container}>
      <Card style={[styles.qrCard, { backgroundColor: colors.surface }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Live Attendance</Text>
        <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>Scan this QR to mark attendance</Text>

        <View style={styles.qrWrapper}>
          <QRCode
            value={qrValue}
            size={220}
            color={isDark ? COLORS.white : COLORS.secondary}
            backgroundColor="transparent"
          />
        </View>

        <View style={[styles.timerContainer, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : colors.background }]}>
          <RefreshCcw size={20} color={COLORS.primary} style={styles.timerIcon} />
          <Text style={[styles.timerText, { color: colors.text }]}>Refreshing in {timeLeft}s</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <View style={styles.statLabelRow}>
              <Users size={18} color={colors.textSecondary} style={styles.statIcon} />
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Students</Text>
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{activeStudents}/25</Text>
          </View>

          <View style={[styles.verticalDivider, { backgroundColor: colors.border }]} />

          <View style={styles.statItem}>
            <View style={styles.statLabelRow}>
              <Clock size={18} color={colors.textSecondary} style={styles.statIcon} />
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Duration</Text>
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>45:00</Text>
          </View>
        </View>
      </Card>

      <View style={[styles.tipCard, { backgroundColor: isDark ? 'rgba(56, 53, 54, 0.1)' : 'rgba(239, 155, 17, 0.05)', borderColor: colors.border }]}>
        <Text style={[styles.tipTitle, { color: COLORS.secondary }]}>Pro Tip</Text>
        <Text style={[styles.tipText, { color: colors.textSecondary }]}>
          Keep this screen open during the first 10 minutes of your session to allow all students to scan.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  qrCard: {
    alignItems: 'center',
    padding: 32,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardSubtitle: {
    marginBottom: 32,
    fontWeight: '500',
  },
  qrWrapper: {
    padding: 24,
    borderRadius: 40,
    marginBottom: 32,
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 32,
  },
  timerIcon: {
    marginRight: 8,
  },
  timerText: {
    fontWeight: 'bold',
  },
  divider: {
    width: '100%',
    height: 1,
    marginBottom: 32,
  },
  statsRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  statIcon: {
    marginRight: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  verticalDivider: {
    width: 1,
    height: 40,
  },
  tipCard: {
    marginTop: 48,
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
  },
  tipTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 4,
  },
  tipText: {
    lineHeight: 20,
  }
});
