
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA1qgEv4cY8UXhpReytOqEd9vjjChV42WE",
  authDomain: "e-commerce-830d3.firebaseapp.com",
  projectId: "e-commerce-830d3",
  storageBucket: "e-commerce-830d3.firebasestorage.app",
  messagingSenderId: "287888046063",
  appId: "1:287888046063:web:97d43f43ec6b4eded0681a"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export default app;
