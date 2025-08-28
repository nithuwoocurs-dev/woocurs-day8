// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDjd9TyXHYDmIwr7xaXmQVykreNBbljFrQ",
  authDomain: "woocurs-project.firebaseapp.com",
  projectId: "woocurs-project",
  storageBucket: "woocurs-project.appspot.com",
  messagingSenderId: "1025922917313",
  appId: "1:1025922917313:web:31439712a0b66b5a63c540",
  measurementId: "G-CF6LF5ZZ70"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Analytics should only run in browser
export let analytics;
if (typeof window !== "undefined" && firebaseConfig.measurementId) {
  analytics = getAnalytics(app);
}

export default app;
