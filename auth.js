import "server-only";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { FirestoreAdapter } from "@auth/firebase-adapter";
import { cert, getApp, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

const firebaseApp = getApps().length
  ? getApp()
  : initializeApp({
      credential: cert({
        projectId: process.env.AUTH_FIREBASE_PROJECT_ID,
        project_id: process.env.AUTH_FIREBASE_PROJECT_ID,
        clientEmail: process.env.AUTH_FIREBASE_CLIENT_EMAIL,
        client_email: process.env.AUTH_FIREBASE_CLIENT_EMAIL,
        privateKey: (process.env.AUTH_FIREBASE_PRIVATE_KEY || "").replace(
          /\\n/g,
          "\n",
        ),
        private_key: (process.env.AUTH_FIREBASE_PRIVATE_KEY || "").replace(
          /\\n/g,
          "\n",
        ),
      }),
    });

const firebaseDb = getFirestore(firebaseApp);

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],

  adapter: FirestoreAdapter({ db: firebaseDb }),
  basePath: "/api/auth",
  trustHost: true,
});