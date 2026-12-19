// Paste your Firebase Project Config here before deploying to Firebase Hosting
window.FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

if (window.firebase && window.FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY") {
  firebase.initializeApp(window.FIREBASE_CONFIG);
  window.fbAuth = firebase.auth();
  window.fbDb = firebase.firestore();
}
