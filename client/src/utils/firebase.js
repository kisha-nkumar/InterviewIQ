



import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-8eb44.firebaseapp.com",
  projectId: "interviewiq-8eb44",
  storageBucket: "interviewiq-8eb44.firebasestorage.app",
  messagingSenderId: "902524656821",
  appId: "1:902524656821:web:c7c4586de10734018632fc"
};


const app = initializeApp(firebaseConfig);

const auth =getAuth(app)

const provider = new GoogleAuthProvider()

export{auth , provider}