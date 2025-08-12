
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_API_KEY,
  authDomain: "chat-app-bea76.firebaseapp.com",
  projectId: "chat-app-bea76",
  storageBucket: "chat-app-bea76.firebasestorage.app",
  messagingSenderId: "668823965241",
  appId: "1:668823965241:web:1ee3d224751503460d47e8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth()
export const db = getFirestore()
export const storage = getStorage()

