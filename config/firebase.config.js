// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD3pzm3p6gCDzAdgIJTNlDev3eDlmLq_dM",
  authDomain: "toplink-82a85.firebaseapp.com",
  projectId: "toplink-82a85",
  storageBucket: "toplink-82a85.firebasestorage.app",
  messagingSenderId: "304956034387",
  appId: "1:304956034387:web:d27be4d0a13dee296725a6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };