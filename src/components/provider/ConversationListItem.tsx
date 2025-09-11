import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '../common';
import { Colors, Typography, Spacing } from '../../constants/theme';

export interface Conversation {
  id: string;
  patientName: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

interface ConversationListItemProps {
  conversation: Conversation;
  onPress: () => void;
}

const ConversationListItem: React.FC<ConversationListItemProps> = ({ conversation, onPress }) => {
  const isUnread = conversation.unreadCount > 0;

  return (
    <TouchableOpacity onPress={onPress}>
      <Card style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person-outline" size={24} color={Colors.accent} />
        </View>
        <View style={styles.infoContainer}>
          <Text style={[styles.name, isUnread && styles.unreadText]}>{conversation.patientName}</Text>
          <Text style={[styles.lastMessage, isUnread && styles.unreadText]} numberOfLines={1}>
            {conversation.lastMessage}
          </Text>
        </View>
        <View style={styles.metaContainer}>
          <Text style={styles.timestamp}>{conversation.timestamp}</Text>
          {isUnread && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{conversation.unreadCount}</Text>
            </View>
          )}
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.accent + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    ...Typography.styles.body1,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
  lastMessage: {
    ...Typography.styles.body2,
    color: Colors.text.secondary,
    marginTop: 2,
  },
  unreadText: {
    fontWeight: 'bold',
    color: Colors.primaryDark,
  },
  metaContainer: {
    alignItems: 'flex-end',
  },
  timestamp: {
    ...Typography.styles.caption,
    color: Colors.text.tertiary,
    marginBottom: Spacing.xs,
  },
  unreadBadge: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
  },
  unreadCount: {
    color: Colors.text.inverse,
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default ConversationListItem;