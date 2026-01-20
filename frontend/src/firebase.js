import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";

// 👇 PUNE DATELE REALE AICI (doar pentru test)
const firebaseConfig = {
  apiKey: "AIzaSyDamFZi5cEh0viD02pjP6VayDOxgv1sYDg",
  authDomain: "shop-chat-aff6b.firebaseapp.com",
  projectId: "shop-chat-aff6b",
  storageBucket: "shop-chat-aff6b.firebasestorage.app",
  messagingSenderId: "402429132157",
  appId: "1:402429132157:web:d4604b9a2b9a6ac3996014",
  measurementId: "G-FG34RDL5E7"
};
const app = initializeApp(firebaseConfig);

// Păstrăm setarea pentru conexiune stabilă
export const db = initializeFirestore(app, {
    experimentalForceLongPolling: true,
});

console.log("Firebase conectat la proiectul:", firebaseConfig.projectId);