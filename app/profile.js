import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Shield,
  UserPlus,
  X
} from 'lucide-react-native';
import React from 'react';
import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { Button, Card } from '../src/components/UI';
import { useAuth } from '../src/context/AuthContext';
import { useTheme } from '../src/context/ThemeContext';
import { COLORS } from '../src/theme/constants';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const { user, logout, selectedChildId, setSelectedChildId } = useAuth();
  const { colors, isDark, toggleTheme } = useTheme();
  const router = useRouter();
  const { mode } = useLocalSearchParams();

  const isParent = user?.role?.toLowerCase() === 'parent';
  const children = user?.children || [];

  // Current active resident
  const selectedChild = children.find(c => c.id === (selectedChildId || children[0]?.id)) || children[0];

  const [isEditing, setIsEditing] = React.useState(false);
  const [isAddStudentVisible, setIsAddStudentVisible] = React.useState(mode === 'add_student');
  const [newStudent, setNewStudent] = React.useState({ name: '', grade: '', school: '' });

  // Profile States (for the selected resident)
  const [editedName, setEditedName] = React.useState('');
  const [editedEmail, setEditedEmail] = React.useState('');
  const [editedGrade, setEditedGrade] = React.useState('');

  // Synchronize with selected resident
  React.useEffect(() => {
    if (selectedChild) {
      setEditedName(selectedChild.name);
      setEditedEmail(`${selectedChild.name.toLowerCase().replace(' ', '.')}@institutional.elite`);
      setEditedGrade(selectedChild.grade || 'Grade 10');
    }
  }, [selectedChild]);

  const handleSave = () => {
    // Simulation: Save artifact updates for the student
    setIsEditing(false);
  };

  const settingsItems = [
    // { 
    //   id: 'theme', 
    //   title: 'Dark Mode', 
    //   icon: isDark ? Moon : Sun, 
    //   type: 'toggle', 
    //   value: isDark, 
    //   onPress: toggleTheme,
    //   color: COLORS.primary 
    // },
    {
      id: 'notif',
      title: 'Notifications',
      icon: Bell,
      value: 'Enabled',
      onPress: () => { },
      color: COLORS.secondary
    },
    {
      id: 'privacy',
      title: 'Security & Privacy',
      icon: Shield,
      onPress: () => { },
      color: COLORS.success
    },
  ];

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      <View style={[styles.header]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>
          {isEditing ? 'Modify Artifacts' : 'Identity Vault'}
        </Text>
        {isParent && !isEditing ? (
          <TouchableOpacity onPress={() => setIsAddStudentVisible(true)} style={styles.headerActionBtn}>
            <UserPlus size={22} color={COLORS.primary} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 40 }} />
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* Managed Resident Switcher */}
        {isParent && !isEditing && children.length > 0 && (
          <View style={styles.switcherSection}>
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Managed Institutional Residents</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.switcherList}>
              {children.map((child) => (
                <TouchableOpacity
                  key={child.id}
                  onPress={() => setSelectedChildId(child.id)}
                  style={[styles.switcherCard, selectedChildId === child.id && { borderColor: COLORS.primary, backgroundColor: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)' }]}
                >
                  <Image source={{ uri: `https://i.pravatar.cc/150?u=${child.id}` }} style={styles.switcherImg} />
                  <Text style={[styles.switcherName, { color: colors.text }]}>{child.name.split(' ')[0]}</Text>
                  {selectedChildId === child.id && <View style={styles.activeDot} />}
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                onPress={() => setIsAddStudentVisible(true)}
                style={[styles.switcherCard, { borderStyle: 'dashed', borderColor: colors.border }]}
              >
                <View style={[styles.switcherImg, { backgroundColor: COLORS.primary + '10', alignItems: 'center', justifyContent: 'center' }]}>
                  <UserPlus size={20} color={COLORS.primary} />
                </View>
                <Text style={[styles.switcherName, { color: COLORS.primary }]}>Enroll</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        )}

        {/* Selected Identity Profile (Student) */}
        <View style={styles.identitySection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: `https://i.pravatar.cc/150?u=${selectedChild?.id || 'new'}` }}
              style={[styles.avatar, { borderColor: colors.surface }]}
            />
          </View>

          {isEditing ? (
            <View style={styles.editControls}>
              <View style={[styles.inputBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.microLabel, { color: colors.textSecondary }]}>LEGAL NAME</Text>
                <TextInput
                  value={editedName}
                  onChangeText={setEditedName}
                  style={[styles.identityInput, { color: colors.text }]}
                />
              </View>

              <View style={[styles.inputBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.microLabel, { color: colors.textSecondary }]}>CURRENT GRADE</Text>
                <TextInput
                  value={editedGrade}
                  onChangeText={setEditedGrade}
                  style={[styles.identityInput, { color: colors.text }]}
                />
              </View>

              <View style={[styles.inputBox, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Text style={[styles.microLabel, { color: colors.textSecondary }]}>INSTITUTIONAL EMAIL</Text>
                <TextInput
                  value={editedEmail}
                  onChangeText={setEditedEmail}
                  style={[styles.identityInput, { color: colors.text }]}
                />
              </View>

              <View style={styles.saveRow}>
                <TouchableOpacity onPress={() => setIsEditing(false)} style={[styles.cancelBtn, { borderColor: colors.border }]}>
                  <Text style={[styles.cancelBtnText, { color: colors.textSecondary }]}>Discard</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSave} style={[styles.saveBtn, { backgroundColor: COLORS.primary }]}>
                  <Text style={styles.saveBtnText}>Save Artifacts</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <>
              <Text style={[styles.userName, { color: colors.text }]}>{selectedChild?.name || 'Resident Identity'}</Text>
              <View style={[styles.roleBadge, { backgroundColor: isDark ? 'rgba(59, 130, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)' }]}>
                <Text style={[styles.roleText, { color: COLORS.primary }]}>
                  STUDENT
                </Text>
              </View>
              <Text style={{ color: colors.textSecondary, marginTop: 4, fontWeight: '600' }}>{selectedChild?.grade || 'Unassigned Grade'}</Text>

              <TouchableOpacity onPress={() => setIsEditing(true)} style={styles.editLink}>
                <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Modify Resident Artifacts</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {!isEditing && (
          <View style={styles.section}>
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Institutional Configuration</Text>
            <Card style={styles.settingsCard}>
              {settingsItems.map((item, idx) => (
                <View key={item.id}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={item.onPress}
                    style={styles.settingItem}
                  >
                    <View style={[styles.iconWrapper, { backgroundColor: `${item.color}10` }]}>
                      <item.icon size={20} color={item.color} />
                    </View>
                    <View style={styles.settingInfo}>
                      <Text style={[styles.settingTitle, { color: colors.text }]}>{item.title}</Text>
                      {item.value && typeof item.value === 'string' && (
                        <Text style={[styles.settingValue, { color: colors.textSecondary }]}>{item.value}</Text>
                      )}
                    </View>
                    {item.type === 'toggle' ? (
                      <Switch
                        value={item.value}
                        onValueChange={item.onPress}
                        trackColor={{ false: colors.border, true: COLORS.primary }}
                        thumbColor="white"
                      />
                    ) : (
                      <ChevronRight size={18} color={colors.textSecondary} />
                    )}
                  </TouchableOpacity>
                  {idx < settingsItems.length - 1 && (
                    <View style={[styles.divider, { backgroundColor: colors.border }]} />
                  )}
                </View>
              ))}
            </Card>
          </View>
        )}

        {!isEditing && (
          <View style={styles.section}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={logout}
              style={[styles.logoutBtnFull, { backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.05)' }]}
            >
              <LogOut size={20} color={COLORS.error} />
              <Text style={[styles.logoutText, { color: COLORS.error }]}>Terminate Session</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.footer}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>Wemade Logix Elite v1.4.2</Text>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>Forensic UI Synchronized</Text>
        </View>
      </ScrollView>

      {/* Enroll Student Modal */}
      <Modal visible={isAddStudentVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.modalBlur}
            onPress={() => { setIsAddStudentVisible(false); router.setParams({ mode: undefined }); }}
          />
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={styles.modalHeaderElite}>
              <View>
                <Text style={[styles.modalTitleElite, { color: colors.text }]}>Resident Enrollment</Text>
                <Text style={{ fontSize: 12, color: colors.textSecondary, fontWeight: '600' }}>Add identity to your portal</Text>
              </View>
              <TouchableOpacity onPress={() => setIsAddStudentVisible(false)} style={styles.closeBtn}>
                <X size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={styles.modalInputGroup}>
              <Text style={[styles.modalInputLabel, { color: colors.textSecondary }]}>Student Name</Text>
              <TextInput
                placeholder="e.g. Maya Pierce"
                placeholderTextColor={colors.textSecondary}
                style={[styles.modalInputElite, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                value={newStudent.name}
                onChangeText={(text) => setNewStudent({ ...newStudent, name: text })}
              />
            </View>

            <View style={styles.modalInputGroup}>
              <Text style={[styles.modalInputLabel, { color: colors.textSecondary }]}>Grade / Class</Text>
              <TextInput
                placeholder="e.g. Grade 9"
                placeholderTextColor={colors.textSecondary}
                style={[styles.modalInputElite, { backgroundColor: colors.background, borderColor: colors.border, color: colors.text }]}
                value={newStudent.grade}
                onChangeText={(text) => setNewStudent({ ...newStudent, grade: text })}
              />
            </View>

            <Button
              title="Authorize Enrollment"
              onPress={() => setIsAddStudentVisible(false)}
              style={styles.modalEnrollBtn}
              disabled={!newStudent.name || !newStudent.grade}
            />
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 100,
    paddingTop: 45,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerActionBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  identitySection: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 35,
    borderWidth: 4,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'white',
  },
  switcherSection: {
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  switcherList: {
    paddingHorizontal: 24,
    gap: 16,
    paddingTop: 4,
  },
  switcherCard: {
    width: 85,
    padding: 12,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
    position: 'relative',
  },
  switcherImg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    marginBottom: 8,
  },
  switcherName: {
    fontSize: 11,
    fontWeight: '700',
  },
  activeDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  editControls: {
    width: '100%',
    paddingHorizontal: 24,
  },
  inputBox: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  microLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 4,
  },
  identityInput: {
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 0,
  },
  saveRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelBtn: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  cancelBtnText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  saveBtn: {
    flex: 2,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  editLink: {
    marginTop: 12,
    paddingVertical: 8,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  roleBadge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingBottom: 20,
  },
  studentRegistryCard: {
    padding: 8,
    borderRadius: 24,
  },
  studentRegistryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 16,
  },
  registryAvatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
  },
  registryName: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  registryMeta: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: '600',
  },
  registryDivider: {
    height: 1,
    marginHorizontal: 12,
    opacity: 0.05,
  },
  emptyRegistry: {
    padding: 24,
    alignItems: 'center',
  },
  settingsCard: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingValue: {
    fontSize: 13,
    marginTop: 2,
  },
  divider: {
    height: 1,
    opacity: 0.5,
  },
  logoutBtnFull: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 60,
    borderRadius: 20,
    gap: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    opacity: 0.5,
  },
  versionText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  modalBlur: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContent: {
    borderRadius: 32,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeaderElite: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  modalTitleElite: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalInputGroup: {
    marginBottom: 20,
  },
  modalInputLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  modalInputElite: {
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontSize: 14,
  },
  modalEnrollBtn: {
    height: 56,
    borderRadius: 16,
    marginTop: 8,
    backgroundColor: COLORS.primary,
  }
});
