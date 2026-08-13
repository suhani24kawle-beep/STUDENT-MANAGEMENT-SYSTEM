async function loadProgress() {

    try {

        const response = await fetch("/students");

        const students = await response.json();

        const container = document.getElementById("progressCards");

        container.innerHTML = "";

        if (students.length === 0) {

            container.innerHTML = `
                <div class="col-12 text-center">
                    <div class="card shadow p-4">
                        <h4>No Student Data Available</h4>
                        <p>Add a student from the Add Student page.</p>
                    </div>
                </div>
            `;

            return;
        }

        students.forEach(student => {

            let strength;
            let weakness;
            let suggestion;

            if (student.percentage >= 80) {

                strength = "Excellent Overall Performance";
                weakness = "Maintain your consistency.";
                suggestion = "Continue regular practice and revision.";

            } else if (student.percentage >= 60) {

                strength = "Good Academic Performance";
                weakness = "Can improve overall marks.";
                suggestion = "Focus more on revision and practice.";

            } else {

                strength = "Needs Academic Improvement";
                weakness = "Overall performance needs improvement.";
                suggestion = "Follow a regular study schedule and take guidance from teachers.";

            }

            const attendance = student.attendance || 0;

            container.innerHTML += `

            <div class="col-md-6 mb-4">

                <div class="card shadow">

                    <div class="card-body">

                        <h4 class="text-primary mb-3">
                            ${student.name}
                        </h4>

                        <p>
                            <strong>Course:</strong>
                            ${student.course}
                        </p>

                        <p>
                            <strong>Semester:</strong>
                            ${student.semester}
                        </p>

                        <p>
                            <strong>Subject:</strong>
                            ${student.subject}
                        </p>

                        <hr>

                        <h5 class="text-primary mb-3">
                            Marks Details
                        </h5>

                        <table class="table table-bordered">

                            <tr>
                                <th>CAE 1</th>
                                <td>${student.cae1} / 40</td>
                            </tr>

                            <tr>
                                <th>CAE 2</th>
                                <td>${student.cae2} / 40</td>
                            </tr>

                            <tr>
                                <th>CAE Contribution</th>
                                <td>${student.caeMarks} / 20</td>
                            </tr>

                            <tr>
                                <th>TAE</th>
                                <td>${student.tae} / 20</td>
                            </tr>

                            <tr>
                                <th>End Semester</th>
                                <td>${student.endsem} / 60</td>
                            </tr>

                            <tr class="table-primary">
                                <th>Overall Marks</th>
                                <td>
                                    <strong>
                                        ${student.totalMarks} / 100
                                    </strong>
                                </td>
                            </tr>

                        </table>

                        <hr>

                        <h5 class="text-primary">
                            Attendance
                        </h5>

                        <div class="progress mb-3">

                            <div
                                class="progress-bar bg-info"
                                style="width:${attendance}%">

                                ${attendance}%

                            </div>

                        </div>

                        <div class="row text-center mb-3">

                            <div class="col-6">

                                <div class="card bg-light">

                                    <div class="card-body">

                                        <small>
                                            Overall Percentage
                                        </small>

                                        <h3 class="text-success">
                                            ${student.percentage}%
                                        </h3>

                                    </div>

                                </div>

                            </div>

                            <div class="col-6">

                                <div class="card bg-light">

                                    <div class="card-body">

                                        <small>
                                            Grade
                                        </small>

                                        <h3 class="text-primary">
                                            ${student.grade}
                                        </h3>

                                    </div>

                                </div>

                            </div>

                        </div>

                        <p>
                            <strong>Result:</strong>

                            <span class="${
                                student.result === "PASS"
                                ? "text-success"
                                : "text-danger"
                            }">

                                ${student.result}

                            </span>
                        </p>

                        <hr>

                        <h5 class="text-success">
                            Strength
                        </h5>

                        <p>
                            ${strength}
                        </p>

                        <h5 class="text-danger">
                            Weakness
                        </h5>

                        <p>
                            ${weakness}
                        </p>

                        <h5 class="text-primary">
                            Improvement Suggestion
                        </h5>

                        <p>
                            ${suggestion}
                        </p>

                    </div>

                </div>

            </div>

            `;

        });

    } catch (error) {

        console.log(error);

    }

}

loadProgress();