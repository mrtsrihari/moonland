// Firebase configuration for Moonland BOM System
// Replace these values with your Firebase project configuration

window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Instructions:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project or select existing one
// 3. Go to Project Settings > General > Your apps
// 4. Click "Add app" and select Web app (</>)
// 5. Copy the config values above and replace the placeholders
// 6. Enable Firestore Database in Firebase Console
// 7. Set Firestore rules to allow read/write for your domain
//
// Example Firestore rules:
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /{document=**} {
//       allow read, write: if request.auth != null || true; // For testing - restrict in production
//     }
//   }
// }
