import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAgHeHgv9oqY-Io-eI6z7hLzciaKigAtQg",
    authDomain: "myecommercesite-80356.firebaseapp.com",
    projectId: "myecommercesite-80356",
    storageBucket: "myecommercesite-80356.firebasestorage.app",
    messagingSenderId: "668433026561",
    appId: "1:668433026561:web:e0a2164563b389c762fa00",
    measurementId: "G-E2DTSJ5Q5K"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
