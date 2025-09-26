import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ActivityIndicator, View, Text } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setUser, setLoading } from '@/store/reducers/authReducer';
import { auth } from '@/config/firebaseConfig';
import { AuthService } from '@/config/firebaseServices';
import { RootStackParamList } from '@/types';
import { colors } from '@/styles/colors';
import { sharedStyles } from '@/styles/sharedStyles';

import AuthStack from './AuthStack';
import MainTabNavigator from './MainTabNavigator';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user, isLoading, isAuthenticated } = useAppSelector((state) => state.auth);
  const [initializing, setInitializing] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('AppNavigator: Setting up auth listener...');
    
    if (!auth) {
      console.log('AppNavigator: Auth not available, showing auth screen');
      setInitializing(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        console.log('AppNavigator: Auth state changed:', firebaseUser ? 'User logged in' : 'User logged out');
        
        if (firebaseUser) {
          // User is signed in, get user data from Firestore
          console.log('AppNavigator: Getting user data...');
          const userData = await AuthService.getCurrentUser();
          console.log('AppNavigator: User data:', userData);
          dispatch(setUser(userData));
        } else {
          // User is signed out
          console.log('AppNavigator: User signed out');
          dispatch(setUser(null));
        }
      } catch (error) {
        console.error('AppNavigator: Error in auth state change:', error);
        setError(error instanceof Error ? error.message : 'Auth error');
      } finally {
        if (initializing) {
          console.log('AppNavigator: Setting initializing to false');
          setInitializing(false);
        }
      }
    });

    return unsubscribe;
  }, [dispatch, initializing]);

  if (initializing || isLoading) {
    return (
      <View style={[sharedStyles.centerContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: 10, color: colors.textSecondary }}>
          {initializing ? 'Initializing...' : 'Loading...'}
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[sharedStyles.centerContainer, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.error, textAlign: 'center' }}>
          Error: {error}
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated && user ? (
          <Stack.Screen name="Main">
            {() => <MainTabNavigator userRole={user.role} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
