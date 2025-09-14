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
  loginStart,
  loginSuccess,
  loginFailure,
  clearError,
} from '@/store/reducers/authReducer';
import { AuthService } from '@/config/firebaseServices';
import { VALIDATION_RULES, ERROR_MESSAGES } from '@/constants';
import { colors } from '@/styles/colors';
import { sharedStyles } from '@/styles/sharedStyles';

import Header from '@/components/headers/Header';
import Button from '@/components/buttons/Button';
import Input from '@/components/inputs/Input';
import Text from '@/components/texts/Text';
import LoadingView from '@/components/views/LoadingView';

const LoginScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

    // Password validation
    if (!formData.password) {
      newErrors.password = ERROR_MESSAGES.REQUIRED_FIELD;
    } else if (formData.password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
      newErrors.password = ERROR_MESSAGES.PASSWORD_TOO_SHORT;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    dispatch(loginStart());
    dispatch(clearError());

    try {
      const result = await AuthService.signIn(formData.email, formData.password);
      
      if (result.success && result.data) {
        dispatch(loginSuccess(result.data));
      } else {
        dispatch(loginFailure(result.error || ERROR_MESSAGES.AUTH_ERROR));
      }
    } catch (error) {
      dispatch(loginFailure(ERROR_MESSAGES.UNKNOWN_ERROR));
    }
  };

  const handleSignup = () => {
    // Navigation will be handled by the navigation system
    console.log('Navigate to signup');
  };

  const handleForgotPassword = () => {
    // Navigation will be handled by the navigation system
    console.log('Navigate to forgot password');
  };

  if (isLoading) {
    return <LoadingView message="Signing in..." />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header
        title="Welcome Back"
        backgroundColor={colors.primary}
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text variant="h1" align="center" style={styles.title}>
            Spartan Fitness
          </Text>
          
          <Text variant="body" align="center" color="textSecondary" style={styles.subtitle}>
            Sign in to your account
          </Text>

          <View style={styles.form}>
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

            {error && (
              <Text color="error" style={styles.errorText}>
                {error}
              </Text>
            )}

            <Button
              title="Sign In"
              onPress={handleLogin}
              variant="primary"
              size="large"
              style={styles.loginButton}
            />

            <Button
              title="Forgot Password?"
              onPress={handleForgotPassword}
              variant="outline"
              style={styles.forgotButton}
            />
          </View>

          <View style={styles.signupContainer}>
            <Text variant="body" color="textSecondary">
              Don't have an account?{' '}
            </Text>
            <Button
              title="Sign Up"
              onPress={handleSignup}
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
  
  loginButton: {
    marginTop: 16,
    marginBottom: 16,
  },
  
  forgotButton: {
    marginBottom: 8,
  },
  
  errorText: {
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
});

export default LoginScreen;
