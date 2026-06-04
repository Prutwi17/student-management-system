const BASE_URL = "http://localhost:8080/api";

/* -------------------- Tab Switching -------------------- */
function switchTab(tabName) {
  document.querySelectorAll(".tab, .tab-content").forEach(el => el.classList.remove("active"));
  document.querySelector(`.tab:nth-child(${tabName==='students'?1:2})`).classList.add("active");
  document.getElementById(tabName).classList.add("active");

  <!-- x -->
  document.getElementById(tabName).scrollIntoView({ behavior: "smooth" });
  <!-- x -->
}

/* -------------------- Toast Notifications -------------------- */
function showToast(message, success=true) {
  const toast = document.getElementById("toast");
  toast.style.backgroundColor = success ? "#10b981" : "#ef4444";
  toast.innerText = message;
  toast.style.display = "block";
  setTimeout(() => toast.style.display = "none", 3000);
}

/* -------------------- Students CRUD -------------------- */
let editingStudentId = null;

async function loadStudents() {
  const res = await fetch(`${BASE_URL}/students`);
  const data = await res.json();
  const tbody = document.querySelector("#studentTable tbody");
  tbody.innerHTML = data.map(s => `
    <tr>
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.email}</td>
      <td>${s.age}</td>
      <td>${s.department}</td>
      <td>
        <button class="edit" onclick="openStudentModal(${s.id}, '${s.name}', '${s.email}', ${s.age}, '${s.department}')">Edit</button>
        <button class="delete" onclick="deleteStudent(${s.id})">Delete</button>
      </td>
    </tr>
  `).join("");
}

function openStudentModal(id=null, name="", email="", age="", dept="") {
  editingStudentId = id;
  document.getElementById("studentModalTitle").innerText = id ? "Edit Student" : "Add Student";
  document.getElementById("modalStudentName").value = name;
  document.getElementById("modalStudentEmail").value = email;
  document.getElementById("modalStudentAge").value = age;
  document.getElementById("modalStudentDept").value = dept;
  document.getElementById("studentModal").style.display = "block";
}

function closeStudentModal() {
  document.getElementById("studentModal").style.display = "none";
}

document.getElementById("saveStudentBtn").addEventListener("click", async () => {
  const student = {
    name: document.getElementById("modalStudentName").value,
    email: document.getElementById("modalStudentEmail").value,
    age: parseInt(document.getElementById("modalStudentAge").value),
    department: document.getElementById("modalStudentDept").value
  };

  try {
    if(editingStudentId) {
      await fetch(`${BASE_URL}/students/${editingStudentId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
      });
      showToast("Student updated successfully!");
    } else {
      await fetch(`${BASE_URL}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
      });
      showToast("Student added successfully!");
    }
    closeStudentModal();
    loadStudents();
  } catch (err) {
    showToast("Error saving student!", false);
    console.error(err);
  }
});

async function deleteStudent(id) {
  if(!confirm("Are you sure you want to delete this student?")) return;
  try {
    await fetch(`${BASE_URL}/students/${id}`, { method: "DELETE" });
    showToast("Student deleted successfully!");
    loadStudents();
  } catch(err) {
    showToast("Error deleting student!", false);
    console.error(err);
  }
}

/* -------------------- Students Search -------------------- */
function filterStudents() {
  const query = document.getElementById("searchStudent").value.toLowerCase();
  document.querySelectorAll("#studentTable tbody tr").forEach(row => {
    const name = row.children[1].innerText.toLowerCase();
    const dept = row.children[4].innerText.toLowerCase();
    row.style.display = name.includes(query) || dept.includes(query) ? "" : "none";
  });
}

/* -------------------- Teachers CRUD -------------------- */
let editingTeacherId = null;

async function loadTeachers() {
  const res = await fetch(`${BASE_URL}/teachers`);
  const data = await res.json();
  const tbody = document.querySelector("#teacherTable tbody");
  tbody.innerHTML = data.map(t => `
    <tr>
      <td>${t.id}</td>
      <td>${t.name}</td>
      <td>${t.subject}</td>
      <td>${t.email}</td>
      <td>
        <button class="edit" onclick="openTeacherModal(${t.id}, '${t.name}', '${t.subject}', '${t.email}')">Edit</button>
        <button class="delete" onclick="deleteTeacher(${t.id})">Delete</button>
      </td>
    </tr>
  `).join("");
}

function openTeacherModal(id=null, name="", subject="", email="") {
  editingTeacherId = id;
  document.getElementById("teacherModalTitle").innerText = id ? "Edit Teacher" : "Add Teacher";
  document.getElementById("modalTeacherName").value = name;
  document.getElementById("modalTeacherSubject").value = subject;
  document.getElementById("modalTeacherEmail").value = email;
  document.getElementById("teacherModal").style.display = "block";
}

function closeTeacherModal() {
  document.getElementById("teacherModal").style.display = "none";
}

document.getElementById("saveTeacherBtn").addEventListener("click", async () => {
  const teacher = {
    name: document.getElementById("modalTeacherName").value,
    subject: document.getElementById("modalTeacherSubject").value,
    email: document.getElementById("modalTeacherEmail").value
  };

  try {
    if(editingTeacherId) {
      await fetch(`${BASE_URL}/teachers/${editingTeacherId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacher)
      });
      showToast("Teacher updated successfully!");
    } else {
      await fetch(`${BASE_URL}/teachers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(teacher)
      });
      showToast("Teacher added successfully!");
    }
    closeTeacherModal();
    loadTeachers();
  } catch(err) {
    showToast("Error saving teacher!", false);
    console.error(err);
  }
});

async function deleteTeacher(id) {
  if(!confirm("Are you sure you want to delete this teacher?")) return;
  try {
    await fetch(`${BASE_URL}/teachers/${id}`, { method: "DELETE" });
    showToast("Teacher deleted successfully!");
    loadTeachers();
  } catch(err) {
    showToast("Error deleting teacher!", false);
    console.error(err);
  }
}

/* -------------------- Teachers Search -------------------- */
function filterTeachers() {
  const query = document.getElementById("searchTeacher").value.toLowerCase();
  document.querySelectorAll("#teacherTable tbody tr").forEach(row => {
    const name = row.children[1].innerText.toLowerCase();
    const subject = row.children[2].innerText.toLowerCase();
    row.style.display = name.includes(query) || subject.includes(query) ? "" : "none";
  });
}

/* -------------------- Window Load -------------------- */
window.onload = () => {
  loadStudents();
  loadTeachers();
};

/* -------------------- Close Modal when clicking outside -------------------- */
window.onclick = function(event) {
  if(event.target == document.getElementById("studentModal")) closeStudentModal();
  if(event.target == document.getElementById("teacherModal")) closeTeacherModal();
};
