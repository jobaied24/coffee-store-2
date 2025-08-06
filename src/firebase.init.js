// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9Iwe5dGfs81WZdyi6bqF8Pf57ZKJftQ4",
  authDomain: "coffee-store-auth-1f847.firebaseapp.com",
  projectId: "coffee-store-auth-1f847",
  storageBucket: "coffee-store-auth-1f847.firebasestorage.app",
  messagingSenderId: "834571362742",
  appId: "1:834571362742:web:26ecf418969feaffaf6117"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth=getAuth(app);
