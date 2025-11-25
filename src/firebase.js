import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyB7b7XQQBfAy90q7dm2dpHWolqfA_Mpj2Q",
    authDomain: "pruebaweb-a17d1.firebaseapp.com",
    projectId: "pruebaweb-a17d1",
    storageBucket: "pruebaweb-a17d1.firebasestorage.app",
    messagingSenderId: "1019170865456",
    appId: "1:1019170865456:web:59088d87fca935adfb88f5",
    measurementId: "G-4RNYH6NBHB"
};

// Inicializar
const app = initializeApp(firebaseConfig);

// 🔹 Auth
export const auth = getAuth(app);

// 🔹 Google Login provider
export const googleProvider = new GoogleAuthProvider();

// 🔹 Firestore
export const db = getFirestore(app);
