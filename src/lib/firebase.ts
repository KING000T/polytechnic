// Firebase configuration and initialization
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// Firebase configuration with provided settings
const firebaseConfig = {
  apiKey: "AIzaSyAaZJ5ZW2IIWSTTZCNtQtBMdv4m5Bo1d3A", 
  authDomain: "polytech-9619e.firebaseapp.com",
  databaseURL: "https://polytech-9619e-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "polytech-9619e",
  storageBucket: "polytech-9619e.appspot.com",
  messagingSenderId: "31809645528", 
  appId: "1:1:31809645528:android:b19620d82c04b6d76f60ad" 
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Realtime Database and get a reference to the service
export const database = getDatabase(app);

export default app;
