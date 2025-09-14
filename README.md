# Spartan Fitness Gym App

A comprehensive React Native gym management app built with Expo, Redux Toolkit, and Firebase.

## 🏗️ Project Structure

```
src/
├── assets/                 # Images, fonts, and other static assets
├── components/            # Reusable UI components
│   ├── buttons/          # Button components
│   ├── cards/            # Card components
│   ├── headers/          # Header components
│   ├── inputs/           # Input components
│   ├── texts/            # Text components
│   └── views/            # View components
├── config/               # Configuration files
│   ├── firebaseConfig.ts # Firebase setup
│   └── firebaseServices.ts # Firebase service layer
├── constants/            # App constants and configuration
├── navigation/           # Navigation setup
│   ├── AuthStack.tsx    # Authentication navigation
│   ├── MainTabNavigator.tsx # Main app navigation
│   └── index.tsx        # Root navigator
├── screens/             # App screens
│   ├── auth/            # Authentication screens
│   ├── home/            # Dashboard screens
│   ├── profile/         # Profile screens
│   └── settings/        # Settings screens
├── store/               # Redux store
│   ├── reducers/        # Redux reducers
│   ├── hooks.ts         # Typed Redux hooks
│   └── store.ts         # Store configuration
├── styles/              # Styling system
│   ├── colors.ts        # Color palette
│   ├── fonts.ts         # Font configuration
│   └── sharedStyles.ts  # Shared styles
└── types/               # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd spartan-fitness-gym
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Enable Storage
   - Get your Firebase configuration
   - Update `src/config/firebaseConfig.ts` with your Firebase config

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## 🔥 Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "Spartan Fitness Gym"
4. Enable Google Analytics (optional)
5. Create project

### 2. Configure Authentication

1. In Firebase Console, go to Authentication > Sign-in method
2. Enable "Email/Password" provider
3. Optionally enable "Google" provider for social login

### 3. Configure Firestore Database

1. Go to Firestore Database
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location for your database

### 4. Configure Storage

1. Go to Storage
2. Click "Get started"
3. Review security rules and click "Next"
4. Choose a location for your storage bucket

### 5. Update Firebase Configuration

Replace the placeholder values in `src/config/firebaseConfig.ts`:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## 🛡️ Firebase Security Rules

### Firestore Security Rules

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

### Storage Security Rules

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

## 💰 Firebase Cost Optimization

### 1. Firestore Optimization

- **Use indexes efficiently**: Create composite indexes for complex queries
- **Limit reads**: Use pagination and limit queries
- **Cache data**: Implement local caching with Redux
- **Batch operations**: Use batch writes for multiple operations
- **Offline support**: Enable offline persistence

### 2. Storage Optimization

- **Compress images**: Resize and compress images before upload
- **Use appropriate formats**: Use WebP for better compression
- **Implement cleanup**: Delete unused files regularly

### 3. Authentication Optimization

- **Use custom claims**: Store user roles in custom claims
- **Implement session management**: Use refresh tokens efficiently
- **Monitor usage**: Set up billing alerts

### 4. General Best Practices

- **Enable App Check**: Protect your Firebase resources
- **Use Firebase Emulator**: Test locally to reduce costs
- **Monitor usage**: Set up Firebase monitoring and alerts
- **Implement caching**: Use React Query or SWR for data caching
- **Optimize bundle size**: Use code splitting and tree shaking

## 🎨 Features

### Authentication
- Email/Password login
- User registration with role selection
- Password reset functionality
- Profile picture upload

### Role-Based Access
- **Administrator**: Manage users, trainers, and gym data
- **Trainer**: Create workout plans, track member progress
- **Member**: View workout plans, check-in, track progress

### Core Features
- Dashboard with role-specific content
- User profile management
- Workout plan management
- Attendance tracking
- Settings and preferences

## 🛠️ Development

### Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm run web` - Run on web browser

### Code Style

- Use TypeScript for all files
- Follow React Native best practices
- Use functional components with hooks
- Implement proper error handling
- Write clean, readable code

### Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Type checking
npm run type-check
```

## 📱 Building for Production

### Android

```bash
# Build APK
expo build:android

# Build AAB (recommended for Play Store)
expo build:android --type app-bundle
```

### iOS

```bash
# Build for iOS
expo build:ios
```

## 🚀 Deployment

### Expo Application Services (EAS)

1. Install EAS CLI
   ```bash
   npm install -g @expo/eas-cli
   ```

2. Login to Expo
   ```bash
   eas login
   ```

3. Configure EAS
   ```bash
   eas build:configure
   ```

4. Build for production
   ```bash
   eas build --platform all
   ```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support, email support@spartanfitness.com or create an issue in the repository.

## 🔄 Updates

- **v1.0.0**: Initial release with basic gym management features
- Future updates will include advanced analytics, social features, and more customization options
