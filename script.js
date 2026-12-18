
const API_URL = "http://localhost:5000/students";

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const courseInput = document.getElementById("course");
const submitBtn = document.getElementById("submitBtn");
const message = document.getElementById("message");

// Get all students
async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        const students = await response.json();

        studentList.innerHTML = "";

        students.forEach(student => {
            studentList.innerHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.course}</td>
                    <td>
                        <button class="edit-btn"
                            onclick="editStudent(${student.id}, '${student.name}', '${student.course}')">
                            Edit
                        </button>
                        <button class="delete-btn"
                            onclick="deleteStudent(${student.id})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        message.textContent = "Unable to load students.";
    }
}

// Add or update student
studentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const student = {
        name: nameInput.value,
        course: courseInput.value
    };

    const id = studentId.value;

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Request failed");
        }

        message.textContent = result.message;
        studentForm.reset();
        studentId.value = "";
        submitBtn.textContent = "Add Student";

        loadStudents();
    } catch (error) {
        message.textContent = error.message;
    }
});

// Edit student
function editStudent(id, name, course) {
    studentId.value = id;
    nameInput.value = name;
    courseInput.value = course;
    submitBtn.textContent = "Update Student";
}

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        message.textContent = result.message;
        loadStudents();
    } catch (error) {
        message.textContent = error.message;
    }
}

// Load students when page opens
loadStudents();
