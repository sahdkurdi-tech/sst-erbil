// js/firebase-config.js

// ١. زانیارییەکانی ImgBB
const imgbbAPIKey = "6af58315becc401b1652235b9dcbe9c9";

// ٢. زانیارییەکانی Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBjISBw0tKsfVdbxirL4eKofkelWj1_FaM",
  authDomain: "dynamic-form-builder---smart.firebaseapp.com",
  projectId: "dynamic-form-builder---smart",
  storageBucket: "dynamic-form-builder---smart.firebasestorage.app",
  messagingSenderId: "276571171205",
  appId: "1:276571171205:web:187e064a74f17c74087cec"
};

// پەیوەستبوون (Initialize)
// تێبینی: ئێمە کتێبخانەی compat بەکاردێنین لە html بۆیە بەم شێوەیە دەینوسین
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();