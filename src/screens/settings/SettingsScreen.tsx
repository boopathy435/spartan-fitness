import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutStart, logoutSuccess, logoutFailure } from '@/store/reducers/authReducer';
import { AuthService } from '@/config/firebaseServices';
import { colors } from '@/styles/colors';

import Header from '@/components/headers/Header';
import Card from '@/components/cards/Card';
import Text from '@/components/texts/Text';
import Button from '@/components/buttons/Button';

const SettingsScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: true,
    darkMode: false,
    locationServices: true,
  });

  const handleSettingChange = (key: string, value: boolean) => {
    setSettings({ ...settings, [key]: value });
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            dispatch(logoutStart());
            
            try {
              const result = await AuthService.signOut();
              
              if (result.success) {
                dispatch(logoutSuccess());
              } else {
                dispatch(logoutFailure(result.error || 'Logout failed'));
              }
            } catch (error) {
              dispatch(logoutFailure('Logout failed'));
            }
          },
        },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. Are you sure you want to delete your account?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            // Implement account deletion
            console.log('Delete account');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title="Settings"
        backgroundColor={colors.primary}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* App Settings */}
        <Card style={styles.settingsCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            App Settings
          </Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text variant="body" weight="medium">Push Notifications</Text>
              <Text variant="caption" color="textSecondary">
                Receive notifications about workouts and updates
              </Text>
            </View>
            <Switch
              value={settings.notifications}
              onValueChange={(value) => handleSettingChange('notifications', value)}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={settings.notifications ? colors.surface : colors.textSecondary}
            />
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text variant="body" weight="medium">Email Updates</Text>
              <Text variant="caption" color="textSecondary">
                Receive email notifications and updates
              </Text>
            </View>
            <Switch
              value={settings.emailUpdates}
              onValueChange={(value) => handleSettingChange('emailUpdates', value)}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={settings.emailUpdates ? colors.surface : colors.textSecondary}
            />
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text variant="body" weight="medium">Dark Mode</Text>
              <Text variant="caption" color="textSecondary">
                Switch to dark theme
              </Text>
            </View>
            <Switch
              value={settings.darkMode}
              onValueChange={(value) => handleSettingChange('darkMode', value)}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={settings.darkMode ? colors.surface : colors.textSecondary}
            />
          </View>
          
          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Text variant="body" weight="medium">Location Services</Text>
              <Text variant="caption" color="textSecondary">
                Allow app to access your location for check-ins
              </Text>
            </View>
            <Switch
              value={settings.locationServices}
              onValueChange={(value) => handleSettingChange('locationServices', value)}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={settings.locationServices ? colors.surface : colors.textSecondary}
            />
          </View>
        </Card>

        {/* Account Settings */}
        <Card style={styles.settingsCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Account Settings
          </Text>
          
          <Button
            title="Change Password"
            onPress={() => console.log('Change password')}
            variant="outline"
            size="medium"
            style={styles.settingButton}
          />
          
          <Button
            title="Privacy Policy"
            onPress={() => console.log('Privacy policy')}
            variant="outline"
            size="medium"
            style={styles.settingButton}
          />
          
          <Button
            title="Terms of Service"
            onPress={() => console.log('Terms of service')}
            variant="outline"
            size="medium"
            style={styles.settingButton}
          />
        </Card>

        {/* Support */}
        <Card style={styles.settingsCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Support
          </Text>
          
          <Button
            title="Help Center"
            onPress={() => console.log('Help center')}
            variant="outline"
            size="medium"
            style={styles.settingButton}
          />
          
          <Button
            title="Contact Support"
            onPress={() => console.log('Contact support')}
            variant="outline"
            size="medium"
            style={styles.settingButton}
          />
          
          <Button
            title="Report a Bug"
            onPress={() => console.log('Report bug')}
            variant="outline"
            size="medium"
            style={styles.settingButton}
          />
        </Card>

        {/* App Info */}
        <Card style={styles.settingsCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            App Information
          </Text>
          
          <View style={styles.infoItem}>
            <Text variant="body" weight="medium">Version</Text>
            <Text variant="body" color="textSecondary">1.0.0</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text variant="body" weight="medium">Build</Text>
            <Text variant="body" color="textSecondary">1.0.0 (1)</Text>
          </View>
          
          <View style={styles.infoItem}>
            <Text variant="body" weight="medium">User ID</Text>
            <Text variant="body" color="textSecondary" numberOfLines={1}>
              {user?.uid || 'Not available'}
            </Text>
          </View>
        </Card>

        {/* Danger Zone */}
        <Card style={[styles.settingsCard, styles.dangerCard] as any}>
          <Text variant="h3" style={[styles.sectionTitle, styles.dangerText] as any}>
            Danger Zone
          </Text>
          
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="secondary"
            size="medium"
            style={styles.dangerButton}
          />
          
          <Button
            title="Delete Account"
            onPress={handleDeleteAccount}
            variant="outline"
            size="medium"
            style={[styles.dangerButton, styles.deleteButton] as any}
          />
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  scrollView: {
    flex: 1,
  },
  
  scrollContent: {
    padding: 16,
  },
  
  settingsCard: {
    marginBottom: 16,
  },
  
  sectionTitle: {
    marginBottom: 16,
  },
  
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  
  settingButton: {
    marginBottom: 8,
  },
  
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  
  dangerCard: {
    borderColor: colors.error,
    borderWidth: 1,
  },
  
  dangerText: {
    color: colors.error,
  },
  
  dangerButton: {
    marginBottom: 8,
  },
  
  deleteButton: {
    borderColor: colors.error,
  },
});

export default SettingsScreen;
