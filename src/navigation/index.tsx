import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ActivityIndicator, View } from 'react-native';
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

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in, get user data from Firestore
        const userData = await AuthService.getCurrentUser();
        dispatch(setUser(userData));
      } else {
        // User is signed out
        dispatch(setUser(null));
      }
      
      if (initializing) {
        setInitializing(false);
      }
    });

    return unsubscribe;
  }, [dispatch, initializing]);

  if (initializing || isLoading) {
    return (
      <View style={[sharedStyles.centerContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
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
