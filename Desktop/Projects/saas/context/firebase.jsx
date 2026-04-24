"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { initializeApp, getApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile as firebaseUpdateProfile,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBEixh6DkpLQUkuhfjbdojZ3t886vFom2k",
  authDomain: "saas-ecc45.firebaseapp.com",
  projectId: "saas-ecc45",
  storageBucket: "saas-ecc45.firebasestorage.app",
  messagingSenderId: "238616745152",
  appId: "1:238616745152:web:258760c7cbe8c6212a4925",
  measurementId: "G-5GNTW304NJ",
  databaseURL: "https://saas-ecc45-default-rtdb.firebaseio.com",
};

const FirebaseContext = createContext(null);

export const firebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseApp);
export const realtimeDb = getDatabase(firebaseApp);
const googleProvider = new GoogleAuthProvider();

export function FirebaseProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(firebaseAuth, (nextUser) => {
      setUser(nextUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const registerUser = async (email, password, userName) => {
    const credential = await createUserWithEmailAndPassword(firebaseAuth, email, password);

    if (userName?.trim()) {
      await firebaseUpdateProfile(credential.user, {
        displayName: userName.trim(),
      });
    }

    return credential;
  };

  const updateProfile = async (userName) => {
    if (!firebaseAuth.currentUser) {
      return;
    }

    return firebaseUpdateProfile(firebaseAuth.currentUser, {
      displayName: userName,
    });
  };

  const value = useMemo(
    () => ({
      user,
      User: user,
      loading,
      isLoggedIn: Boolean(user),
      registerUser,
      loginUser: (email, password) =>
        signInWithEmailAndPassword(firebaseAuth, email, password),
      signInWithGoogle: () => signInWithPopup(firebaseAuth, googleProvider),
      logoutUser: () => signOut(firebaseAuth),
      updateProfile,
    }),
    [loading, user]
  );

  return <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>;
}

export function useFirebase() {
  const context = useContext(FirebaseContext);

  if (!context) {
    throw new Error("useFirebase must be used inside FirebaseProvider");
  }

  return context;
}
