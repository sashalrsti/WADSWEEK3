// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_dZrsbm6vTbnXobPzph6NU7CkEQS8uBk",
  authDomain: "fir-auth-sasha-b34a5.firebaseapp.com",
  projectId: "fir-auth-sasha-b34a5",
  storageBucket: "fir-auth-sasha-b34a5.firebasestorage.app",
  messagingSenderId: "412971619582",
  appId: "1:412971619582:web:197d222bc9c33a9f9581af"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);