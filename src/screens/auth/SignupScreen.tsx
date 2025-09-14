import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  signupStart,
  signupSuccess,
  signupFailure,
  clearError,
} from '@/store/reducers/authReducer';
import { AuthService } from '@/config/firebaseServices';
import { VALIDATION_RULES, ERROR_MESSAGES, USER_ROLES } from '@/constants';
import { colors } from '@/styles/colors';
import { sharedStyles } from '@/styles/sharedStyles';

import Header from '@/components/headers/Header';
import Button from '@/components/buttons/Button';
import Input from '@/components/inputs/Input';
import Text from '@/components/texts/Text';
import LoadingView from '@/components/views/LoadingView';

const SignupScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    displayName: '',
    role: 'member' as 'admin' | 'trainer' | 'member',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (!VALIDATION_RULES.EMAIL_REGEX.test(formData.email)) {
      newErrors.email = ERROR_MESSAGES.INVALID_EMAIL;
    }

    // Display name validation
    if (!formData.displayName) {
      newErrors.displayName = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (formData.displayName.length < VALIDATION_RULES.DISPLAY_NAME_MIN_LENGTH) {
      newErrors.displayName = ERROR_MESSAGES.DISPLAY_NAME_TOO_SHORT;
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (formData.password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
      newErrors.password = ERROR_MESSAGES.PASSWORD_TOO_SHORT;
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = ERROR_MESSAGES.PASSWORDS_DONT_MATCH;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    dispatch(signupStart());
    dispatch(clearError());

    try {
      const result = await AuthService.signUp(
        formData.email,
        formData.password,
        formData.displayName,
        formData.role
      );
      
      if (result.success && result.data) {
        dispatch(signupSuccess(result.data));
      } else {
        dispatch(signupFailure(result.error || ERROR_MESSAGES.AUTH_ERROR));
      }
    } catch (error) {
      dispatch(signupFailure(ERROR_MESSAGES.UNKNOWN_ERROR));
    }
  };

  const handleLogin = () => {
    // Navigation will be handled by the navigation system
    console.log('Navigate to login');
  };

  const handleRoleChange = (role: 'admin' | 'trainer' | 'member') => {
    setFormData({ ...formData, role });
  };

  if (isLoading) {
    return <LoadingView message="Creating account..." />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header
        title="Create Account"
        showBackButton
        onBackPress={handleLogin}
        backgroundColor={colors.primary}
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text variant="h2" align="center" style={styles.title}>
            Join Spartan Fitness
          </Text>
          
          <Text variant="body" align="center" color="textSecondary" style={styles.subtitle}>
            Create your account to get started
          </Text>

          <View style={styles.form}>
            <Input
              label="Full Name"
              placeholder="Enter your full name"
              value={formData.displayName}
              onChangeText={(text) => setFormData({ ...formData, displayName: text })}
              error={errors.displayName}
              leftIcon="person"
            />

            <Input
              label="Email"
              placeholder="Enter your email"
              value={formData.email}
              onChangeText={(text) => setFormData({ ...formData, email: text })}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.email}
              leftIcon="mail"
            />

            <Input
              label="Password"
              placeholder="Enter your password"
              value={formData.password}
              onChangeText={(text) => setFormData({ ...formData, password: text })}
              secureTextEntry
              error={errors.password}
              leftIcon="lock-closed"
            />

            <Input
              label="Confirm Password"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChangeText={(text) => setFormData({ ...formData, confirmPassword: text })}
              secureTextEntry
              error={errors.confirmPassword}
              leftIcon="lock-closed"
            />

            {/* Role Selection */}
            <View style={styles.roleContainer}>
              <Text variant="label" style={styles.roleLabel}>
                Account Type
              </Text>
              <View style={styles.roleButtons}>
                {Object.entries(USER_ROLES).map(([key, value]) => (
                  <Button
                    key={key}
                    title={value}
                    onPress={() => handleRoleChange(key as 'admin' | 'trainer' | 'member')}
                    variant={formData.role === key ? 'primary' : 'outline'}
                    size="small"
                    style={styles.roleButton}
                  />
                ))}
              </View>
            </View>

            {error && (
              <Text color="error" style={styles.errorText}>
                {error}
              </Text>
            )}

            <Button
              title="Create Account"
              onPress={handleSignup}
              variant="primary"
              size="large"
              style={styles.signupButton}
            />
          </View>

          <View style={styles.loginContainer}>
            <Text variant="body" color="textSecondary">
              Already have an account?{' '}
            </Text>
            <Button
              title="Sign In"
              onPress={handleLogin}
              variant="outline"
              size="small"
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
    flexGrow: 1,
  },
  
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  
  title: {
    marginBottom: 8,
  },
  
  subtitle: {
    marginBottom: 32,
  },
  
  form: {
    marginBottom: 24,
  },
  
  roleContainer: {
    marginBottom: 16,
  },
  
  roleLabel: {
    marginBottom: 8,
  },
  
  roleButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  
  roleButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  
  signupButton: {
    marginTop: 16,
  },
  
  errorText: {
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
});

export default SignupScreen;
