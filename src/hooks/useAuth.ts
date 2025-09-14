import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  signupStart,
  signupSuccess,
  signupFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  updateProfileStart,
  updateProfileSuccess,
  updateProfileFailure,
  resetPasswordStart,
  resetPasswordSuccess,
  resetPasswordFailure,
  clearError,
} from '@/store/reducers/authReducer';
import { AuthService, UserService } from '@/config/firebaseServices';
import { LoginForm, SignupForm, User } from '@/types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isLoading, error, isAuthenticated } = useAppSelector((state) => state.auth);

  const login = async (formData: LoginForm) => {
    dispatch(loginStart());
    dispatch(clearError());

    try {
      const result = await AuthService.signIn(formData.email, formData.password);
      
      if (result.success && result.data) {
        dispatch(loginSuccess(result.data));
        return { success: true };
      } else {
        dispatch(loginFailure(result.error || 'Login failed'));
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = 'An unexpected error occurred';
      dispatch(loginFailure(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const signup = async (formData: SignupForm) => {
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
        return { success: true };
      } else {
        dispatch(signupFailure(result.error || 'Signup failed'));
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = 'An unexpected error occurred';
      dispatch(signupFailure(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    dispatch(logoutStart());

    try {
      const result = await AuthService.signOut();
      
      if (result.success) {
        dispatch(logoutSuccess());
        return { success: true };
      } else {
        dispatch(logoutFailure(result.error || 'Logout failed'));
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = 'An unexpected error occurred';
      dispatch(logoutFailure(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return { success: false, error: 'No user logged in' };

    dispatch(updateProfileStart());

    try {
      const result = await UserService.updateProfile(user.uid, updates);
      
      if (result.success && result.data) {
        dispatch(updateProfileSuccess(result.data));
        return { success: true };
      } else {
        dispatch(updateProfileFailure(result.error || 'Profile update failed'));
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = 'An unexpected error occurred';
      dispatch(updateProfileFailure(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const resetPassword = async (email: string) => {
    dispatch(resetPasswordStart());

    try {
      const result = await AuthService.resetPassword(email);
      
      if (result.success) {
        dispatch(resetPasswordSuccess());
        return { success: true };
      } else {
        dispatch(resetPasswordFailure(result.error || 'Password reset failed'));
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = 'An unexpected error occurred';
      dispatch(resetPasswordFailure(errorMessage));
      return { success: false, error: errorMessage };
    }
  };

  const clearAuthError = () => {
    dispatch(clearError());
  };

  return {
    user,
    isLoading,
    error,
    isAuthenticated,
    login,
    signup,
    logout,
    updateProfile,
    resetPassword,
    clearError: clearAuthError,
  };
};
