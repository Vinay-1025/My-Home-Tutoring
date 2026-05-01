import React from 'react';
import { Link, Stack } from 'expo-router';
import { StyleSheet, View, Text } from 'react-native';
import { useTheme } from '../src/context/ThemeContext';
import { COLORS } from '../src/theme/constants';
import { ShieldAlert } from 'lucide-react-native';

export default function NotFoundScreen() {
  const { colors, isDark } = useTheme();

  return (
    <>
      <Stack.Screen options={{ title: 'Vector Lost' }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.iconBox, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : '#fee2e2' }]}>
          <ShieldAlert size={48} color={COLORS.error} />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Destination Unreachable</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>The requested coordinate does not exist within the current platform architecture.</Text>

        <Link href="/" style={[styles.link, { backgroundColor: COLORS.primary }]}>
          <Text style={styles.linkText}>Return to Command Center</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  iconBox: {
    width: 100,
    height: 100,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: -0.5,
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
  },
  link: {
    paddingHorizontal: 32,
    paddingVertical: 18,
    borderRadius: 20,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
  linkText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});
