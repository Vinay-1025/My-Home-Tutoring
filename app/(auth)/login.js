import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  Clock,
  GraduationCap,
  KeyRound,
  Mail,
  Phone,
  ShieldCheck,
  UserRound
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import App_Icon from '../../assets/images/app_icon.png';
import { Button, Input } from '../../src/components/UI';
import { useAuth } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const { login } = useAuth();
  const { colors, isDark } = useTheme();

  // Workflow Steps: 'phone' | 'welcome' | 'register' | 'demo' | 'otp'
  const [step, setStep] = useState('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Form Data
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [regData, setRegData] = useState({ name: '', role: 'parent', email: '', studentName: '' });
  const [demoData, setDemoData] = useState({ grade: '', subjects: '', time: '' });

  // Mock User Database
  const knownUsers = [
    // { phone: '9876543210', role: 'student', name: 'Timmy Johnson' },
    { phone: '8765432109', role: 'tutor', name: 'Dr. Sarah Smith' },
    { phone: '7654321098', role: 'parent', name: 'Robert Johnson' },
    { phone: '6543210987', role: 'admin', name: 'Elite Administrator' },
  ];

  const handleInitialSubmit = () => {
    if (phone.length < 10) {
      setError('Institutional contact required');
      return;
    }
    setError('');
    const user = knownUsers.find(u => u.phone === phone);
    if (user) {
      setStep('otp');
    } else {
      setStep('welcome');
    }
  };

  const handleRegisterNext = () => {
    if (!regData.name || !regData.email || (regData.role === 'parent' && !regData.studentName)) {
      setError('Identity artifacts required');
      return;
    }
    setError('');
    if (regData.role === 'parent') {
      setStep('demo');
    } else {
      setStep('otp');
    }
  };

  const handleDemoSubmit = () => {
    if (!demoData.grade || !demoData.subjects) {
      setError('Pedagogical inquiry incomplete');
      return;
    }
    setError('');
    setOtp('');
    setStep('otp');
  };

  const handleVerifyOTP = async () => {
    if (otp.length < 6) {
      setError('6-digit code required');
      return;
    }
    setLoading(true);

    // Simulations: Determine role (either from known user or current regData)
    const user = knownUsers.find(u => u.phone === phone);
    const finalRole = user ? user.role : regData.role;

    setTimeout(async () => {
      try {
        await login(`${finalRole}@tutoring.com`, `${finalRole}123`);
      } catch (err) {
        setLoading(false);
        setError(err.message);
      }
    }, 1500);
  };

  const renderStep = () => {
    switch (step) {
      case 'phone':
        return (
          <View style={styles.formArea}>
            <View style={styles.stepHeader}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>Identity Portal</Text>
              <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>Enter institutional number to initialize access</Text>
            </View>
            <Input
              label="Contact Number"
              placeholder="98765 43210"
              icon={Phone}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              wrapperStyle={[styles.eliteInput, { backgroundColor: colors.background, borderColor: colors.border }]}
              inputStyle={{ color: colors.text }}
            />
            {error ? <Text style={styles.hubErrorText}>{error}</Text> : null}
            <Button title={loading ? "Transmitting..." : "Initialize Access"} onPress={handleInitialSubmit} style={styles.portalActionBtn} />
          </View>
        );

      case 'otp':
        return (
          <View style={styles.formArea}>
            <TouchableOpacity onPress={() => setStep('phone')} style={styles.backBtn}>
              <ArrowLeft size={18} color={colors.textSecondary} />
              <Text style={{ color: colors.textSecondary, marginLeft: 8, fontWeight: '700', fontSize: 12 }}>RE-ENTER NUMBER</Text>
            </TouchableOpacity>
            <View style={styles.stepHeader}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>MFA Validation</Text>
              <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>Enter the authorization code transmitted to your device</Text>
            </View>
            <Input
              label="Verification Code"
              placeholder="0 0 0 0 0"
              icon={KeyRound}
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={6}
              wrapperStyle={[styles.eliteInput, { backgroundColor: colors.background, borderColor: colors.border }]}
              inputStyle={{ color: colors.text, letterSpacing: 8, textAlign: 'center', fontSize: 22 }}
            />
            {error ? <Text style={styles.hubErrorText}>{error}</Text> : null}
            <Button title={loading ? "Initializing..." : "Authorize & Enter"} onPress={handleVerifyOTP} style={styles.portalActionBtn} />
          </View>
        );

      case 'welcome':
        return (
          <View style={styles.formArea}>
            <View style={styles.welcomeGraphic}>
              <View style={[styles.welcomeBloom, { backgroundColor: COLORS.success }]} />
              <UserRound size={48} color={COLORS.success} />
            </View>
            <View style={styles.stepHeader}>
              <Text style={[styles.stepTitle, { color: COLORS.success, textAlign: 'center' }]}>Welcome to Elite</Text>
              <Text style={[styles.stepSubtitle, { color: colors.textSecondary, textAlign: 'center' }]}>Initialize your profile artifacts to continue.</Text>
            </View>
            <Text style={[styles.microLabel, { color: colors.textSecondary, marginBottom: 12, textAlign: 'center' }]}>IDENTIFY YOUR GOVERNANCE ROLE</Text>
            <View style={styles.roleGrid}>
              {['parent', 'tutor'].map((r) => (
                <TouchableOpacity
                  key={r}
                  onPress={() => setRegData({ ...regData, role: r })}
                  style={[
                    styles.roleCard,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    regData.role === r && { borderColor: COLORS.primary, backgroundColor: isDark ? 'rgba(239, 155, 17, 0.1)' : 'rgba(239, 155, 17, 0.05)' }
                  ]}
                >
                  <Text style={[styles.roleLabel, { color: regData.role === r ? colors.text : colors.textSecondary }]}>{r.toUpperCase()}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Button title="Begin Enrollment" onPress={() => setStep('register')} style={styles.portalActionBtn} />
          </View>
        );

      case 'register':
        return (
          <View style={styles.formArea}>
            <View style={styles.stepHeader}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>Identity Enrollment</Text>
              <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>Complete your fundamental artifacts</Text>
            </View>
            <Input
              label="Professional Name"
              placeholder="e.g. Alexander Pierce"
              icon={UserRound}
              value={regData.name}
              onChangeText={(text) => setRegData({ ...regData, name: text })}
              wrapperStyle={[styles.eliteInput, { backgroundColor: colors.background, borderColor: colors.border }]}
              inputStyle={{ color: colors.text }}
            />
            <Input
              label="Institutional Email"
              placeholder="pierce@academic.elite"
              icon={Mail}
              value={regData.email}
              onChangeText={(text) => setRegData({ ...regData, email: text })}
              autoCapitalize="none"
              wrapperStyle={[styles.eliteInput, { backgroundColor: colors.background, borderColor: colors.border }]}
              inputStyle={{ color: colors.text }}
            />
            {regData.role === 'parent' && (
              <Input
                label="Student Full Name"
                placeholder="e.g. Timmy Pierce"
                icon={GraduationCap}
                value={regData.studentName}
                onChangeText={(text) => setRegData({ ...regData, studentName: text })}
                wrapperStyle={[styles.eliteInput, { backgroundColor: COLORS.success + '05', borderColor: COLORS.success }]}
                inputStyle={{ color: colors.text }}
              />
            )}
            {error ? <Text style={styles.hubErrorText}>{error}</Text> : null}
            <Button title="Continue Process" onPress={handleRegisterNext} style={styles.portalActionBtn} />
          </View>
        );

      case 'demo':
        return (
          <View style={styles.formArea}>
            <View style={styles.stepHeader}>
              <Text style={[styles.stepTitle, { color: COLORS.primary }]}>Configure Elite Demo</Text>
              <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>Pedagogical request for {regData.studentName}</Text>
            </View>
            <Input
              label="Academic Class / Grade"
              placeholder="Grade 10 / JEE Prep"
              icon={GraduationCap}
              value={demoData.grade}
              onChangeText={(text) => setDemoData({ ...demoData, grade: text })}
              wrapperStyle={[styles.eliteInput, { backgroundColor: colors.background, borderColor: colors.border }]}
            />
            <Input
              label="Subject of Interest"
              placeholder="Adv. Physics, Mathematics"
              icon={ShieldCheck}
              value={demoData.subjects}
              onChangeText={(text) => setDemoData({ ...demoData, subjects: text })}
              wrapperStyle={[styles.eliteInput, { backgroundColor: colors.background, borderColor: colors.border }]}
            />
            <Input
              label="Preferred Window"
              placeholder="e.g. Weekdays 5:00 PM"
              icon={Clock}
              value={demoData.time}
              onChangeText={(text) => setDemoData({ ...demoData, time: text })}
              wrapperStyle={[styles.eliteInput, { backgroundColor: colors.background, borderColor: colors.border }]}
            />
            {error ? <Text style={styles.hubErrorText}>{error}</Text> : null}
            <Button title="Transmit Demo Request" onPress={handleDemoSubmit} style={[styles.portalActionBtn, { backgroundColor: COLORS.success, shadowColor: COLORS.success }]} />
          </View>
        );

    }
  };

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <View style={styles.backdrop}>
        <View style={[styles.gradientBase, { backgroundColor: colors.background }]} />
        <View style={[styles.focusBloom, styles.bloomTop, { backgroundColor: COLORS.primary, opacity: isDark ? 0.12 : 0.05 }]} />
        <View style={[styles.focusBloom, styles.bloomBottom, { backgroundColor: COLORS.accent, opacity: isDark ? 0.12 : 0.05 }]} />
      </View>

      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

            <View style={styles.portalHeader}>
              <View style={[styles.portalLogoWrapper, { backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'white', borderColor: colors.border }]}>
                <Image source={App_Icon} style={styles.logo} />
                <View style={[styles.logoActiveRing, { borderColor: COLORS.primary }]} />
              </View>
              <Text style={styles.portalTitle}>Elite Secure Portal</Text>
              <Text style={[styles.portalSubtitle, { color: colors.textSecondary }]}>Transactional Pedagogical Access</Text>
            </View>

            <View style={[styles.authHub, { borderColor: colors.border }]}>
              {renderStep()}
            </View>

            {step === 'phone' && (
              <View style={styles.proxySection}>
                <View style={styles.proxyHeader}>
                  <View style={[styles.proxyDot, { backgroundColor: COLORS.primary }]} />
                  <Text style={[styles.proxyHeaderText, { color: colors.textSecondary }]}>INSTITUTIONAL PROXIES</Text>
                </View>
                <View style={styles.proxyGrid}>
                  {knownUsers.map((u, i) => (
                    <TouchableOpacity key={i} style={[styles.proxyCard, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={() => setPhone(u.phone)}>
                      <Text style={[styles.proxyLabel, { color: colors.text }]}>{u.role.toUpperCase()}</Text>
                      <Text style={[styles.proxyPhone, { color: colors.textSecondary }]}>{u.phone}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            <View style={styles.portalFooter}>
              <Text style={[styles.footerInfo, { color: colors.textSecondary }]}>Validated institutional access only. Encrypted channel.</Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  gradientBase: {
    ...StyleSheet.absoluteFillObject,
  },
  focusBloom: {
    position: 'absolute',
    width: 400,
    height: 400,
    borderRadius: 200,
  },
  bloomTop: {
    top: -100,
    right: -100,
  },
  bloomBottom: {
    bottom: -150,
    left: -100,
  },
  scrollContent: {
    paddingHorizontal: 28,
    paddingTop: 64,
    paddingBottom: 60,
    minHeight: height,
    justifyContent: 'center',
  },
  portalHeader: {
    alignItems: 'center',
    marginBottom: 48,
  },
  portalLogoWrapper: {
    width: 90,
    height: 90,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    marginBottom: 20,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
  },
  logo: {
    width: 64,
    height: 64,
    resizeMode: 'contain',
  },
  logoActiveRing: {
    position: 'absolute',
    width: 106,
    height: 106,
    borderRadius: 36,
    borderWidth: 2,
    opacity: 0.1,
  },
  portalTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
    letterSpacing: -1,
  },
  portalSubtitle: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 3,
  },
  authHub: {
    borderRadius: 32,
    borderWidth: 1.5,
    overflow: 'hidden',
    marginBottom: 40,
  },
  formArea: {
    padding: 28,
    backgroundColor: 'transparent',
  },
  stepHeader: {
    marginBottom: 28,
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: -0.8,
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '500',
  },
  eliteInput: {
    marginBottom: 16,
    borderWidth: 1,
    borderRadius: 20,
    height: 64,
  },
  portalActionBtn: {
    height: 64,
    borderRadius: 20,
    marginTop: 12,
  },
  hubErrorText: {
    color: COLORS.error,
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 16,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeGraphic: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    alignSelf: 'center',
    position: 'relative',
  },
  welcomeBloom: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 40,
    opacity: 0.1,
  },
  microLabel: {
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
  },
  roleGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 28,
  },
  roleCard: {
    flex: 1,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  roleLabel: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
  proxySection: {
    marginBottom: 48,
    paddingHorizontal: 4,
  },
  proxyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  proxyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  proxyHeaderText: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },
  proxyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  proxyCard: {
    width: (width - 56 - 44) / 2, // Accounting for horizontal padding (28*2) and gap (12) and section padding
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  proxyLabel: {
    fontSize: 11,
    fontWeight: '900',
  },
  proxyPhone: {
    fontSize: 12,
    fontWeight: '500',
  },
  portalFooter: {
    alignItems: 'center',
    opacity: 0.4,
    paddingBottom: 20,
  },
  footerInfo: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
  }
});

