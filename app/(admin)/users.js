import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions, TextInput } from 'react-native';
import { Card, Input, StatusBadge } from '../../src/components/UI';
import { COLORS } from '../../src/theme/constants';
import { 
  Search, 
  Filter, 
  Mail, 
  Shield, 
  User, 
  GraduationCap, 
  UsersRound,
  MoreVertical,
  ChevronRight,
  UserCheck,
  UserX,
  Phone,
  MessageSquare
} from 'lucide-react-native';
import { useTheme } from '../../src/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function UsersScreen() {
  const { colors, isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  
  const allUsers = [
    { id: '1', name: 'Alex Johnson', role: 'student', email: 'student@tutoring.com', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=alex', color: COLORS.primary },
    { id: '2', name: 'Dr. Sarah Smith', role: 'tutor', email: 'tutor@tutoring.com', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=sarah', color: COLORS.secondary },
    { id: '3', name: 'Robert Wilson', role: 'parent', email: 'parent@tutoring.com', status: 'Active', avatar: 'https://i.pravatar.cc/150?u=robert', color: COLORS.primary },
    { id: '4', name: 'Maria Garcia', role: 'student', email: 'm.garcia@edu.com', status: 'Inactive', avatar: 'https://i.pravatar.cc/150?u=maria', color: COLORS.primary },
    { id: '5', name: 'James Wilson', role: 'tutor', email: 'j.wilson@edu.com', status: 'Pending', avatar: 'https://i.pravatar.cc/150?u=james', color: COLORS.secondary },
  ];

  const filteredUsers = allUsers.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleIcon = (role) => {
    switch (role) {
      case 'student': return GraduationCap;
      case 'tutor': return UsersRound;
      case 'parent': return User;
      default: return Shield;
    }
  };

  return (
    <LinearGradient colors={[COLORS.primaryLight, COLORS.accentLight]} style={styles.container}>
      {/* High-Fidelity Search Hub - Unified Brand */}
      <View style={[styles.searchHeader, { backgroundColor: colors.background }]}>
        <View style={styles.searchContainer}>
          <View style={[styles.searchInner, { backgroundColor: colors.surface, shadowColor: colors.shadow }]}>
            <Search size={18} color={COLORS.primary} />
            <TextInput 
              placeholder="Audit system residents..." 
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={[styles.searchInput, { color: colors.text }]}
              placeholderTextColor={colors.textSecondary}
            />
          </View>
          <TouchableOpacity style={[styles.filterBtn, { backgroundColor: COLORS.primary, shadowColor: COLORS.primary }]}>
            <Filter size={18} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.rosterSection}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Resident Roster</Text>
            <View style={[styles.userCountBadge, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.userCountText, { color: COLORS.primary }]}>{allUsers.length} ASSETS LOGGED</Text>
            </View>
          </View>

          {filteredUsers.map((u) => {
            const RoleIcon = getRoleIcon(u.role);
            const accent = u.role === 'student' || u.role === 'parent' ? COLORS.primary : COLORS.secondary;
            
            return (
              <TouchableOpacity key={u.id} style={[styles.userCardElite, { backgroundColor: colors.surface, shadowColor: colors.shadow }]} activeOpacity={0.9}>
                <View style={[styles.cardBloom, { backgroundColor: accent, opacity: isDark ? 0.08 : 0.03 }]} />
                
                <View style={styles.cardHeader}>
                  <View style={styles.avatarWrapper}>
                    <Image source={{ uri: u.avatar }} style={[styles.avatarElite, { borderColor: isDark ? colors.background : '#f1f5f9' }]} />
                    <View style={[styles.roleIndicator, { backgroundColor: accent, borderColor: isDark ? colors.surface : 'white' }]}>
                      <RoleIcon size={10} color="white" />
                    </View>
                  </View>
                  
                  <View style={styles.userInfo}>
                    <View style={styles.nameRow}>
                      <Text style={[styles.userName, { color: colors.text }]} numberOfLines={1}>{u.name}</Text>
                      <StatusBadge 
                        label={u.status} 
                        type={u.status === 'Active' ? 'success' : u.status === 'Pending' ? 'warning' : 'error'} 
                      />
                    </View>
                    <View style={styles.emailRow}>
                      <Mail size={12} color={colors.textSecondary} />
                      <Text style={[styles.userEmail, { color: colors.textSecondary }]} numberOfLines={1}>{u.email}</Text>
                    </View>
                  </View>
                </View>

                <View style={[styles.quickActionHub, { backgroundColor: colors.background }]}>
                  <View style={styles.auditStats}>
                    <View style={styles.auditItem}>
                      <Text style={[styles.auditLabel, { color: colors.textSecondary }]}>Engagement</Text>
                      <Text style={[styles.auditValue, { color: colors.text }]}>OPTIMAL</Text>
                    </View>
                    <View style={[styles.auditDivider, { backgroundColor: colors.border }]} />
                    <View style={styles.auditItem}>
                      <Text style={[styles.auditLabel, { color: colors.textSecondary }]}>Compliance</Text>
                      <Text style={[styles.auditValue, { color: accent }]}>VERIFIED</Text>
                    </View>
                  </View>
                  
                  <View style={styles.actionPills}>
                    <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                      <MessageSquare size={16} color={colors.textSecondary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: u.status === 'Pending' ? COLORS.primary : colors.surface, borderColor: u.status === 'Pending' ? COLORS.primary : colors.border }]}>
                      <UserCheck size={16} color={u.status === 'Pending' ? 'white' : colors.textSecondary} />
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.actionIconBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                      <ChevronRight size={18} color={accent} />
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: 60 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchHeader: {
    paddingTop: 12,
    paddingHorizontal: 24,
    paddingBottom: 8,
    zIndex: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 10,
    padding: 0,
  },
  filterBtn: {
    backgroundColor: COLORS.primary,
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  scrollContent: {
    paddingTop: 24,
  },
  rosterSection: {
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: -0.4,
  },
  userCountBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  userCountText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  userCardElite: {
    borderRadius: 28,
    padding: 20,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  cardBloom: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 20,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarElite: {
    width: 60,
    height: 60,
    borderRadius: 20,
    borderWidth: 3,
  },
  roleIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  userInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  userEmail: {
    fontSize: 13,
    fontWeight: '500',
  },
  quickActionHub: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    padding: 12,
  },
  auditStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  auditItem: {
    alignItems: 'center',
  },
  auditLabel: {
    fontSize: 9,
    fontWeight: '800',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  auditValue: {
    fontSize: 13,
    fontWeight: 'bold',
  },
  auditDivider: {
    width: 1,
    height: 20,
  },
  actionPills: {
    flexDirection: 'row',
    gap: 8,
  },
  actionIconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  }
});
