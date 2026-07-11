// ===== Student Management System - Frontend Logic =====
// Talks to the Spring Boot REST API at /api/students

const API_BASE = "/api/students";

const form = document.getElementById("student-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formMessage = document.getElementById("form-message");
const tbody = document.getElementById("students-tbody");
const emptyMessage = document.getElementById("empty-message");
const searchBox = document.getElementById("search-box");

const idField = document.getElementById("student-id");
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const courseField = document.getElementById("course");
const semesterField = document.getElementById("semester");
const cgpaField = document.getElementById("cgpa");
const phoneField = document.getElementById("phone");

document.addEventListener("DOMContentLoaded", loadStudents);
form.addEventListener("submit", handleFormSubmit);
cancelBtn.addEventListener("click", resetForm);
searchBox.addEventListener("input", handleSearch);

// ---- Load all students and render the table ----
async function loadStudents() {
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error("Failed to fetch students");
    const students = await res.json();
    renderTable(students);
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// ---- Render table rows ----
function renderTable(students) {
  tbody.innerHTML = "";

  if (!students || students.length === 0) {
    emptyMessage.classList.remove("hidden");
    return;
  }
  emptyMessage.classList.add("hidden");

  students.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${escapeHtml(s.name)}</td>
      <td>${escapeHtml(s.email)}</td>
      <td>${escapeHtml(s.course)}</td>
      <td>${s.semester}</td>
      <td>${s.cgpa.toFixed(2)}</td>
      <td>${s.phone ?? "-"}</td>
      <td class="actions-cell">
        <button class="secondary" onclick="editStudent(${s.id})">Edit</button>
        <button class="danger" onclick="deleteStudent(${s.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// ---- Create or Update on form submit ----
async function handleFormSubmit(e) {
  e.preventDefault();

  const student = {
    name: nameField.value.trim(),
    email: emailField.value.trim(),
    course: courseField.value.trim(),
    semester: parseInt(semesterField.value, 10),
    cgpa: parseFloat(cgpaField.value),
    phone: phoneField.value.trim(),
  };

  const editingId = idField.value;

  try {
    let res;
    if (editingId) {
      res = await fetch(`${API_BASE}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
    } else {
      res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
    }

    if (!res.ok) {
      const errBody = await res.json().catch(() => ({}));
      throw new Error(errBody.message || "Something went wrong");
    }

    showMessage(editingId ? "Student updated successfully." : "Student added successfully.", "success");
    resetForm();
    loadStudents();
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// ---- Populate form for editing ----
async function editStudent(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error("Could not load student for editing");
    const s = await res.json();

    idField.value = s.id;
    nameField.value = s.name;
    emailField.value = s.email;
    courseField.value = s.course;
    semesterField.value = s.semester;
    cgpaField.value = s.cgpa;
    phoneField.value = s.phone || "";

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// ---- Delete a student ----
async function deleteStudent(id) {
  if (!confirm("Are you sure you want to delete this student?")) return;

  try {
    const res = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete student");
    showMessage("Student deleted.", "success");
    loadStudents();
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// ---- Search students by name ----
async function handleSearch() {
  const keyword = searchBox.value.trim();
  try {
    const url = keyword ? `${API_BASE}/search?name=${encodeURIComponent(keyword)}` : API_BASE;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Search failed");
    const students = await res.json();
    renderTable(students);
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// ---- Reset form back to "Add" mode ----
function resetForm() {
  form.reset();
  idField.value = "";
  formTitle.textContent = "Add New Student";
  submitBtn.textContent = "Add Student";
  cancelBtn.classList.add("hidden");
}

// ---- Show a temporary success/error message ----
function showMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = `message ${type}`;
  setTimeout(() => {
    formMessage.textContent = "";
    formMessage.className = "message";
  }, 4000);
}

// ---- Basic HTML escaping to prevent injection in table cells ----
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
