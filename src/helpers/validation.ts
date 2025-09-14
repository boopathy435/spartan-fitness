import { VALIDATION_RULES, ERROR_MESSAGES } from '@/constants';

export const validateEmail = (email: string): string | null => {
  if (!email) {
    return ERROR_MESSAGES.REQUIRED_FIELD;
  }
  
  if (!VALIDATION_RULES.EMAIL_REGEX.test(email)) {
    return ERROR_MESSAGES.INVALID_EMAIL;
  }
  
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return ERROR_MESSAGES.REQUIRED_FIELD;
  }
  
  if (password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
    return ERROR_MESSAGES.PASSWORD_TOO_SHORT;
  }
  
  return null;
};

export const validateDisplayName = (displayName: string): string | null => {
  if (!displayName) {
    return ERROR_MESSAGES.REQUIRED_FIELD;
  }
  
  if (displayName.length < VALIDATION_RULES.DISPLAY_NAME_MIN_LENGTH) {
    return ERROR_MESSAGES.DISPLAY_NAME_TOO_SHORT;
  }
  
  return null;
};

export const validateConfirmPassword = (password: string, confirmPassword: string): string | null => {
  if (!confirmPassword) {
    return ERROR_MESSAGES.REQUIRED_FIELD;
  }
  
  if (password !== confirmPassword) {
    return ERROR_MESSAGES.PASSWORDS_DONT_MATCH;
  }
  
  return null;
};

export const validateForm = (formData: Record<string, any>, rules: Record<string, (value: any) => string | null>): Record<string, string> => {
  const errors: Record<string, string> = {};
  
  Object.keys(rules).forEach(key => {
    const error = rules[key](formData[key]);
    if (error) {
      errors[key] = error;
    }
  });
  
  return errors;
};
