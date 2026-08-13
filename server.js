const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

const DATA_FILE = path.join(__dirname, "data", "students.json");

// Read students
function readStudents() {
    try {
        const data = fs.readFileSync(DATA_FILE, "utf8");
        return JSON.parse(data || "[]");
    } catch (err) {
        return [];
    }
}

// Save students
function saveStudents(students) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
}

// ======================
// GET ALL STUDENTS
// ======================
app.get("/students", (req, res) => {
    res.json(readStudents());
});

// ======================
// ADD STUDENT
// ======================
app.post("/students", (req, res) => {

    const students = readStudents();

    const student = {
        id: Date.now(),
        ...req.body
    };

    students.push(student);

    saveStudents(students);

    res.json({
        message: "Student Added Successfully",
        student
    });
});

// ======================
// UPDATE STUDENT
// ======================
app.put("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    let students = readStudents();

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student Not Found"
        });
    }

    students[index] = {
        ...students[index],
        ...req.body
    };

    saveStudents(students);

    res.json({
        message: "Student Updated Successfully"
    });

});

// ======================
// DELETE STUDENT
// ======================
app.delete("/students/:id", (req, res) => {

    const id = Number(req.params.id);

    let students = readStudents();

    students = students.filter(s => s.id !== id);

    saveStudents(students);

    res.json({
        message: "Student Deleted Successfully"
    });

});

// ======================
// START SERVER
// ======================
app.listen(PORT, () => {

    console.log(`Server Running at http://localhost:${PORT}`);

});