import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  Clock,
  GraduationCap,
  KeyRound,
  Mail,
  Phone,
  ShieldCheck,
  UserRound,
  RotateCcw
} from 'lucide-react-native';
import { useState, useEffect } from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import App_Icon from '../../assets/images/app_icon.png';
import { Button, Input } from '../../src/components/UI';
import { useAuth, SafeStorage } from '../../src/context/AuthContext';
import { useTheme } from '../../src/context/ThemeContext';
import { COLORS } from '../../src/theme/constants';
import * as authService from '../../src/services/authService';
import { normalizePhoneNumber, isValidPhoneNumber, formatPhoneNumberForDisplay } from '../../src/utils/phoneNormalization';

const { width, height } = Dimensions.get('window');

export default function LoginScreen() {
  const { colors, isDark } = useTheme();
  const { loginWithOTP } = useAuth();

  // Workflow Steps: 'phone' | 'otp'
  const [step, setStep] = useState('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Form Data
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  // Resend OTP timer
  const [canResendOtp, setCanResendOtp] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  // Load saved phone on mount
  useEffect(() => {
    loadSavedPhone();
  }, []);

  // Timer for resend OTP countdown
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => {
        setResendCountdown(resendCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (resendCountdown === 0 && !canResendOtp && step === 'otp') {
      setCanResendOtp(true);
    }
  }, [resendCountdown, step, canResendOtp]);

  const loadSavedPhone = async () => {
    try {
      const savedPhone = await authService.getSavedPhoneNumber();
      if (savedPhone) {
        setPhone(savedPhone);
      }
    } catch (err) {
      console.error('Failed to load saved phone:', err);
    }
  };

  const handleRequestOTP = async () => {
    // Clear previous messages
    setError('');
    setSuccessMessage('');

    // Validate phone
    if (!phone.trim()) {
      setError('Phone number is required');
      return;
    }

    if (!isValidPhoneNumber(phone)) {
      setError('Enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      // Normalize phone number
      const normalizedPhone = normalizePhoneNumber(phone);

      // Call backend API
      const response = await authService.requestOTP(normalizedPhone);

      if (response.success) {
        // Save phone for future logins
        await authService.storePhoneNumber(normalizedPhone);

        // Move to OTP step
        setStep('otp');
        setOtp('');
        setSuccessMessage(response.message || 'OTP sent successfully');
        
        // Start resend timer (30 seconds)
        setCanResendOtp(false);
        setResendCountdown(30);

        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setError(response.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError(err.message || 'Failed to send OTP. Please try again.');
      console.error('Request OTP error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    // Clear previous messages
    setError('');
    setSuccessMessage('');

    // Validate OTP
    if (!otp.trim()) {
      setError('OTP is required');
      return;
    }

    if (otp.length !== 6) {
      setError('OTP must be 6 digits');
      return;
    }

    setLoading(true);
    try {
      const normalizedPhone = normalizePhoneNumber(phone);

      // Call backend API
      const response = await authService.verifyOTP(normalizedPhone, otp);

      if (response.success && response.data) {
        const { user, accessToken, refreshToken } = response.data;

        // Prepare user data
        const userData = {
          id: user.id,
          name: user.name,
          role: user.role,
          email: user.email || '',
          phone: normalizedPhone,
          timezone: user.timezone || 'Asia/Kolkata',
        };

        // Use AuthContext's loginWithOTP which sets user state and stores data
        // This will automatically trigger the redirect in AuthContext's useEffect
        await loginWithOTP(userData);

        setSuccessMessage('Login successful! Redirecting...');
        
        // No need for manual redirect - AuthContext will handle it automatically
      } else {
        setError(response.message || 'Failed to verify OTP');
      }
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please try again.');
      console.error('Verify OTP error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!canResendOtp) return;

    setError('');
    setSuccessMessage('');
    setLoading(true);

    try {
      const normalizedPhone = normalizePhoneNumber(phone);
      const response = await authService.requestOTP(normalizedPhone);

      if (response.success) {
        setSuccessMessage('OTP resent successfully');
        setOtp('');
        setCanResendOtp(false);
        setResendCountdown(30);

        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setError(response.message || 'Failed to resend OTP');
      }
    } catch (err) {
      setError(err.message || 'Failed to resend OTP');
      console.error('Resend OTP error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePhone = () => {
    setStep('phone');
    setOtp('');
    setError('');
    setSuccessMessage('');
    setCanResendOtp(false);
    setResendCountdown(0);
  };

  const renderStep = () => {
    switch (step) {
      case 'phone':
        return (
          <View style={styles.formArea}>
            <View style={styles.stepHeader}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>Sign In</Text>
              <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>
                Enter your mobile number to get started
              </Text>
            </View>

            <Input
              label="Mobile Number"
              placeholder="98765 43210"
              icon={Phone}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              editable={!loading}
              wrapperStyle={[
                styles.eliteInput,
                { backgroundColor: colors.background, borderColor: colors.border }
              ]}
              inputStyle={{ color: colors.text }}
            />

            {error && <Text style={styles.hubErrorText}>{error}</Text>}
            {successMessage && <Text style={styles.successText}>{successMessage}</Text>}

            <Button
              title={loading ? 'Sending OTP...' : 'Send OTP'}
              onPress={handleRequestOTP}
              disabled={loading}
              style={styles.portalActionBtn}
            />

            <Text style={[styles.helpText, { color: colors.textSecondary }]}>
              We'll send you a one-time password (OTP) to verify your number.
            </Text>
          </View>
        );

      case 'otp':
        return (
          <View style={styles.formArea}>
            <TouchableOpacity
              onPress={handleChangePhone}
              disabled={loading}
              style={styles.backBtn}
            >
              <ArrowLeft size={18} color={colors.textSecondary} />
              <Text style={{ color: colors.textSecondary, marginLeft: 8, fontWeight: '700', fontSize: 12 }}>
                CHANGE NUMBER
              </Text>
            </TouchableOpacity>

            <View style={styles.stepHeader}>
              <Text style={[styles.stepTitle, { color: colors.text }]}>Verify OTP</Text>
              <Text style={[styles.stepSubtitle, { color: colors.textSecondary }]}>
                Enter the 6-digit code sent to{'\n'}
                <Text style={{ fontWeight: '700' }}>{formatPhoneNumberForDisplay(phone)}</Text>
              </Text>
            </View>

            <Input
              label="One-Time Password"
              placeholder="0 0 0 0 0 0"
              icon={KeyRound}
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={6}
              editable={!loading}
              wrapperStyle={[
                styles.eliteInput,
                { backgroundColor: colors.background, borderColor: colors.border }
              ]}
              inputStyle={{
                color: colors.text,
                letterSpacing: 8,
                textAlign: 'center',
                fontSize: 22
              }}
            />

            {error && <Text style={styles.hubErrorText}>{error}</Text>}
            {successMessage && <Text style={styles.successText}>{successMessage}</Text>}

            <Button
              title={loading ? 'Verifying...' : 'Verify & Login'}
              onPress={handleVerifyOTP}
              disabled={loading}
              style={styles.portalActionBtn}
            />

            <View style={styles.resendSection}>
              {!canResendOtp && resendCountdown > 0 ? (
                <Text style={[styles.resendText, { color: colors.textSecondary }]}>
                  Resend OTP in <Text style={{ color: COLORS.primary, fontWeight: '700' }}>{resendCountdown}s</Text>
                </Text>
              ) : (
                <TouchableOpacity
                  onPress={handleResendOTP}
                  disabled={!canResendOtp || loading}
                  style={styles.resendButton}
                >
                  <RotateCcw size={14} color={COLORS.primary} />
                  <Text style={[styles.resendButtonText, { color: COLORS.primary }]}>
                    Resend OTP
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <Text style={[styles.helpText, { color: colors.textSecondary }]}>
              Didn't receive the code? Check your SMS messages or try resending.
            </Text>
          </View>
        );
    }
  };

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <View style={styles.backdrop}>
        <View style={[styles.gradientBase, { backgroundColor: colors.background }]} />
        <View
          style={[
            styles.focusBloom,
            styles.bloomTop,
            { backgroundColor: COLORS.primary, opacity: isDark ? 0.12 : 0.05 }
          ]}
        />
        <View
          style={[
            styles.focusBloom,
            styles.bloomBottom,
            { backgroundColor: COLORS.accent, opacity: isDark ? 0.12 : 0.05 }
          ]}
        />
      </View>

      <SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            scrollEnabled={step === 'phone'}
          >
            <View style={styles.portalHeader}>
              <View
                style={[
                  styles.portalLogoWrapper,
                  {
                    backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'white',
                    borderColor: colors.border
                  }
                ]}
              >
                <Image source={App_Icon} style={styles.logo} />
                <View style={[styles.logoActiveRing, { borderColor: COLORS.primary }]} />
              </View>
              <Text style={styles.portalTitle}>My Home Tutoring</Text>
              <Text style={[styles.portalSubtitle, { color: colors.textSecondary }]}>
                Secure Authentication Portal
              </Text>
            </View>

            <View style={[styles.authHub, { borderColor: colors.border }]}>
              {renderStep()}
            </View>

            <View style={styles.portalFooter}>
              <Text style={[styles.footerInfo, { color: colors.textSecondary }]}>
                Your data is encrypted and secure
              </Text>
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
  successText: {
    color: COLORS.success,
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
  resendSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  resendText: {
    fontSize: 12,
    fontWeight: '600',
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(239, 155, 17, 0.05)',
    gap: 6,
  },
  resendButtonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  helpText: {
    fontSize: 11,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 16,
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

