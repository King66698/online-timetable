import { collection, addDoc, getDocs } from 
"https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const scheduleDiv = document.getElementById("schedule");

async function loadSchedule() {
  const querySnapshot = await getDocs(collection(db, "timetable"));
  let html = "";

  querySnapshot.forEach(doc => {
    const d = doc.data();
    html += `<p>${d.day} | ${d.time} | ${d.subject}</p>`;
  });

  scheduleDiv.innerHTML = html;
}

loadSchedule();

// 10-minute alert
setInterval(() => {
  const now = new Date();
  const hrs = now.getHours();
  const mins = now.getMinutes();

  if (hrs === 6 && mins === 0) {
    alert("📅 Check today's timetable!");
  }
}, 60000);
