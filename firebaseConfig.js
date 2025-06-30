// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCPcd7O7eGJI7qUKIcUP6WBqUPflmqMSDY",
  authDomain: "comp1786-l10-rn-firebase-95752.firebaseapp.com",
  databaseURL: "https://comp1786-l10-rn-firebase-95752-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "comp1786-l10-rn-firebase-95752",
  storageBucket: "comp1786-l10-rn-firebase-95752.firebasestorage.app",
  messagingSenderId: "62393008014",
  appId: "1:62393008014:web:0a0c677d8365f3c0c82edf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const database = getDatabase(app);

export { database };