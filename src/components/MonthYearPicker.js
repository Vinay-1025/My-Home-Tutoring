import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  Dimensions 
} from 'react-native';
import { X } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { COLORS } from '../theme/constants';

const { width } = Dimensions.get('window');

/**
 * Universal Month/Year Picker Modal
 * Used across Student, Parent, and Tutor roles for standardized date context switching.
 */
export const MonthYearPicker = ({ 
  visible, 
  onClose, 
  currentDate, 
  onSelect 
}) => {
  const { colors, isDark } = useTheme();

  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  const years = [2024, 2025, 2026, 2027];

  const handleYearSelect = (year) => {
    const newDate = new Date(currentDate);
    newDate.setFullYear(year);
    onSelect(newDate.getMonth(), year);
  };

  const handleMonthSelect = (month) => {
    onSelect(month, currentDate.getFullYear());
  };

  const handleReturnToday = () => {
    const today = new Date();
    onSelect(today.getMonth(), today.getFullYear());
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <TouchableOpacity
          style={styles.modalBlur}
          activeOpacity={1}
          onPress={onClose}
        />
        <View style={[styles.pickerBackdrop, { backgroundColor: colors.surface }]}>
          <View style={styles.pickerHeader}>
            <Text style={[styles.pickerTitle, { color: colors.text }]}>Jump to Date</Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.pickerContent}>
            <Text style={[styles.pickerSubLabel, { color: colors.textSecondary }]}>Select Year</Text>
            <View style={styles.yearGrid}>
              {years.map(y => (
                <TouchableOpacity
                  key={y}
                  style={[
                    styles.yearBtn, 
                    { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9', borderColor: colors.border },
                    currentDate.getFullYear() === y && [styles.activeSelect, { backgroundColor: COLORS.primary, borderColor: COLORS.primary }]
                  ]}
                  onPress={() => handleYearSelect(y)}
                >
                  <Text style={[styles.selectText, { color: colors.text }, currentDate.getFullYear() === y && styles.textWhite]}>{y}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.pickerSubLabel, { color: colors.textSecondary }]}>Select Month</Text>
            <View style={styles.monthGrid}>
              {months.map((m, i) => (
                <TouchableOpacity
                  key={m}
                  style={[
                    styles.monthBtn, 
                    { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9', borderColor: colors.border },
                    currentDate.getMonth() === i && [styles.activeSelect, { backgroundColor: COLORS.primary, borderColor: COLORS.primary }]
                  ]}
                  onPress={() => handleMonthSelect(i)}
                >
                  <Text style={[styles.selectText, { color: colors.text }, currentDate.getMonth() === i && styles.textWhite]}>{m}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={[styles.resetBtn, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc', borderColor: colors.border }]}
            onPress={handleReturnToday}
          >
            <Text style={[styles.resetText, { color: COLORS.primary }]}>Return to Today</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: { 
    flex: 1, 
    justifyContent: 'flex-end' 
  },
  modalBlur: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(0,0,0,0.5)' 
  },
  pickerBackdrop: { 
    borderTopLeftRadius: 32, 
    borderTopRightRadius: 32, 
    padding: 24, 
    paddingBottom: 40,
    maxHeight: '90%',
  },
  pickerHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 24 
  },
  pickerTitle: { 
    fontSize: 20, 
    fontWeight: 'bold' 
  },
  pickerContent: { 
    marginBottom: 16 
  },
  pickerSubLabel: { 
    fontSize: 12, 
    fontWeight: '800', 
    textTransform: 'uppercase', 
    letterSpacing: 1, 
    marginBottom: 12 
  },
  yearGrid: { 
    flexDirection: 'row', 
    gap: 12, 
    marginBottom: 24 
  },
  yearBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  monthGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 8 
  },
  monthBtn: {
    width: (width - 48 - 8 * 3) / 4,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  activeSelect: {
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  selectText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  textWhite: {
    color: 'white',
  },
  resetBtn: { 
    height: 56, 
    borderRadius: 16, 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderWidth: 1 
  },
  resetText: { 
    fontSize: 15, 
    fontWeight: 'bold' 
  }
});
