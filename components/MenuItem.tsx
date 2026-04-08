import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { Typography } from '../constants/Typography';

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress?: () => void;
  color?: string;
  showChevron?: boolean;
}

export const MenuItem = ({ icon, title, onPress, color = Colors.icon, showChevron = true }: MenuItemProps) => {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={[styles.menuText, color !== Colors.icon && { color }]}>{title}</Text>
      {showChevron && <Ionicons name="chevron-forward" size={20} color={color} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuText: {
    ...Typography.bodyLarge,
    color: Colors.text,
    flex: 1,
    marginLeft: 16,
  },
});
