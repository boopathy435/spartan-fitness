import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User,
  GoogleAuthProvider,
  signInWithCredential,
} from 'firebase/auth';
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import {
  ref,
  uploadBytes,
  getDownloadURL,
  deleteObject,
} from 'firebase/storage';
import { auth, db, storage } from './firebaseConfig';
import { User as AppUser, UserRole, ApiResponse } from '@/types';
import { FIREBASE_COLLECTIONS, STORAGE_PATHS } from '@/constants';

// Auth Services
export class AuthService {
  static async signIn(email: string, password: string): Promise<ApiResponse<AppUser>> {
    try {
      if (!auth || !db) {
        return {
          success: false,
          error: 'Firebase not initialized. Please check your configuration.',
        };
      }
      
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Get user data from Firestore
      const userDoc = await getDoc(doc(db, FIREBASE_COLLECTIONS.USERS, user.uid));
      
      if (!userDoc.exists()) {
        throw new Error('User data not found');
      }
      
      const userData = userDoc.data() as AppUser;
      
      return {
        success: true,
        data: userData,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Sign in failed',
      };
    }
  }

  static async signUp(
    email: string,
    password: string,
    displayName: string,
    role: UserRole
  ): Promise<ApiResponse<AppUser>> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update display name
      await updateProfile(user, { displayName });
      
      // Create user document in Firestore
      const userData: AppUser = {
        uid: user.uid,
        email: user.email!,
        displayName,
        photoURL: user.photoURL || undefined,
        role,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      await setDoc(doc(db, FIREBASE_COLLECTIONS.USERS, user.uid), userData);
      
      return {
        success: true,
        data: userData,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Sign up failed',
      };
    }
  }

  static async signOut(): Promise<ApiResponse<null>> {
    try {
      await signOut(auth);
      return {
        success: true,
        data: null,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Sign out failed',
      };
    }
  }

  static async resetPassword(email: string): Promise<ApiResponse<null>> {
    try {
      await sendPasswordResetEmail(auth, email);
      return {
        success: true,
        data: null,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Password reset failed',
      };
    }
  }

  static async getCurrentUser(): Promise<AppUser | null> {
    const user = auth.currentUser;
    if (!user) return null;

    try {
      const userDoc = await getDoc(doc(db, FIREBASE_COLLECTIONS.USERS, user.uid));
      if (userDoc.exists()) {
        return userDoc.data() as AppUser;
      }
    } catch (error) {
      console.error('Error getting current user:', error);
    }
    
    return null;
  }
}

// User Services
export class UserService {
  static async updateProfile(uid: string, updates: Partial<AppUser>): Promise<ApiResponse<AppUser>> {
    try {
      const userRef = doc(db, FIREBASE_COLLECTIONS.USERS, uid);
      const updateData = {
        ...updates,
        updatedAt: serverTimestamp(),
      };
      
      await updateDoc(userRef, updateData);
      
      // Get updated user data
      const userDoc = await getDoc(userRef);
      const userData = userDoc.data() as AppUser;
      
      return {
        success: true,
        data: userData,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Profile update failed',
      };
    }
  }

  static async uploadProfilePicture(uid: string, imageUri: string): Promise<ApiResponse<string>> {
    try {
      const response = await fetch(imageUri);
      const blob = await response.blob();
      
      const storageRef = ref(storage, `${STORAGE_PATHS.PROFILE_PICTURES}/${uid}`);
      await uploadBytes(storageRef, blob);
      
      const downloadURL = await getDownloadURL(storageRef);
      
      // Update user profile with new photo URL
      await this.updateProfile(uid, { photoURL: downloadURL });
      
      return {
        success: true,
        data: downloadURL,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Profile picture upload failed',
      };
    }
  }

  static async getUsersByRole(role: UserRole): Promise<ApiResponse<AppUser[]>> {
    try {
      const q = query(
        collection(db, FIREBASE_COLLECTIONS.USERS),
        where('role', '==', role)
      );
      
      const querySnapshot = await getDocs(q);
      const users: AppUser[] = [];
      
      querySnapshot.forEach((doc) => {
        users.push(doc.data() as AppUser);
      });
      
      return {
        success: true,
        data: users,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to fetch users',
      };
    }
  }
}

// Workout Services
export class WorkoutService {
  static async createWorkoutPlan(planData: any): Promise<ApiResponse<any>> {
    try {
      const docRef = await addDoc(collection(db, FIREBASE_COLLECTIONS.WORKOUT_PLANS), {
        ...planData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      
      return {
        success: true,
        data: { id: docRef.id, ...planData },
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to create workout plan',
      };
    }
  }

  static async getWorkoutPlans(): Promise<ApiResponse<any[]>> {
    try {
      const querySnapshot = await getDocs(collection(db, FIREBASE_COLLECTIONS.WORKOUT_PLANS));
      const plans: any[] = [];
      
      querySnapshot.forEach((doc) => {
        plans.push({ id: doc.id, ...doc.data() });
      });
      
      return {
        success: true,
        data: plans,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to fetch workout plans',
      };
    }
  }
}

// Attendance Services
export class AttendanceService {
  static async checkIn(userId: string): Promise<ApiResponse<any>> {
    try {
      const attendanceData = {
        userId,
        checkInTime: serverTimestamp(),
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
      };
      
      const docRef = await addDoc(collection(db, FIREBASE_COLLECTIONS.ATTENDANCE), attendanceData);
      
      return {
        success: true,
        data: { id: docRef.id, ...attendanceData },
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Check-in failed',
      };
    }
  }

  static async checkOut(attendanceId: string): Promise<ApiResponse<any>> {
    try {
      const attendanceRef = doc(db, FIREBASE_COLLECTIONS.ATTENDANCE, attendanceId);
      await updateDoc(attendanceRef, {
        checkOutTime: serverTimestamp(),
      });
      
      return {
        success: true,
        data: null,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Check-out failed',
      };
    }
  }

  static async getAttendanceHistory(userId: string): Promise<ApiResponse<any[]>> {
    try {
      const q = query(
        collection(db, FIREBASE_COLLECTIONS.ATTENDANCE),
        where('userId', '==', userId)
      );
      
      const querySnapshot = await getDocs(q);
      const attendance: any[] = [];
      
      querySnapshot.forEach((doc) => {
        attendance.push({ id: doc.id, ...doc.data() });
      });
      
      return {
        success: true,
        data: attendance,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to fetch attendance history',
      };
    }
  }
}
