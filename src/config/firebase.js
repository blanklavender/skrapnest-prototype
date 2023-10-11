import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDpqh-2Y0bxz6OtFs-jCqQf93dGPxsqaZA",
  authDomain: "main-skrapnest.firebaseapp.com",
  projectId: "main-skrapnest",
  storageBucket: "main-skrapnest.appspot.com",
  messagingSenderId: "318125305532",
  appId: "1:318125305532:web:31d264fe27621434932ab9",
  measurementId: "G-HM9Z1K18DG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);