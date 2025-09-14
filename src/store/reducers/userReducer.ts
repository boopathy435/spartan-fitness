import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, UserRole } from '@/types';

interface UserState {
  users: User[];
  selectedUser: User | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: UserState = {
  users: [],
  selectedUser: null,
  isLoading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Fetch users by role
    fetchUsersStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchUsersSuccess: (state, action: PayloadAction<User[]>) => {
      state.isLoading = false;
      state.users = action.payload;
      state.error = null;
    },
    fetchUsersFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Select user
    selectUser: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload;
    },

    // Update user in list
    updateUserInList: (state, action: PayloadAction<User>) => {
      const index = state.users.findIndex(user => user.uid === action.payload.uid);
      if (index !== -1) {
        state.users[index] = action.payload;
      }
      if (state.selectedUser?.uid === action.payload.uid) {
        state.selectedUser = action.payload;
      }
    },

    // Add user to list
    addUserToList: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
    },

    // Remove user from list
    removeUserFromList: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter(user => user.uid !== action.payload);
      if (state.selectedUser?.uid === action.payload) {
        state.selectedUser = null;
      }
    },

    // Clear users
    clearUsers: (state) => {
      state.users = [];
      state.selectedUser = null;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  fetchUsersStart,
  fetchUsersSuccess,
  fetchUsersFailure,
  selectUser,
  updateUserInList,
  addUserToList,
  removeUserFromList,
  clearUsers,
  clearError,
  setLoading,
} = userSlice.actions;

export default userSlice.reducer;
