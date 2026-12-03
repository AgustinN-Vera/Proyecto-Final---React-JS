import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB36fYDyojkmz4rGZsXmuu3ss5-7Ry_oqA",
  authDomain: "mi-proyecto-a5b0a.firebaseapp.com",
  projectId: "mi-proyecto-a5b0a",
  storageBucket: "mi-proyecto-a5b0a.firebasestorage.app",
  messagingSenderId: "790200504618",
  appId: "1:790200504618:web:38d423d8386322fa6dce53",
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

const auth = getAuth(app);

export { db, auth };
