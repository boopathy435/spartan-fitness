import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Firebase configuration
// Replace these with your actual Firebase config values
const firebaseConfig = {
  apiKey: "AIzaSyB1bSKDI-g83rr3v1BpPaELJUhF7yX_e8k",
  authDomain: "spartan-62cd1.firebaseapp.com",
  projectId: "spartan-62cd1",
  storageBucket: "spartan-62cd1.firebasestorage.app",
  messagingSenderId: "385033968866",
  appId: "1:385033968866:web:5229b345c7c426e925d2bb",
  measurementId: "G-K48HRVRG3L"

};


// Initialize Firebase
let app: any;
let auth: any;
let db: any;
let storage: any;

try {
  app = initializeApp(firebaseConfig);
  


  auth = initializeAuth(app);

  // Initialize Firestore
  db = getFirestore(app);
  
  // Initialize Storage
  storage = getStorage(app);
} catch (error) {
  console.warn('Firebase initialization failed:', error);
  // Create mock objects to prevent app crashes
  app = null;
  auth = null;
  db = null;
  storage = null;
}

export { auth, db, storage };
export default app;
