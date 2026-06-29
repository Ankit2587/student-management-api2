const API_URL = "/api/students";

async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        const result = await response.json();

        const students = result.data;

        const table = document.getElementById("studentTable");
        table.innerHTML = "";

        document.getElementById("totalStudents").innerText = students.length;

        // If status is missing, treat it as Active
        const activeCount = students.filter(
            student => (student.status || "Active") === "Active"
        ).length;

        document.getElementById("activeStudents").innerText = activeCount;

       students.forEach((student, index) => {

            const status = student.status || "Active";

            table.innerHTML += `
                <tr>

                    <td>${index + 1}</td>

                    <td>${student.name}</td>

                    <td>${student.email}</td>

                    <td>${student.course}</td>

                    <td>${student.city}</td>

                    <td class="${status === "Active" ? "active" : "inactive"}">
                        ${status}
                    </td>

                    <td>
                        <button
                            class="delete-btn"
                            onclick="deleteStudent('${student._id}')">
                            Delete
                        </button>
                    </td>

                </tr>
            `;
        });

    } catch (error) {
        console.error(error);
    }
}

async function addStudent() {

    const student = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        age: Number(document.getElementById("age").value),

        course: document.getElementById("course").value,

        city: document.getElementById("city").value,

        status: document.getElementById("status").value
    };

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

    const result = await response.json();

    alert(result.message);

    loadStudents();
}

async function deleteStudent(id) {

    if (!confirm("Delete this student?")) return;

    await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    });

    loadStudents();
}

async function searchStudent() {

    const value = document.getElementById("searchInput").value;

    const response = await fetch(
        `${API_URL}/search?name=${value}`
    );

    const result = await response.json();

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    result.data.forEach(student => {

        const status = student.status || "Active";

        table.innerHTML += `
            <tr>

                <td>${student._id}</td>

                <td>${student.name}</td>

                <td>${student.email}</td>

                <td>${student.course}</td>

                <td>${student.city}</td>

                <td class="${status === "Active" ? "active" : "inactive"}">
                    ${status}
                </td>

                <td>
                    <button
                        class="delete-btn"
                        onclick="deleteStudent('${student._id}')">
                        Delete
                    </button>
                </td>

            </tr>
        `;
    });
}

loadStudents();