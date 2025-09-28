import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyD_bBImUfhf0vTQE1qS4KdkBIUORsa3xQQ",
  authDomain: "portfoliorishitha.firebaseapp.com",
  projectId: "portfoliorishitha",
  storageBucket: "portfoliorishitha.firebasestorage.app",
  messagingSenderId: "937141399323",
  appId: "1:937141399323:web:46a76b0d2370d3a5492dbe",
  measurementId: "G-3XKRBFMK8F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;