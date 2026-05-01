import {
  CheckCheck,
  ChevronLeft,
  ChevronDown,
  MoreVertical,
  Paperclip,
  Send
} from 'lucide-react-native';
import { useRef, useState, useEffect } from 'react';
import {
  Dimensions,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Animated
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { COLORS } from '../../theme/constants';

const { width } = Dimensions.get('window');

const MOCK_MESSAGES = [
  {
    id: '1',
    text: 'Hello! I am the system admin. How can I help you with Timmy\'s math classes today?',
    sender: 'Admin',
    time: '10:00 AM',
    role: 'admin'
  },
  {
    id: '2',
    text: 'The homework for Unit 3 has been uploaded. Timmy should review it before our next session.',
    sender: 'Dr. Emily Carter',
    time: '10:05 AM',
    role: 'tutor'
  },
  {
    id: '3',
    text: 'Thank you Dr. Emily! We received it. Timmy will start working on it tonight.',
    sender: 'Self',
    time: '10:10 AM',
    role: 'parent'
  }
];

export default function ChatRoom({ chat, onBack }) {
  const { colors, isDark } = useTheme();
  const { user } = useAuth();
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const [hasNewMessages, setHasNewMessages] = useState(false);
  const flatListRef = useRef(null);
  const scrollValue = useRef(new Animated.Value(0)).current;

  // Simulate incoming messages for testing
  useEffect(() => {
    const timer = setTimeout(() => {
      if (showScrollBottom) {
        setHasNewMessages(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [showScrollBottom]);

  const sendMessage = () => {
    if (inputText.trim().length === 0) return;

    const newMessage = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'Self',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      role: user.role
    };

    setMessages([...messages, newMessage]);
    setInputText('');
    setHasNewMessages(false);
    
    // Auto scroll to bottom when sending
    setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleScroll = (event) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const isAtBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 100;
    
    setShowScrollBottom(!isAtBottom);
    if (isAtBottom) {
      setHasNewMessages(false);
    }
  };

  const scrollToBottom = () => {
    flatListRef.current?.scrollToEnd({ animated: true });
    setHasNewMessages(false);
  };

  const renderMessage = ({ item }) => {
    const isSelf = item.sender === 'Self';

    return (
      <View style={[
        styles.messageWrapper,
        isSelf ? styles.selfWrapper : styles.otherWrapper
      ]}>
        {!isSelf && (
          <View style={[styles.messageAvatar, { backgroundColor: item.role === 'admin' ? COLORS.secondaryLight : COLORS.primaryLight }]}>
            <Text style={[styles.avatarInitial, { color: item.role === 'admin' ? COLORS.secondary : COLORS.primary }]}>
              {item.sender[0]}
            </Text>
          </View>
        )}

        <View style={styles.messageContent}>
          {!isSelf && <Text style={[styles.senderName, { color: colors.textSecondary }]}>{item.sender}</Text>}
          <View style={[
            styles.messageBubble,
            isSelf ? [styles.selfBubble, { backgroundColor: COLORS.primary }] : [styles.otherBubble, { backgroundColor: colors.surface }]
          ]}>
            <Text style={[
              styles.messageText,
              { color: isSelf ? 'white' : colors.text }
            ]}>
              {item.text}
            </Text>
            <View style={styles.messageFooter}>
              <Text style={[styles.messageTime, { color: isSelf ? 'rgba(255,255,255,0.7)' : colors.textSecondary }]}>
                {item.time}
              </Text>
              {isSelf && <CheckCheck size={12} color="rgba(255,255,255,0.7)" style={{ marginLeft: 4 }} />}
            </View>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Room Header - Outside KAV to remain fixed */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>

        <View style={styles.headerInfo}>
          <Text style={[styles.headerTitle, { color: colors.text }]} numberOfLines={1}>
            {chat?.title}
          </Text>
          <View style={styles.activeRow}>
            <View style={styles.onlineDot} />
            <Text style={[styles.headerStatus, { color: COLORS.success }]}>Active Session</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.moreBtn}>
          <MoreVertical size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.flexContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 90}
      >
        <View style={{ flex: 1, position: 'relative' }}>
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessage}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            onContentSizeChange={(w, h) => {
                if (!showScrollBottom) {
                    flatListRef.current?.scrollToEnd({ animated: true });
                }
            }}
          />

          {showScrollBottom && (
            <TouchableOpacity 
              style={[styles.scrollToBottomBtn, { backgroundColor: colors.surface, borderColor: colors.border }]} 
              onPress={scrollToBottom}
              activeOpacity={0.9}
            >
              <ChevronDown size={24} color={COLORS.primary} />
              {hasNewMessages && <View style={styles.newMsgIndicator} />}
            </TouchableOpacity>
          )}
        </View>

        {/* Input Area */}
        <View style={[styles.inputRow, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
          <TouchableOpacity style={styles.attachBtn}>
            <Paperclip size={20} color={colors.textSecondary} />
          </TouchableOpacity>

          <View style={[styles.inputWrapper, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <TextInput
              style={[styles.input, { color: colors.text }]}
              placeholder="Type your message..."
              placeholderTextColor={colors.textSecondary}
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
          </View>

          <TouchableOpacity
            style={[styles.sendBtn, { backgroundColor: inputText.trim() ? COLORS.primary : colors.border }]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Send size={20} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flexContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    padding: 8,
    marginRight: 8,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  activeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.success,
  },
  headerStatus: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  moreBtn: {
    padding: 8,
  },
  listContent: {
    padding: 20,
    paddingBottom: 32,
  },
  messageWrapper: {
    flexDirection: 'row',
    marginBottom: 20,
    maxWidth: '85%',
  },
  selfWrapper: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  otherWrapper: {
    alignSelf: 'flex-start',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  avatarInitial: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  messageContent: {
    marginHorizontal: 12,
  },
  senderName: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
    marginLeft: 4,
  },
  messageBubble: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  selfBubble: {
    borderTopRightRadius: 4,
  },
  otherBubble: {
    borderTopLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  messageFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  messageTime: {
    fontSize: 10,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    paddingBottom: Platform.OS === 'ios' ? 32 : 10,
    borderTopWidth: 1,
    gap: 12,
  },
  attachBtn: {
    padding: 8,
  },
  inputWrapper: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 16,
    maxHeight: 100,
  },
  input: {
    paddingVertical: 10,
    fontSize: 15,
  },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollToBottomBtn: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    zIndex: 10,
  },
  newMsgIndicator: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.error,
    borderWidth: 2,
    borderColor: 'white',
  }
});
