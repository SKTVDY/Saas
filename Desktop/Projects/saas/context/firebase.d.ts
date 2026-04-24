import type React from "react";
import type { Auth } from "firebase/auth";
import type { Database } from "firebase/database";

declare module "@/context/firebase" {
  export interface FirebaseContextValue {
    user: {
      displayName?: string | null;
      email?: string | null;
      uid: string;
    } | null;
    User: FirebaseContextValue["user"];
    loading: boolean;
    isLoggedIn: boolean;
    registerUser: (email: string, password: string, userName?: string) => Promise<unknown>;
    loginUser: (email: string, password: string) => Promise<unknown>;
    signInWithGoogle: () => Promise<unknown>;
    logoutUser: () => Promise<void>;
    updateProfile: (userName: string) => Promise<unknown>;
  }

  export function FirebaseProvider(props: { children: React.ReactNode }): React.JSX.Element;
  export function useFirebase(): FirebaseContextValue;
  export const firebaseAuth: Auth;
  export const realtimeDb: Database;
}
