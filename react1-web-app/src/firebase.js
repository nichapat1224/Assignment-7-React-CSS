// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAz6im5-XVUnYzvxg4bzawy7l0yZAbXIwM",
  authDomain: "seksan-1651c.firebaseapp.com",
  projectId: "seksan-1651c",
  storageBucket: "seksan-1651c.firebasestorage.app",
  messagingSenderId: "165713472703",
  appId: "1:165713472703:web:d67bdc1fc77bd00e9eea0a",
  measurementId: "G-MGW8SSE1WC"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);