import { Dimensions, StyleSheet } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  primary: '#ef9b11',
  primaryLight: 'rgba(239, 155, 17, 0.2)',
  secondary: '#383536',
  accent: '#ffa9f9',
  accentLight: 'rgba(255, 169, 249, 0.2)',
  white: '#ffffff',
  black: '#383536',
  slate: '#64748b',
  success: '#10b981',
  error: '#ef4444',
  warning: '#ef9b11',

  // Unified Role Colors
  student: '#739efb',
  tutor: '#42c2d8',
  parent: '#f65366',
  admin: '#ef9b11',

  // Gradients
  gradientStart: '#fff7ad',
  gradientEnd: '#ffa9f9',

  // Utility
  border: '#e2e8f0',
  shadow: 'rgba(0, 0, 0, 0.05)',
};

export const THEMES = {
  light: {
    background: '#f8fafc',
    surface: '#ffffff',
    text: '#383536',
    textSecondary: '#64748b',
    border: '#e2e8f0',
    card: '#ffffff',
    glass: 'rgba(255, 255, 255, 0.7)',
    shadow: 'rgba(0, 0, 0, 0.05)',
  },
  dark: {
    background: '#383536',
    surface: '#4b4849',
    text: '#f8fafc',
    textSecondary: '#94a3b8',
    border: '#4d4a4b',
    card: '#4b4849',
    glass: 'rgba(56, 53, 54, 0.7)',
    shadow: 'rgba(0, 0, 0, 0.3)',
  }
};

export const SIZES = {
  padding: 16,
  margin: 16,
  radius: 12,
  radiusXL: 24,
  radiusFull: 9999,
  width,
  height,
  isSmallDevice: width < 375,
};

export const COMMON_STYLES = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
  },
  shadowLg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceBetween: {
    justifyContent: 'space-between',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  }
});
