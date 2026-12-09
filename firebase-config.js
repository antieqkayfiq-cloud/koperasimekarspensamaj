// Salin nilai dari Firebase Console:
// Project settings (ikon roda gigi) > General > Your apps > Web app > "SDK setup and configuration" > Config
// Ganti semua nilai yang berawalan ISI. Berkas ini boleh diunggah ke GitHub:
// kunci ini bukan rahasia, data dilindungi oleh firestore.rules dan login.
window.FIREBASE_CONFIG = {
 // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCRoinfBYIFswDQR4GZqHejqwjZzOTQC24",
  authDomain: "koperasi-mekar-smpn-1-majenang.firebaseapp.com",
  projectId: "koperasi-mekar-smpn-1-majenang",
  storageBucket: "koperasi-mekar-smpn-1-majenang.firebasestorage.app",
  messagingSenderId: "341720339197",
  appId: "1:341720339197:web:fbc84600b1e7852aabe494"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
};
