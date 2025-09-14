import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchUsersStart, fetchUsersSuccess, fetchUsersFailure } from '@/store/reducers/userReducer';
import { UserService } from '@/config/firebaseServices';
import { colors } from '@/styles/colors';
import { sharedStyles } from '@/styles/sharedStyles';

import Header from '@/components/headers/Header';
import Card from '@/components/cards/Card';
import Text from '@/components/texts/Text';
import Button from '@/components/buttons/Button';
import LoadingView from '@/components/views/LoadingView';

const AdminDashboardScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { users, isLoading } = useAppSelector((state) => state.user);
  
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalTrainers: 0,
    totalAdmins: 0,
    activeMembers: 0,
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    dispatch(fetchUsersStart());
    
    try {
      // Fetch all users by role
      const [membersResult, trainersResult, adminsResult] = await Promise.all([
        UserService.getUsersByRole('member'),
        UserService.getUsersByRole('trainer'),
        UserService.getUsersByRole('admin'),
      ]);

      if (membersResult.success && trainersResult.success && adminsResult.success) {
        const allUsers = [
          ...membersResult.data || [],
          ...trainersResult.data || [],
          ...adminsResult.data || [],
        ];
        
        dispatch(fetchUsersSuccess(allUsers));
        
        // Update stats
        setStats({
          totalMembers: membersResult.data?.length || 0,
          totalTrainers: trainersResult.data?.length || 0,
          totalAdmins: adminsResult.data?.length || 0,
          activeMembers: membersResult.data?.length || 0, // Simplified for now
        });
      } else {
        dispatch(fetchUsersFailure('Failed to load users'));
      }
    } catch (error) {
      dispatch(fetchUsersFailure('Failed to load users'));
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadUsers();
    setRefreshing(false);
  };

  const handleManageUsers = () => {
    // Navigate to user management screen
    console.log('Navigate to user management');
  };

  const handleManageTrainers = () => {
    // Navigate to trainer management screen
    console.log('Navigate to trainer management');
  };

  const handleViewReports = () => {
    // Navigate to reports screen
    console.log('Navigate to reports');
  };

  if (isLoading && !refreshing) {
    return <LoadingView message="Loading dashboard..." />;
  }

  return (
    <View style={styles.container}>
      <Header
        title={`Welcome, ${user?.displayName || 'Admin'}`}
        rightIcon="notifications"
        onRightPress={() => console.log('Notifications')}
        backgroundColor={colors.primary}
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
      >
        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Text variant="h3" color="primary" align="center">
              {stats.totalMembers}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Total Members
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="secondary" align="center">
              {stats.totalTrainers}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Trainers
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="admin" align="center">
              {stats.totalAdmins}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Admins
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="success" align="center">
              {stats.activeMembers}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Active Today
            </Text>
          </Card>
        </View>

        {/* Quick Actions */}
        <Card style={styles.actionsCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Quick Actions
          </Text>
          
          <View style={styles.actionButtons}>
            <Button
              title="Manage Users"
              onPress={handleManageUsers}
              variant="primary"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="Manage Trainers"
              onPress={handleManageTrainers}
              variant="secondary"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="View Reports"
              onPress={handleViewReports}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
          </View>
        </Card>

        {/* Recent Activity */}
        <Card style={styles.activityCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Recent Activity
          </Text>
          
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <Text variant="body">New member registered</Text>
              <Text variant="caption" color="textSecondary">2 hours ago</Text>
            </View>
            
            <View style={styles.activityItem}>
              <Text variant="body">Trainer updated workout plan</Text>
              <Text variant="caption" color="textSecondary">4 hours ago</Text>
            </View>
            
            <View style={styles.activityItem}>
              <Text variant="body">Member checked in</Text>
              <Text variant="caption" color="textSecondary">6 hours ago</Text>
            </View>
          </View>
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
  
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  
  statCard: {
    width: '48%',
    marginBottom: 8,
    alignItems: 'center',
    padding: 16,
  },
  
  actionsCard: {
    marginBottom: 16,
  },
  
  sectionTitle: {
    marginBottom: 16,
  },
  
  actionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  
  actionButton: {
    width: '48%',
    marginBottom: 8,
  },
  
  activityCard: {
    marginBottom: 16,
  },
  
  activityList: {
    marginTop: 8,
  },
  
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
});

export default AdminDashboardScreen;
