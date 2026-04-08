import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput, Alert, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { Ionicons } from '@expo/vector-icons';
import { SegmentedControl } from '../../components/SegmentedControl';
import { MenuItem } from '../../components/MenuItem';
import { useAuth } from '../context/AuthContext';
import { useBudgetData } from '../hooks/useBudgetData';
import { updateUserBudgets } from '../services/database';

export default function ProfileScreen() {
  const { user, signOutUser } = useAuth() as any;
  const { profile } = useBudgetData();
  const insets = useSafeAreaInsets();
  const [viewIndex, setViewIndex] = useState(0);
  const views = ['Profile', 'Budget'];

  const [personalInput, setPersonalInput] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setPersonalInput(profile.personalBudget?.toString() || '2500');
    }
  }, [profile]);

  const handleSaveBudgets = async () => {
    if (!user) return;
    const pVal = Number(personalInput);

    if (isNaN(pVal) || pVal < 0) {
      Alert.alert('Invalid Input', 'Please enter valid numbers for budgets.');
      return;
    }

    setSaving(true);
    try {
      await updateUserBudgets(user.uid, pVal);
      Alert.alert('Success', 'Budgets updated successfully!');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
        <Text style={styles.username}>@{profile?.username || 'username'}</Text>
        <Text style={styles.email}>{profile?.email || 'user@example.com'}</Text>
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
            <MenuItem icon="person-outline" title="Edit Profile" />
            <MenuItem icon="notifications-outline" title="Notifications" />
            <MenuItem 
              icon="log-out-outline" 
              title="Log Out" 
              color={Colors.danger} 
              showChevron={false}
              onPress={async () => {
                try {
                  await signOutUser();
                  router.replace('(auth)/login');
                } catch (e) {
                  console.error('Logout error', e);
                }
              }} 
            />
          </View>
        )}

        {viewIndex === 1 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Total Master Budgets</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Personal Budget</Text>
              <TextInput 
                style={styles.input}
                value={personalInput}
                onChangeText={setPersonalInput}
                keyboardType="numeric"
                placeholder="2500"
                placeholderTextColor={Colors.textSecondary}
              />
            </View>


            <TouchableOpacity style={styles.saveButton} onPress={handleSaveBudgets} disabled={saving}>
              {saving ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <Text style={styles.saveButtonText}>Save Budgets</Text>
              )}
            </TouchableOpacity>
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
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    ...Typography.bodyLarge,
    color: Colors.text,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  saveButtonText: {
    ...Typography.bodyLarge,
    color: '#FFF',
    fontWeight: '600',
  }
});
