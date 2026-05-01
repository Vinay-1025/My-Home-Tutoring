import React from 'react';
import { StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import EliteChat from '../../src/features/chat/EliteChat';
import { COLORS } from '../../src/theme/constants';

export default function TutorChat() {
  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <EliteChat containerStyle={{ backgroundColor: 'transparent' }} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
});
