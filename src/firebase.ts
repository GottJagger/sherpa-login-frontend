// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, browserLocalPersistence, signOut } from "firebase/auth";
import { getFirestore, doc, setDoc, runTransaction, getDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBjozsN_s6EBFY2OAj1DCdWgId2spQxvzs",
    authDomain: "sherpa-397515.firebaseapp.com",
    projectId: "sherpa-397515",
    storageBucket: "sherpa-397515.appspot.com",
    messagingSenderId: "290623273192",
    appId: "1:290623273192:web:50e951ac41a0803e8db15d",
    measurementId: "G-KFQ3PN7KQB"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { browserLocalPersistence, auth, db, createUserWithEmailAndPassword, doc, setDoc, runTransaction, signInWithEmailAndPassword, getDoc, signOut };
