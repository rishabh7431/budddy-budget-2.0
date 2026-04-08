import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { SegmentedControl } from '../../components/SegmentedControl';
import { mockCategoryBudgets, mockCategories, mockSharedAccounts } from '../../data/mockData';
import { CategoryBar } from '../../components/CategoryBar';

export default function ProfileScreen() {
  const [viewIndex, setViewIndex] = useState(0);
  const views = ['Profile', 'Budget', 'Shared'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
        <Text style={styles.username}>@username</Text>
        <Text style={styles.email}>user@example.com</Text>
      </View>

      <View style={styles.segmentContainer}>
        <SegmentedControl 
          options={views}
          selectedIndex={viewIndex}
          onChange={setViewIndex}
        />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {viewIndex === 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account Settings</Text>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="person-outline" size={24} color={Colors.icon} />
              <Text style={styles.menuText}>Edit Profile</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.icon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="notifications-outline" size={24} color={Colors.icon} />
              <Text style={styles.menuText}>Notifications</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.icon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Ionicons name="log-out-outline" size={24} color={Colors.danger} />
              <Text style={[styles.menuText, { color: Colors.danger }]}>Log Out</Text>
            </TouchableOpacity>
          </View>
        )}

        {viewIndex === 1 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category Limits</Text>
            {mockCategoryBudgets.map((cb) => {
              const category = mockCategories.find(c => c.id === cb.categoryId);
              if (!category) return null;
              return (
                <View key={cb.categoryId} style={styles.budgetLimitContainer}>
                  <CategoryBar 
                    category={category} 
                    spent={cb.spent} 
                    limit={cb.limit} 
                  />
                  <Text style={styles.limitText}>Limit: ${cb.limit}/mo</Text>
                </View>
              );
            })}
          </View>
        )}

        {viewIndex === 2 && (
          <View style={styles.section}>
             <View style={styles.rowBetween}>
              <Text style={styles.sectionTitle}>Co-op Hub</Text>
              <TouchableOpacity style={styles.inviteButton} onPress={() => router.push('/invite-modal')}>
                <Text style={styles.inviteText}>+ Invite Partner</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.subtitle}>You are sharing expenses with: @partner</Text>
            
            <View style={styles.divider} />
            
            <Text style={styles.sectionTitle}>Shared Accounts Management</Text>
            {mockSharedAccounts.map((account) => (
              <View key={account.id} style={styles.sharedAccountRow}>
                <Ionicons name="wallet-outline" size={24} color={Colors.primary} />
                <View style={styles.sharedAccountDetails}>
                  <Text style={styles.sharedAccountName}>{account.name}</Text>
                  <Text style={styles.sharedAccountBalance}>Balance: ${account.spent.toFixed(2)}</Text>
                </View>
                <TouchableOpacity style={styles.manageButton}>
                  <Text style={styles.manageButtonText}>Manage</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    ...Typography.heading1,
    color: '#FFF',
  },
  username: {
    ...Typography.heading2,
    color: Colors.text,
  },
  email: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  segmentContainer: {
    paddingHorizontal: 20,
    backgroundColor: Colors.card,
  },
  content: {
    padding: 20,
  },
  section: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitle: {
    ...Typography.heading3,
    color: Colors.text,
    marginBottom: 16,
  },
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
  budgetLimitContainer: {
    marginBottom: 20,
  },
  limitText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'right',
    marginTop: 4,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  inviteButton: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  inviteText: {
    ...Typography.bodySmall,
    color: Colors.primaryDark,
    fontWeight: '600',
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 16,
  },
  sharedAccountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sharedAccountDetails: {
    flex: 1,
    marginLeft: 16,
  },
  sharedAccountName: {
    ...Typography.bodyLarge,
    fontWeight: '500',
    color: Colors.text,
  },
  sharedAccountBalance: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  manageButton: {
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  manageButtonText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '500',
  }
});
