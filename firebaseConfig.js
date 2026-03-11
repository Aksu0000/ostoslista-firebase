// firebaseConfig.js
import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDGlFobM2w-XBGrv2aQqdEo2gZN3e3-g5E",
  authDomain: "ostoslista-firebase-eee10.firebaseapp.com",
  databaseURL: "https://ostoslista-firebase-eee10-default-rtdb.firebaseio.com",
  projectId: "ostoslista-firebase-eee10",
  storageBucket: "ostoslista-firebase-eee10.firebasestorage.app",
  messagingSenderId: "589707855388",
  appId: "1:589707855388:web:1cc67c5ce5740553c581d9"
};

// Alustetaan app vain jos sitä ei ole vielä
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Exportataan database
export const database = getDatabase(app);