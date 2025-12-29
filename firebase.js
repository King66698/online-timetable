import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyADZ9hV_H-CrJER5gJYYoaD2O2wpNc-QCw",
  authDomain: "online-timetable-7f380.firebaseapp.com",
  projectId: "online-timetable-7f380",
  storageBucket: "online-timetable-7f380.firebasestorage.app",
  messagingSenderId: "75762417990",
  appId: "1:75762417990:web:32c228e2cbab2374c26547"
};

const app = initializeApp(firebaseConfig);
window.auth = getAuth(app);
window.db = getFirestore(app);
