import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDW_jn9wF3xp3rkKGpVpO-pq0wvFqyXujo",
  authDomain: "rang-b.firebaseapp.com",
  projectId: "rang-b",
  storageBucket: "rang-b.firebasestorage.app",
  messagingSenderId: "736150205654",
  appId: "1:736150205654:web:ab06ab2fe6fb06f93e0577",
  measurementId: "G-JZQ57CPFRB",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
