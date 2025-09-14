import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  TouchableOpacity,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  updateProfileStart,
  updateProfileSuccess,
  updateProfileFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
} from '@/store/reducers/authReducer';
import { UserService, AuthService } from '@/config/firebaseServices';
import { colors } from '@/styles/colors';
import { sharedStyles } from '@/styles/sharedStyles';

import Header from '@/components/headers/Header';
import Card from '@/components/cards/Card';
import Text from '@/components/texts/Text';
import Button from '@/components/buttons/Button';
import Input from '@/components/inputs/Input';
import LoadingView from '@/components/views/LoadingView';

const ProfileScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user, isLoading } = useAppSelector((state) => state.auth);
  
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    email: user?.email || '',
  });

  const handleEditProfile = () => {
    setIsEditing(true);
    setFormData({
      displayName: user?.displayName || '',
      email: user?.email || '',
    });
  };

  const handleSaveProfile = async () => {
    if (!user) return;

    dispatch(updateProfileStart());

    try {
      const result = await UserService.updateProfile(user.uid, {
        displayName: formData.displayName,
      });

      if (result.success && result.data) {
        dispatch(updateProfileSuccess(result.data));
        setIsEditing(false);
        Alert.alert('Success', 'Profile updated successfully');
      } else {
        dispatch(updateProfileFailure(result.error || 'Failed to update profile'));
      }
    } catch (error) {
      dispatch(updateProfileFailure('Failed to update profile'));
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setFormData({
      displayName: user?.displayName || '',
      email: user?.email || '',
    });
  };

  const handleChangeProfilePicture = async () => {
    if (!user) return;

    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Permission to access camera roll is required!');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const uploadResult = await UserService.uploadProfilePicture(user.uid, result.assets[0].uri);
        
        if (uploadResult.success && uploadResult.data) {
          // Profile picture will be updated through the auth state
          Alert.alert('Success', 'Profile picture updated successfully');
        } else {
          Alert.alert('Error', uploadResult.error || 'Failed to update profile picture');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile picture');
    }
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

  if (isLoading) {
    return <LoadingView message="Loading profile..." />;
  }

  return (
    <View style={styles.container}>
      <Header
        title="Profile"
        rightIcon={isEditing ? "checkmark" : "create"}
        onRightPress={isEditing ? handleSaveProfile : handleEditProfile}
        backgroundColor={colors.primary}
      />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Profile Picture */}
        <Card style={styles.profileCard}>
          <View style={styles.profilePictureContainer}>
            <TouchableOpacity onPress={handleChangeProfilePicture}>
              {user?.photoURL ? (
                <Image source={{ uri: user.photoURL }} style={styles.profilePicture} />
              ) : (
                <View style={styles.profilePicturePlaceholder}>
                  <Text variant="h2" color="textOnPrimary">
                    {user?.displayName?.charAt(0).toUpperCase() || 'U'}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.editPictureButton}
              onPress={handleChangeProfilePicture}
            >
              <Text variant="caption" color="primary">Edit</Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Profile Information */}
        <Card style={styles.infoCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Personal Information
          </Text>
          
          {isEditing ? (
            <View style={styles.editForm}>
              <Input
                label="Full Name"
                value={formData.displayName}
                onChangeText={(text) => setFormData({ ...formData, displayName: text })}
                leftIcon="person"
              />
              
              <Input
                label="Email"
                value={formData.email}
                onChangeText={(text) => setFormData({ ...formData, email: text })}
                leftIcon="mail"
                keyboardType="email-address"
                autoCapitalize="none"
                editable={false}
              />
              
              <View style={styles.editButtons}>
                <Button
                  title="Cancel"
                  onPress={handleCancelEdit}
                  variant="outline"
                  size="medium"
                  style={styles.editButton}
                />
                <Button
                  title="Save"
                  onPress={handleSaveProfile}
                  variant="primary"
                  size="medium"
                  style={styles.editButton}
                />
              </View>
            </View>
          ) : (
            <View style={styles.infoList}>
              <View style={styles.infoItem}>
                <Text variant="label" color="textSecondary">Full Name</Text>
                <Text variant="body">{user?.displayName || 'Not set'}</Text>
              </View>
              
              <View style={styles.infoItem}>
                <Text variant="label" color="textSecondary">Email</Text>
                <Text variant="body">{user?.email || 'Not set'}</Text>
              </View>
              
              <View style={styles.infoItem}>
                <Text variant="label" color="textSecondary">Role</Text>
                <Text variant="body" color="primary" weight="medium">
                  {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1) || 'Not set'}
                </Text>
              </View>
              
              <View style={styles.infoItem}>
                <Text variant="label" color="textSecondary">Member Since</Text>
                <Text variant="body">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Not available'}
                </Text>
              </View>
            </View>
          )}
        </Card>

        {/* Account Actions */}
        <Card style={styles.actionsCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Account Actions
          </Text>
          
          <View style={styles.actionButtons}>
            <Button
              title="Change Password"
              onPress={() => console.log('Change password')}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="Privacy Settings"
              onPress={() => console.log('Privacy settings')}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="Help & Support"
              onPress={() => console.log('Help & support')}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
          </View>
        </Card>

        {/* Logout Button */}
        <Button
          title="Logout"
          onPress={handleLogout}
          variant="secondary"
          size="large"
          style={styles.logoutButton}
        />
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
  
  profileCard: {
    alignItems: 'center',
    marginBottom: 16,
  },
  
  profilePictureContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  
  profilePicture: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  
  profilePicturePlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  editPictureButton: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.surfaceVariant,
  },
  
  infoCard: {
    marginBottom: 16,
  },
  
  sectionTitle: {
    marginBottom: 16,
  },
  
  editForm: {
    marginTop: 8,
  },
  
  editButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  
  editButton: {
    flex: 1,
    marginHorizontal: 8,
  },
  
  infoList: {
    marginTop: 8,
  },
  
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  
  actionsCard: {
    marginBottom: 16,
  },
  
  actionButtons: {
    marginTop: 8,
  },
  
  actionButton: {
    marginBottom: 8,
  },
  
  logoutButton: {
    marginTop: 16,
    marginBottom: 32,
  },
});

export default ProfileScreen;
