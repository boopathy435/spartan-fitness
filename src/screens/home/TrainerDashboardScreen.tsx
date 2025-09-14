import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchUsersStart, fetchUsersSuccess, fetchUsersFailure } from '@/store/reducers/userReducer';
import { UserService, WorkoutService } from '@/config/firebaseServices';
import { colors } from '@/styles/colors';

import Header from '@/components/headers/Header';
import Card from '@/components/cards/Card';
import Text from '@/components/texts/Text';
import Button from '@/components/buttons/Button';
import LoadingView from '@/components/views/LoadingView';

const TrainerDashboardScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { users, isLoading } = useAppSelector((state) => state.user);
  
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalMembers: 0,
    activeToday: 0,
    workoutPlans: 0,
    sessionsToday: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    dispatch(fetchUsersStart());
    
    try {
      // Fetch members
      const membersResult = await UserService.getUsersByRole('member');
      
      // Fetch workout plans
      const workoutResult = await WorkoutService.getWorkoutPlans();

      if (membersResult.success) {
        dispatch(fetchUsersSuccess(membersResult.data || []));
        
        // Update stats
        setStats({
          totalMembers: membersResult.data?.length || 0,
          activeToday: Math.floor((membersResult.data?.length || 0) * 0.3), // Simplified
          workoutPlans: workoutResult.data?.length || 0,
          sessionsToday: Math.floor((membersResult.data?.length || 0) * 0.2), // Simplified
        });
      } else {
        dispatch(fetchUsersFailure('Failed to load data'));
      }
    } catch (error) {
      dispatch(fetchUsersFailure('Failed to load data'));
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleCreateWorkoutPlan = () => {
    // Navigate to create workout plan screen
    console.log('Navigate to create workout plan');
  };

  const handleManageMembers = () => {
    // Navigate to member management screen
    console.log('Navigate to member management');
  };

  const handleViewProgress = () => {
    // Navigate to progress tracking screen
    console.log('Navigate to progress tracking');
  };

  if (isLoading && !refreshing) {
    return <LoadingView message="Loading dashboard..." />;
  }

  return (
    <View style={styles.container}>
      <Header
        title={`Welcome, ${user?.displayName || 'Trainer'}`}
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
            <Text variant="h3" color="success" align="center">
              {stats.activeToday}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Active Today
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="secondary" align="center">
              {stats.workoutPlans}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Workout Plans
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="info" align="center">
              {stats.sessionsToday}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Sessions Today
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
              title="Create Workout Plan"
              onPress={handleCreateWorkoutPlan}
              variant="primary"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="Manage Members"
              onPress={handleManageMembers}
              variant="secondary"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="View Progress"
              onPress={handleViewProgress}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
          </View>
        </Card>

        {/* Today's Schedule */}
        <Card style={styles.scheduleCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Today's Schedule
          </Text>
          
          <View style={styles.scheduleList}>
            <View style={styles.scheduleItem}>
              <View style={styles.scheduleTime}>
                <Text variant="body" weight="medium">9:00 AM</Text>
              </View>
              <View style={styles.scheduleDetails}>
                <Text variant="body">Personal Training - John Doe</Text>
                <Text variant="caption" color="textSecondary">1 hour session</Text>
              </View>
            </View>
            
            <View style={styles.scheduleItem}>
              <View style={styles.scheduleTime}>
                <Text variant="body" weight="medium">11:00 AM</Text>
              </View>
              <View style={styles.scheduleDetails}>
                <Text variant="body">Group Class - HIIT</Text>
                <Text variant="caption" color="textSecondary">45 minutes</Text>
              </View>
            </View>
            
            <View style={styles.scheduleItem}>
              <View style={styles.scheduleTime}>
                <Text variant="body" weight="medium">2:00 PM</Text>
              </View>
              <View style={styles.scheduleDetails}>
                <Text variant="body">Personal Training - Jane Smith</Text>
                <Text variant="caption" color="textSecondary">1 hour session</Text>
              </View>
            </View>
          </View>
        </Card>

        {/* Recent Members */}
        <Card style={styles.membersCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Recent Members
          </Text>
          
          <View style={styles.membersList}>
            {users.slice(0, 5).map((member, index) => (
              <View key={member.uid} style={styles.memberItem}>
                <View style={styles.memberInfo}>
                  <Text variant="body" weight="medium">{member.displayName}</Text>
                  <Text variant="caption" color="textSecondary">{member.email}</Text>
                </View>
                <View style={styles.memberStatus}>
                  <Text variant="caption" color="success">Active</Text>
                </View>
              </View>
            ))}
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
  
  scheduleCard: {
    marginBottom: 16,
  },
  
  scheduleList: {
    marginTop: 8,
  },
  
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  
  scheduleTime: {
    width: 80,
    marginRight: 16,
  },
  
  scheduleDetails: {
    flex: 1,
  },
  
  membersCard: {
    marginBottom: 16,
  },
  
  membersList: {
    marginTop: 8,
  },
  
  memberItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  
  memberInfo: {
    flex: 1,
  },
  
  memberStatus: {
    alignItems: 'flex-end',
  },
});

export default TrainerDashboardScreen;
