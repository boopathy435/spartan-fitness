import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from '@/types';
import { colors } from '@/styles/colors';
import { fonts } from '@/styles/fonts';

// Import screens
import AdminDashboardScreen from '@/screens/home/AdminDashboardScreen';
import TrainerDashboardScreen from '@/screens/home/TrainerDashboardScreen';
import MemberDashboardScreen from '@/screens/home/MemberDashboardScreen';
import ProfileScreen from '@/screens/profile/ProfileScreen';
import SettingsScreen from '@/screens/settings/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createStackNavigator();

// Dashboard Stack for each role
const AdminDashboardStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
  </Stack.Navigator>
);

const TrainerDashboardStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="TrainerDashboard" component={TrainerDashboardScreen} />
  </Stack.Navigator>
);

const MemberDashboardStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MemberDashboard" component={MemberDashboardScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Profile" component={ProfileScreen} />
  </Stack.Navigator>
);

const SettingsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Settings" component={SettingsScreen} />
  </Stack.Navigator>
);

interface MainTabNavigatorProps {
  userRole: 'admin' | 'trainer' | 'member';
}

const MainTabNavigator: React.FC<MainTabNavigatorProps> = ({ userRole }) => {
  const getDashboardComponent = () => {
    switch (userRole) {
      case 'admin':
        return AdminDashboardStack;
      case 'trainer':
        return TrainerDashboardStack;
      case 'member':
        return MemberDashboardStack;
      default:
        return MemberDashboardStack;
    }
  };

  const getDashboardTitle = () => {
    switch (userRole) {
      case 'admin':
        return 'Admin';
      case 'trainer':
        return 'Trainer';
      case 'member':
        return 'Dashboard';
      default:
        return 'Dashboard';
    }
  };

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Dashboard') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Settings') {
            iconName = focused ? 'settings' : 'settings-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: fonts.sizes.sm,
          fontWeight: fonts.weights.medium,
        },
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.textOnPrimary,
        headerTitleStyle: {
          fontWeight: fonts.weights.bold,
          fontSize: fonts.sizes.lg,
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={getDashboardComponent()}
        options={{
          title: getDashboardTitle(),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          title: 'Profile',
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsStack}
        options={{
          title: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
