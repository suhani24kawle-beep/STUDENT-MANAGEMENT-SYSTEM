let students = [];

// Load Students
async function loadStudents() {

    try {

        const response = await fetch("/students");
        students = await response.json();

        displayStudents(students);

    } catch (error) {

        console.log(error);

    }

}

// Display Students
function displayStudents(studentList) {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    if (studentList.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No Students Found
                </td>
            </tr>
        `;

        return;
    }

    studentList.forEach(student => {

        table.innerHTML += `

        <tr>

            <td>${student.name}</td>

            <td>${student.course}</td>

            <td>${student.semester}</td>

            <td>${student.email}</td>

            <td>${Number(student.percentage).toFixed(2)}%</td>

            <td>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteStudent(${student.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Search
document.getElementById("search").addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    const filtered = students.filter(student =>

        student.name.toLowerCase().includes(value)

    );

    displayStudents(filtered);

});

// Delete Student
async function deleteStudent(id) {

    if (!confirm("Delete this student?")) {

        return;

    }

    await fetch("/students/" + id, {

        method: "DELETE"

    });

    loadStudents();

}

loadStudents();