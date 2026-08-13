document.getElementById("studentForm").addEventListener("submit", saveStudent);

async function saveStudent(e) {

    e.preventDefault();

    // Student Information
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value.trim();
    const semester = document.getElementById("semester").value;
    const subject = document.getElementById("subject").value.trim();

    // Attendance
    const attendance = Number(document.getElementById("attendance").value);

    // Marks
    const cae1 = Number(document.getElementById("cae1").value);
    const cae2 = Number(document.getElementById("cae2").value);
    const tae = Number(document.getElementById("tae").value);
    const endsem = Number(document.getElementById("endsem").value);

    // Validation
    if (
        cae1 < 0 || cae1 > 40 ||
        cae2 < 0 || cae2 > 40 ||
        tae < 0 || tae > 20 ||
        endsem < 0 || endsem > 60 ||
        attendance < 0 || attendance > 100
    ) {
        alert("Please enter valid marks and attendance.");
        return;
    }

    // Find Best and Lower CAE
    const bestCAE = Math.max(cae1, cae2);
    const lowerCAE = Math.min(cae1, cae2);

    /*
       CAE final contribution = 20 marks

       Best CAE = 80% of 20
       Lower CAE = 20% of 20
    */

    const bestCAEContribution =
        (bestCAE / 40) * 20 * 0.80;

    const lowerCAEContribution =
        (lowerCAE / 40) * 20 * 0.20;

    // CAE Contribution out of 20
    const caeMarks =
        bestCAEContribution + lowerCAEContribution;

    /*
       PPR Total = 100 marks

       CAE       = 20
       TAE       = 20
       End Sem   = 60
    */

    const totalMarks =
        caeMarks + tae + endsem;

    // Since total is already out of 100
    const percentage = totalMarks;

    // Grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Result
    const result = percentage >= 40 ? "PASS" : "FAIL";

    // Student Data
    const student = {

        name: name,
        email: email,
        course: course,
        semester: semester,
        subject: subject,

        attendance: attendance,

        cae1: cae1,
        cae2: cae2,

        bestCAE: bestCAE,
        lowerCAE: lowerCAE,

        caeMarks: Number(caeMarks.toFixed(2)),

        tae: tae,
        endsem: endsem,

        totalMarks: Number(totalMarks.toFixed(2)),

        percentage: Number(percentage.toFixed(2)),

        grade: grade,
        result: result
    };

    // Send student data to server
    const response = await fetch("/students", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(student)

    });

    if (response.ok) {

        alert("Student Added Successfully!");

        document.getElementById("studentForm").reset();

        window.location.href = "students.html";

    } else {

        alert("Error while saving student.");

    }

}