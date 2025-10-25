// Firebase Configuration
// Replace these values with your own Firebase project credentials
// Get them from: Firebase Console > Project Settings > Your apps > Web app

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAlVqabYjKimP5OE6bMYLfdEmtNKVaL7TI",
  authDomain: "cloud-notes-app-18310.firebaseapp.com",
  databaseURL: "https://cloud-notes-app-18310-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "cloud-notes-app-18310",
  storageBucket: "cloud-notes-app-18310.firebasestorage.app",
  messagingSenderId: "815353405783",
  appId: "1:815353405783:web:ba66cff58f35d0f29b1e12",
  measurementId: "G-VKKVFE850Z"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Get references to Firebase services
const database = firebase.database();
const auth = firebase.auth();

// Export for use in other files
window.database = database;
window.auth = auth;
