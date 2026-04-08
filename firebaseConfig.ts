import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your actual Firebase project config when ready
const firebaseConfig = {
  apiKey: "AIzaSyDummyKey-not-a-real-key",
  authDomain: "budddybudget-dummy.firebaseapp.com",
  projectId: "budddybudget-dummy",
  storageBucket: "budddybudget-dummy.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcd1234dummy"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
