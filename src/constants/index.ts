import { UserRole } from '@/types';

// App Configuration
export const APP_CONFIG = {
  name: 'Spartan Fitness Gym',
  version: '1.0.0',
  supportEmail: 'support@spartanfitness.com',
};

// User Roles
export const USER_ROLES: Record<UserRole, string> = {
  admin: 'Administrator',
  trainer: 'Trainer',
  member: 'Member',
};

// Firebase Collections
export const FIREBASE_COLLECTIONS = {
  USERS: 'users',
  WORKOUT_PLANS: 'workoutPlans',
  ATTENDANCE: 'attendance',
  GYM_SESSIONS: 'gymSessions',
};

// Storage Paths
export const STORAGE_PATHS = {
  PROFILE_PICTURES: 'profilePictures',
  WORKOUT_IMAGES: 'workoutImages',
};

// Validation Rules
export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 6,
  DISPLAY_NAME_MIN_LENGTH: 2,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: 'auth/login',
    SIGNUP: 'auth/signup',
    LOGOUT: 'auth/logout',
    RESET_PASSWORD: 'auth/reset-password',
  },
  USERS: {
    PROFILE: 'users/profile',
    UPDATE_PROFILE: 'users/update-profile',
  },
  WORKOUTS: {
    PLANS: 'workouts/plans',
    CREATE_PLAN: 'workouts/create-plan',
  },
};

// Navigation Constants
export const NAVIGATION_CONSTANTS = {
  AUTH_STACK: 'Auth',
  MAIN_STACK: 'Main',
  LOGIN_SCREEN: 'Login',
  SIGNUP_SCREEN: 'Signup',
  DASHBOARD_SCREEN: 'Dashboard',
  PROFILE_SCREEN: 'Profile',
  SETTINGS_SCREEN: 'Settings',
};

// Error Messages
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'Please enter a valid email address',
  PASSWORD_TOO_SHORT: `Password must be at least ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} characters`,
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  DISPLAY_NAME_TOO_SHORT: `Display name must be at least ${VALIDATION_RULES.DISPLAY_NAME_MIN_LENGTH} characters`,
  REQUIRED_FIELD: 'This field is required',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  AUTH_ERROR: 'Authentication failed. Please try again.',
  UNKNOWN_ERROR: 'An unknown error occurred',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in',
  SIGNUP_SUCCESS: 'Account created successfully',
  LOGOUT_SUCCESS: 'Successfully logged out',
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_RESET: 'Password reset email sent',
};

// Screen Dimensions
export const SCREEN_DIMENSIONS = {
  WINDOW_WIDTH: 0,
  WINDOW_HEIGHT: 0,
  SCREEN_WIDTH: 0,
  SCREEN_HEIGHT: 0,
};

// Animation Durations
export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};
