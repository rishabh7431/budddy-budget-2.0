import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';
import { NotificationItem as NotificationItemType } from '../types';

interface NotificationItemProps {
  notification: NotificationItemType;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({ notification }) => {
  const isAlert = notification.type === 'alert';
  const iconName = isAlert ? 'warning-outline' : 'information-circle-outline';
  const iconColor = isAlert ? Colors.danger : Colors.primary;
  const bgColor = isAlert ? Colors.dangerLight : Colors.primaryLight;

  return (
    <View style={[styles.container, !notification.isRead && styles.unread]}>
      <View style={[styles.iconContainer, { backgroundColor: bgColor }]}>
        <Ionicons name={iconName} size={24} color={iconColor} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{notification.title}</Text>
        <Text style={styles.description}>{notification.description}</Text>
        <Text style={styles.date}>{notification.date}</Text>
      </View>
      {!notification.isRead && <View style={styles.unreadDot} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    alignItems: 'center',
  },
  unread: {
    backgroundColor: '#F5F9FD', // Very subtle blue tint for unread
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    ...Typography.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  description: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  date: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    marginLeft: 10,
  }
});
