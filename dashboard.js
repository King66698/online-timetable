import { getAuth, onAuthStateChanged, signOut } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const auth = window.auth;
const db = window.db;

const userEmail = document.getElementById("userEmail");
const timetableDiv = document.getElementById("timetable");

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  userEmail.innerText = "Logged in as: " + user.email;
  loadTimetable(user.email);
});

async function loadTimetable(email) {
  const q = query(collection(db, "timetable"), where("email", "==", email));
  const snapshot = await getDocs(q);

  timetableDiv.innerHTML = "";

  snapshot.forEach(doc => {
    const d = doc.data();
    timetableDiv.innerHTML += `
      <p>
        📅 <b>${d.day}</b> |
        ⏰ ${d.time} |
        📘 ${d.subject} |
        🏫 ${d.room}
      </p>
    `;
  });
}

window.addClass = async function () {
  const day = document.getElementById("day").value;
  const time = document.getElementById("time").value;
  const subject = document.getElementById("subject").value;
  const room = document.getElementById("room").value;

  if (!day || !time || !subject || !room) {
    alert("Fill all fields");
    return;
  }

  await addDoc(collection(db, "timetable"), {
    email: auth.currentUser.email,
    day,
    time,
    subject,
    room
  });

  alert("Class added!");
  loadTimetable(auth.currentUser.email);
};

window.logout = function () {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
};
