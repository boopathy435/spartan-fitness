export const colors = {
  // Primary Colors
  primary: '#2E7D32', // Dark Green
  primaryLight: '#4CAF50', // Light Green
  primaryDark: '#1B5E20', // Darker Green
  
  // Secondary Colors
  secondary: '#FF6F00', // Orange
  secondaryLight: '#FF9800', // Light Orange
  secondaryDark: '#E65100', // Dark Orange
  
  // Background Colors
  background: '#FAFAFA', // Light Gray
  surface: '#FFFFFF', // White
  surfaceVariant: '#F5F5F5', // Light Gray
  
  // Text Colors
  text: '#212121', // Dark Gray
  textSecondary: '#757575', // Medium Gray
  textDisabled: '#BDBDBD', // Light Gray
  textOnPrimary: '#FFFFFF', // White
  
  // Status Colors
  success: '#4CAF50', // Green
  warning: '#FF9800', // Orange
  error: '#F44336', // Red
  info: '#2196F3', // Blue
  
  // Border Colors
  border: '#E0E0E0', // Light Gray
  borderLight: '#F5F5F5', // Very Light Gray
  borderDark: '#BDBDBD', // Medium Gray
  
  // Shadow Colors
  shadow: 'rgba(0, 0, 0, 0.1)',
  shadowDark: 'rgba(0, 0, 0, 0.2)',
  
  // Gradient Colors
  gradientStart: '#2E7D32',
  gradientEnd: '#4CAF50',
  
  // Role-based Colors
  admin: '#9C27B0', // Purple
  trainer: '#FF9800', // Orange
  member: '#2196F3', // Blue
  
  // Workout Colors
  cardio: '#F44336', // Red
  strength: '#FF9800', // Orange
  flexibility: '#4CAF50', // Green
  balance: '#2196F3', // Blue
} as const;

export type ColorKey = keyof typeof colors;
