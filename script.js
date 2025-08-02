// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const msg = document.getElementById("formMsg");

  if (!name || !email || !message) {
    msg.textContent = "Please fill in all fields.";
    msg.style.color = "red";
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    msg.textContent = "Invalid email.";
    msg.style.color = "red";
    return;
  }

  msg.textContent = "Message sent successfully!";
  msg.style.color = "green";
});

// Notes using localStorage
function addNote() {
  const input = document.getElementById("noteInput");
  const note = input.value.trim();
  if (note === "") return;

  const li = document.createElement("li");
  li.textContent = note;

  const delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.onclick = () => {
    li.remove();
    saveNotes();
  };

  li.appendChild(delBtn);
  document.getElementById("noteList").appendChild(li);
  input.value = "";
  saveNotes();
}

function saveNotes() {
  const notes = [];
  document.querySelectorAll("#noteList li").forEach(li => {
    notes.push(li.firstChild.textContent);
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
  const saved = JSON.parse(localStorage.getItem("notes") || "[]");
  saved.forEach(note => {
    const li = document.createElement("li");
    li.textContent = note;

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.onclick = () => {
      li.remove();
      saveNotes();
    };

    li.appendChild(delBtn);
    document.getElementById("noteList").appendChild(li);
  });
}

window.onload = loadNotes;
