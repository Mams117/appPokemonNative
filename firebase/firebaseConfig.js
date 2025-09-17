import { initializeApp } from "firebase/app";
// firebaseConfig.js
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAiuj5m8TZg2CF3ISKj8F0nCkpJ1jH_MOM",
  authDomain: "fescproject.firebaseapp.com",
  projectId: "fescproject",
  storageBucket: "fescproject.firebasestorage.app",
  messagingSenderId: "1077130667782",
  appId: "1:1077130667782:web:feb543d22fe9043a00e087",
  measurementId: "G-5ES3Q5576Z"
};

const app = initializeApp(firebaseConfig);
export const FIREBASE_AUTH = getAuth(app);
export const FIREBASE_DB = getFirestore(app);



