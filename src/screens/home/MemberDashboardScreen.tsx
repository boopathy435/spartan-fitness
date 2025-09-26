import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { AttendanceService, WorkoutService } from '@/config/firebaseServices';
import { colors } from '@/styles/colors';

import Header from '@/components/headers/Header';
import Card from '@/components/cards/Card';
import Text from '@/components/texts/Text';
import Button from '@/components/buttons/Button';
import LoadingView from '@/components/views/LoadingView';

const MemberDashboardScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState({
    workoutsThisWeek: 0,
    totalWorkouts: 0,
    streak: 0,
    caloriesBurned: 0,
  });
  const [workoutPlans, setWorkoutPlans] = useState<any[]>([]);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    if (!user) return;
    
    setIsLoading(true);
    
    try {
      // Fetch workout plans
      const workoutResult = await WorkoutService.getWorkoutPlans();
      
      // Fetch attendance history
      const attendanceResult = await AttendanceService.getAttendanceHistory(user.uid);

      if (workoutResult.success) {
        setWorkoutPlans(workoutResult.data || []);
      }

      if (attendanceResult.success) {
        const attendance = attendanceResult.data || [];
        setRecentActivity(attendance.slice(0, 5));
        
        // Calculate stats
        const thisWeek = new Date();
        thisWeek.setDate(thisWeek.getDate() - 7);
        
        const workoutsThisWeek = attendance.filter(
          (session: any) => new Date(session.checkInTime?.toDate?.() || session.checkInTime) > thisWeek
        ).length;
        
        setStats({
          workoutsThisWeek,
          totalWorkouts: attendance.length,
          streak: Math.min(attendance.length, 7), // Simplified
          caloriesBurned: attendance.length * 300, // Simplified calculation
        });
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleCheckIn = async () => {
    if (!user) return;
    
    try {
      const result = await AttendanceService.checkIn(user.uid);
      if (result.success) {
        // Refresh data
        await loadData();
      }
    } catch (error) {
      console.error('Check-in failed:', error);
    }
  };

  const handleViewWorkoutPlans = () => {
    // Navigate to workout plans screen
    console.log('Navigate to workout plans');
  };

  const handleViewProgress = () => {
    // Navigate to progress screen
    console.log('Navigate to progress');
  };

  const handleViewSchedule = () => {
    // Navigate to schedule screen
    console.log('Navigate to schedule');
  };

  if (isLoading && !refreshing) {
    return <LoadingView message="Loading dashboard..." />;
  }

  return (
    <View style={styles.container}>
      <Header
        title={`Welcome, ${user?.displayName || 'Member'}`}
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
              {stats.workoutsThisWeek}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              This Week
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="success" align="center">
              {stats.streak}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Day Streak
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="secondary" align="center">
              {stats.totalWorkouts}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Total Workouts
            </Text>
          </Card>
          
          <Card style={styles.statCard}>
            <Text variant="h3" color="info" align="center">
              {stats.caloriesBurned}
            </Text>
            <Text variant="body" color="textSecondary" align="center">
              Calories Burned
            </Text>
          </Card>
        </View>

        {/* Check In Button */}
        <Card style={styles.checkInCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Check In
          </Text>
          <Text variant="body" color="textSecondary" style={styles.checkInText}>
            Let us know you're here for your workout!
          </Text>
          <Button
            title="Check In Now"
            onPress={handleCheckIn}
            variant="primary"
            size="large"
            style={styles.checkInButton}
          />
        </Card>

        {/* Quick Actions */}
        <Card style={styles.actionsCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Quick Actions
          </Text>
          
          <View style={styles.actionButtons}>
            <Button
              title="Workout Plans"
              onPress={handleViewWorkoutPlans}
              variant="primary"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="View Progress"
              onPress={handleViewProgress}
              variant="secondary"
              size="medium"
              style={styles.actionButton}
            />
            
            <Button
              title="My Schedule"
              onPress={handleViewSchedule}
              variant="outline"
              size="medium"
              style={styles.actionButton}
            />
          </View>
        </Card>

        {/* Today's Workout */}
        <Card style={styles.workoutCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Today's Workout
          </Text>
          
          {workoutPlans.length > 0 ? (
            <View style={styles.workoutPlan}>
              <Text variant="body" weight="medium" style={styles.workoutName}>
                {workoutPlans[0].name}
              </Text>
              <Text variant="caption" color="textSecondary" style={styles.workoutDescription}>
                {workoutPlans[0].description}
              </Text>
              <Text variant="caption" color="primary" style={styles.workoutDuration}>
                {workoutPlans[0].exercises?.length || 0} exercises • 45 minutes
              </Text>
            </View>
          ) : (
            <Text variant="body" color="textSecondary" style={styles.noWorkout}>
              No workout plan assigned for today
            </Text>
          )}
        </Card>

        {/* Recent Activity */}
        <Card style={styles.activityCard}>
          <Text variant="h3" style={styles.sectionTitle}>
            Recent Activity
          </Text>
          
          <View style={styles.activityList}>
            {recentActivity.length > 0 ? (
              recentActivity.map((session: any, index) => (
                <View key={index} style={styles.activityItem}>
                  <View style={styles.activityIcon}>
                    <Text variant="body" color="primary">🏋️</Text>
                  </View>
                  <View style={styles.activityDetails}>
                    <Text variant="body">Workout Session</Text>
                    <Text variant="caption" color="textSecondary">
                      {new Date(session.checkInTime?.toDate?.() || session.checkInTime).toLocaleDateString()}
                    </Text>
                  </View>
                  <View style={styles.activityStatus}>
                    <Text variant="caption" color="success">Completed</Text>
                  </View>
                </View>
              ))
            ) : (
              <Text variant="body" color="textSecondary" style={styles.noActivity}>
                No recent activity
              </Text>
            )}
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
  
  checkInCard: {
    marginBottom: 16,
    alignItems: 'center',
  },
  
  sectionTitle: {
    marginBottom: 16,
  },
  
  checkInText: {
    textAlign: 'center',
    marginBottom: 16,
  },
  
  checkInButton: {
    width: '100%',
  },
  
  actionsCard: {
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
  
  workoutCard: {
    marginBottom: 16,
  },
  
  workoutPlan: {
    marginTop: 8,
  },
  
  workoutName: {
    marginBottom: 4,
  },
  
  workoutDescription: {
    marginBottom: 8,
  },
  
  workoutDuration: {
    fontWeight: '500',
  },
  
  noWorkout: {
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 8,
  },
  
  activityCard: {
    marginBottom: 16,
  },
  
  activityList: {
    marginTop: 8,
  },
  
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  
  activityIcon: {
    width: 40,
    alignItems: 'center',
    marginRight: 12,
  },
  
  activityDetails: {
    flex: 1,
  },
  
  activityStatus: {
    alignItems: 'flex-end',
  },
  
  noActivity: {
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 8,
  },
});

export default MemberDashboardScreen;
