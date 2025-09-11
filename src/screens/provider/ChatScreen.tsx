import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import { ProviderStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';

// Mock Data
const mockMessages = [
  { id: '1', text: 'Good morning, I have a follow-up question about the prescription.', sender: 'patient', timestamp: '9:30 AM' },
  { id: '2', text: 'I seem to be experiencing some mild side effects.', sender: 'patient', timestamp: '9:31 AM' },
  { id: '3', text: 'Good morning John. Thank you for reaching out. Please describe the side effects.', sender: 'provider', timestamp: '9:35 AM' },
];

type Props = StackScreenProps<ProviderStackParamList, 'Chat'>;

const ChatScreen: React.FC<Props> = ({ navigation, route }) => {
  const [newMessage, setNewMessage] = useState('');

  const handleSend = () => {
    if (newMessage.trim().length === 0) return;
    Alert.alert('Message Sent', `Your message "${newMessage}" would be sent here.`);
    setNewMessage('');
  };

  const renderMessage = ({ item }: { item: typeof mockMessages[0] }) => {
    const isMyMessage = item.sender === 'provider';
    return (
      <View style={[styles.messageRow, isMyMessage ? styles.myMessageRow : styles.theirMessageRow]}>
        <View style={[styles.messageBubble, isMyMessage ? styles.myMessageBubble : styles.theirMessageBubble]}>
          <Text style={isMyMessage ? styles.myMessageText : styles.theirMessageText}>{item.text}</Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <FlatList
          data={mockMessages}
          keyExtractor={item => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.listContent}
          inverted // To show latest messages at the bottom
        />
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type your message..."
            placeholderTextColor={Colors.text.tertiary}
            value={newMessage}
            onChangeText={setNewMessage}
            multiline
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Ionicons name="send" size={24} color={Colors.surface} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    padding: Spacing.md,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  myMessageRow: {
    justifyContent: 'flex-end',
  },
  theirMessageRow: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: Spacing.md,
    borderRadius: 16,
  },
  myMessageBubble: {
    backgroundColor: Colors.accent,
    borderBottomRightRadius: 4,
  },
  theirMessageBubble: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    borderBottomLeftRadius: 4,
  },
  myMessageText: {
    ...Typography.styles.body1,
    color: Colors.text.inverse,
  },
  theirMessageText: {
    ...Typography.styles.body1,
    color: Colors.primaryDark,
  },
  timestamp: {
    ...Typography.styles.caption,
    fontSize: 10,
    color: Colors.text.tertiary,
    alignSelf: 'flex-end',
    marginTop: Spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.gray[200],
    backgroundColor: Colors.surface,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.gray[100],
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    maxHeight: 100,
    ...Typography.styles.body1,
  },
  sendButton: {
    marginLeft: Spacing.md,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ChatScreen;