import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';

import { ProviderStackParamList } from '../../types';
import { Colors, Typography, Spacing, Layout } from '../../constants/theme';
import SearchBar from '../../components/provider/SearchBar';
import ConversationListItem, { Conversation } from '../../components/provider/ConversationListItem';

// Mock Data
const mockConversations: Conversation[] = [
  { id: '1', patientName: 'Sarah Wanjiku', lastMessage: 'Thank you, doctor! I am feeling much better.', timestamp: '10:45 AM', unreadCount: 0 },
  { id: '2', patientName: 'John Mwangi', lastMessage: 'Good morning, I have a follow-up question about the prescription.', timestamp: '9:30 AM', unreadCount: 2 },
  { id: '3', patientName: 'Mary Njeri', lastMessage: 'Okay, I will book the appointment for next week.', timestamp: 'Yesterday', unreadCount: 0 },
  { id: '4', patientName: 'David Kariuki', lastMessage: 'Is the clinic open on Saturdays?', timestamp: 'Yesterday', unreadCount: 1 },
  { id: '5', patientName: 'Grace Kimani', lastMessage: 'The payment was successful.', timestamp: '2 days ago', unreadCount: 0 },
];

type MessagesScreenNavigationProp = StackNavigationProp<
  ProviderStackParamList,
  'Messages'
>;

interface Props {
  navigation: MessagesScreenNavigationProp;
}

const MessagesScreen: React.FC<Props> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredConversations = useMemo(() => {
    if (!searchQuery) return mockConversations;
    return mockConversations.filter(c =>
      c.patientName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <SafeAreaView style={styles.container}>
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        placeholder="Search for a conversation..."
      />
      <FlatList
        data={filteredConversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ConversationListItem
            conversation={item}
            onPress={() => navigation.navigate('Chat', { conversationId: item.id, patientName: item.patientName })}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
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
});

export default MessagesScreen;