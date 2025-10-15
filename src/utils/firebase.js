import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyBr2DC3xrpxLO6LDUZbmj-f-BnuoRtwh4I",
  authDomain: "pgs-music-club.firebaseapp.com",
  databaseURL: "https://pgs-music-club-default-rtdb.firebaseio.com",
  projectId: "pgs-music-club",
  storageBucket: "pgs-music-club.firebasestorage.app",
  messagingSenderId: "468967409921",
  appId: "1:468967409921:web:0183f27edd4b021aca3300",
  measurementId: "G-7PMYZPVH4P"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

export { auth, db };
