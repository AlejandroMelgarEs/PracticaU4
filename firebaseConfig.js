// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDuY95o0T0FWnfk8zgZ5xVYvLXPMyg6HYA",
  authDomain: "practica1-ff043.firebaseapp.com",
  projectId: "practica1-ff043",
  storageBucket: "practica1-ff043.firebasestorage.app",
  messagingSenderId: "851654701052",
  appId: "1:851654701052:web:098a7bd997eee50c4d8c79"
};

// Inicializa la app
const app = initializeApp(firebaseConfig);

// Exporta Firestore
export const db = getFirestore(app);
