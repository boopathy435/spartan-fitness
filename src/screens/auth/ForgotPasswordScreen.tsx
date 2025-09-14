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
  resetPasswordStart,
  resetPasswordSuccess,
  resetPasswordFailure,
  clearError,
} from '@/store/reducers/authReducer';
import { AuthService } from '@/config/firebaseServices';
import { VALIDATION_RULES, ERROR_MESSAGES, SUCCESS_MESSAGES } from '@/constants';
import { colors } from '@/styles/colors';

import Header from '@/components/headers/Header';
import Button from '@/components/buttons/Button';
import Input from '@/components/inputs/Input';
import Text from '@/components/texts/Text';
import LoadingView from '@/components/views/LoadingView';

const ForgotPasswordScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);

  const validateEmail = () => {
    if (!email) {
      setEmailError(ERROR_MESSAGES.REQUIRED_FIELD);
      return false;
    } else if (!VALIDATION_RULES.EMAIL_REGEX.test(email)) {
      setEmailError(ERROR_MESSAGES.INVALID_EMAIL);
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleResetPassword = async () => {
    if (!validateEmail()) return;

    dispatch(resetPasswordStart());
    dispatch(clearError());

    try {
      const result = await AuthService.resetPassword(email);
      
      if (result.success) {
        dispatch(resetPasswordSuccess());
        setIsEmailSent(true);
        Alert.alert('Success', SUCCESS_MESSAGES.PASSWORD_RESET);
      } else {
        dispatch(resetPasswordFailure(result.error || ERROR_MESSAGES.UNKNOWN_ERROR));
      }
    } catch (error) {
      dispatch(resetPasswordFailure(ERROR_MESSAGES.UNKNOWN_ERROR));
    }
  };

  const handleBackToLogin = () => {
    // Navigation will be handled by the navigation system
    console.log('Navigate back to login');
  };

  const handleResendEmail = () => {
    setIsEmailSent(false);
    handleResetPassword();
  };

  if (isLoading) {
    return <LoadingView message="Sending reset email..." />;
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header
        title="Reset Password"
        showBackButton
        onBackPress={handleBackToLogin}
        backgroundColor={colors.primary}
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          {!isEmailSent ? (
            <>
              <Text variant="h2" align="center" style={styles.title}>
                Forgot Password?
              </Text>
              
              <Text variant="body" align="center" color="textSecondary" style={styles.subtitle}>
                Enter your email address and we'll send you a link to reset your password.
              </Text>

              <View style={styles.form}>
                <Input
                  label="Email"
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  error={emailError}
                  leftIcon="mail"
                />

                {error && (
                  <Text color="error" style={styles.errorText}>
                    {error}
                  </Text>
                )}

                <Button
                  title="Send Reset Email"
                  onPress={handleResetPassword}
                  variant="primary"
                  size="large"
                  style={styles.resetButton}
                />
              </View>
            </>
          ) : (
            <>
              <View style={styles.successContainer}>
                <Text variant="h2" align="center" style={styles.title}>
                  Check Your Email
                </Text>
                
                <Text variant="body" align="center" color="textSecondary" style={styles.subtitle}>
                  We've sent a password reset link to {email}
                </Text>

                <View style={styles.successActions}>
                  <Button
                    title="Resend Email"
                    onPress={handleResendEmail}
                    variant="outline"
                    size="large"
                    style={styles.resendButton}
                  />
                  
                  <Button
                    title="Back to Login"
                    onPress={handleBackToLogin}
                    variant="primary"
                    size="large"
                    style={styles.loginButton}
                  />
                </View>
              </View>
            </>
          )}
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
  
  resetButton: {
    marginTop: 16,
  },
  
  errorText: {
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  
  successContainer: {
    alignItems: 'center',
  },
  
  successActions: {
    width: '100%',
    marginTop: 32,
  },
  
  resendButton: {
    marginBottom: 16,
  },
  
  loginButton: {
    marginBottom: 8,
  },
});

export default ForgotPasswordScreen;
