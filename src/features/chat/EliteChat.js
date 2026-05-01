import {
  ChevronRight,
  MessageSquare,
  Search,
  ShieldCheck,
  Users
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { StatusBadge } from '../../components/UI';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { COLORS } from '../../theme/constants';
import ChatRoom from './ChatRoom';

const { width } = Dimensions.get('window');

/**
 * Mock Data for Elite 3-Way Chats
 */
const MOCK_CHATS = [
  {
    id: 'C1',
    type: '3-way',
    title: 'Grade 8 Math (Timmy Johnson)',
    participants: ['Admin', 'Dr. Emily Carter', 'Sarah Johnson'],
    lastMessage: 'The demo yesterday was successful. Proceeding with regular classes.',
    time: '2h ago',
    unread: 2,
    caseId: 'CASE-42'
  },
  {
    id: 'C2',
    type: 'Direct',
    title: 'Admin Support',
    participants: ['Admin', 'Self'],
    lastMessage: 'Your payout for March has been processed.',
    time: 'Yesterday',
    unread: 0,
    caseId: 'N/A'
  }
];

export default function EliteChat({ containerStyle }) {
  const { colors, isDark } = useTheme();
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState('list'); // list | room
  const [selectedChat, setSelectedChat] = useState(null);

  if (viewMode === 'room' && selectedChat) {
    return (
      <ChatRoom
        chat={selectedChat}
        onBack={() => setViewMode('list')}
      />
    );
  }

  const renderChatItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        setSelectedChat(item);
        setViewMode('room');
      }}
      style={[styles.chatCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={styles.chatHeader}>
        <View style={styles.avatarGroup}>
          <View style={[styles.avatarBase, { backgroundColor: isDark ? 'rgba(239, 155, 17, 0.1)' : '#fffbeb' }]}>
            {item.type === '3-way' ? <Users size={20} color={COLORS.primary} /> : <ShieldCheck size={20} color={COLORS.secondary} />}
          </View>
          {item.unread > 0 && <View style={[styles.unreadBadge, { backgroundColor: COLORS.primary, borderColor: colors.surface }]} />}
        </View>

        <View style={styles.chatContent}>
          <View style={styles.titleRow}>
            <Text style={[styles.chatTitle, { color: colors.text }]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={[styles.chatTime, { color: colors.textSecondary }]}>
              {item.time}
            </Text>
          </View>

          <Text style={[styles.lastMessage, { color: colors.textSecondary }]} numberOfLines={2}>
            {item.lastMessage}
          </Text>

          <View style={styles.participantsRow}>
            <StatusBadge
              label={item.type === '3-way' ? 'STRATEGIC CHANNEL' : 'DIRECT LOG'}
              type={item.type === '3-way' ? 'primary' : 'secondary'}
            />
            <Text style={[styles.participantsText, { color: colors.textSecondary }]}>
              {item.participants.length} ENTITIES
            </Text>
          </View>
        </View>

        <ChevronRight size={20} color={COLORS.primary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }, containerStyle]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Elite Communication</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Enterprise Coordination Channels</Text>
        </View>
      </View>

      <View style={[styles.searchBar, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Search size={18} color={COLORS.primary} />
        <Text style={[styles.searchPlaceholder, { color: colors.textSecondary }]}>Audit conversations...</Text>
      </View>

      <FlatList
        data={MOCK_CHATS}
        renderItem={renderChatItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <MessageSquare size={60} color={colors.border} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No active communication logs</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 4,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
    marginBottom: 24,
  },
  searchPlaceholder: {
    fontSize: 15,
    fontWeight: '500',
  },
  listPadding: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  chatCard: {
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarGroup: {
    position: 'relative',
  },
  avatarBase: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: 'white',
  },
  chatContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chatTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },
  chatTime: {
    fontSize: 12,
    fontWeight: '500',
  },
  lastMessage: {
    fontSize: 13,
    lineHeight: 18,
    height: 36,
    marginBottom: 10,
  },
  participantsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  participantsText: {
    fontSize: 11,
    fontWeight: '700',
  },
  emptyState: {
    paddingTop: 100,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
  }
});
