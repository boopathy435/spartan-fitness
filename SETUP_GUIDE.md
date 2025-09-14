# Spartan Fitness Gym - Complete Setup Guide

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 16+ installed
- Expo CLI: `npm install -g @expo/cli`
- iOS Simulator (Mac) or Android Studio
- Firebase account

### 2. Installation Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start

# 3. Run on device/simulator
# Press 'i' for iOS or 'a' for Android
```

## 🔥 Firebase Configuration

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Name: "Spartan Fitness Gym"
4. Enable Google Analytics (optional)

### Step 2: Enable Authentication
1. Go to Authentication > Sign-in method
2. Enable "Email/Password"
3. Optionally enable "Google" for social login

### Step 3: Set up Firestore Database
1. Go to Firestore Database
2. Click "Create database"
3. Choose "Start in test mode"
4. Select location (choose closest to your users)

### Step 4: Configure Storage
1. Go to Storage
2. Click "Get started"
3. Review rules and click "Next"
4. Choose location

### Step 5: Get Firebase Config
1. Go to Project Settings > General
2. Scroll to "Your apps" section
3. Click "Add app" > Web app
4. Register app with name "Spartan Fitness Gym"
5. Copy the config object

### Step 6: Update App Configuration
Replace the config in `src/config/firebaseConfig.ts`:

```typescript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## 🛡️ Security Rules Setup

### Firestore Rules
Go to Firestore > Rules and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Workout plans - trainers and admins can create, everyone can read
    match /workoutPlans/{planId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['trainer', 'admin']);
    }
    
    // Attendance - users can create their own, trainers/admins can read all
    match /attendance/{attendanceId} {
      allow create: if request.auth != null && 
        request.auth.uid == resource.data.userId;
      allow read: if request.auth != null && 
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['trainer', 'admin'] ||
         request.auth.uid == resource.data.userId);
    }
  }
}
```

### Storage Rules
Go to Storage > Rules and replace with:

```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // Profile pictures - users can upload their own
    match /profilePictures/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Workout images - trainers and admins can upload
    match /workoutImages/{allPaths=**} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
        (get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role in ['trainer', 'admin']);
    }
  }
}
```

## 📱 Testing the App

### 1. Create Test Users
1. Run the app: `npm start`
2. Open on device/simulator
3. Go to Sign Up screen
4. Create accounts with different roles:
   - Admin: admin@test.com
   - Trainer: trainer@test.com  
   - Member: member@test.com

### 2. Test Features by Role

#### Admin Features
- View user statistics
- Manage users and trainers
- View reports and analytics

#### Trainer Features
- Create workout plans
- Manage members
- Track member progress
- View today's schedule

#### Member Features
- Check in/out
- View assigned workout plans
- Track personal progress
- View attendance history

## 🚀 Building for Production

### 1. Install EAS CLI
```bash
npm install -g @expo/eas-cli
```

### 2. Login to Expo
```bash
eas login
```

### 3. Configure EAS
```bash
eas build:configure
```

### 4. Build for Production
```bash
# Build for both platforms
eas build --platform all

# Or build individually
eas build --platform ios
eas build --platform android
```

### 5. Submit to App Stores
```bash
# Submit to App Store
eas submit --platform ios

# Submit to Google Play
eas submit --platform android
```

## 🔧 Troubleshooting

### Common Issues

#### 1. Metro bundler issues
```bash
# Clear cache and restart
npx expo start --clear
```

#### 2. Firebase connection issues
- Check Firebase config values
- Verify internet connection
- Check Firebase project settings

#### 3. Build failures
```bash
# Clear all caches
npm run clean
npx expo install --fix
```

#### 4. TypeScript errors
```bash
# Check types
npx tsc --noEmit
```

### Performance Optimization

1. **Enable Hermes** (Android)
2. **Use Flipper** for debugging
3. **Profile with React DevTools**
4. **Optimize images** before upload
5. **Implement proper caching**

## 📊 Monitoring and Analytics

### 1. Firebase Analytics
- Track user engagement
- Monitor app performance
- Set up conversion events

### 2. Crashlytics
- Monitor app crashes
- Get detailed crash reports
- Track stability metrics

### 3. Performance Monitoring
- Monitor app startup time
- Track network requests
- Monitor memory usage

## 🔐 Security Best Practices

1. **Never commit Firebase config** with real keys
2. **Use environment variables** for sensitive data
3. **Implement proper validation** on client and server
4. **Use Firebase Security Rules** effectively
5. **Regular security audits**

## 📈 Scaling Considerations

### 1. Database Optimization
- Use proper indexing
- Implement pagination
- Cache frequently accessed data

### 2. Storage Optimization
- Compress images
- Use CDN for static assets
- Implement cleanup policies

### 3. Authentication Scaling
- Use custom claims for roles
- Implement session management
- Monitor authentication metrics

## 🆘 Support

- **Documentation**: Check README.md
- **Issues**: Create GitHub issue
- **Email**: support@spartanfitness.com
- **Discord**: Join our community server

## 🎯 Next Steps

1. **Customize branding** and colors
2. **Add more features** based on user feedback
3. **Implement push notifications**
4. **Add social features**
5. **Integrate payment processing**
6. **Add advanced analytics**

---

**Happy coding! 🏋️‍♂️💪**
