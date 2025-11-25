// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// Firebase configuration with provided settings
const firebaseConfig = {
  apiKey: "AIzaSyBVl1CgP7Yw8kZ_4Dz0Jn2Xyh1Mk7Fg3Qw", // Replace with your actual API key
  authDomain: "polytech-9619e.firebaseapp.com",
  databaseURL: "https://polytech-9619e-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "polytech-9619e",
  storageBucket: "polytech-9619e.appspot.com",
  messagingSenderId: "123456789012", // Replace with your actual sender ID
  appId: "1:123456789012:web:abcdef123456" // Replace with your actual app ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);

export default app;
