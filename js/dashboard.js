async function loadGraphs() {

    try {

        const response = await fetch("/students");

        const students = await response.json();

        if (students.length === 0) {
            return;
        }


        // ==============================
        // FUNCTION TO CLASSIFY STUDENTS
        // ==============================

        function classify(mark, maximum) {

            const percentage = (mark / maximum) * 100;

            if (percentage >= 75) {
                return "High";
            }

            if (percentage >= 50) {
                return "Average";
            }

            return "Low";
        }


        // ==============================
        // CREATE GRAPH DATA
        // ==============================

        function createData(markName, maximum) {

            const highStudents = [];
            const averageStudents = [];
            const lowStudents = [];

            students.forEach(student => {

                const mark = Number(student[markName]);

                const category =
                    classify(mark, maximum);

                if (category === "High") {

                    highStudents.push({
                        name: student.name,
                        mark: mark
                    });

                }

                else if (category === "Average") {

                    averageStudents.push({
                        name: student.name,
                        mark: mark
                    });

                }

                else {

                    lowStudents.push({
                        name: student.name,
                        mark: mark
                    });

                }

            });

            return {
                highStudents,
                averageStudents,
                lowStudents
            };

        }


        // ==============================
        // CREATE GRAPH
        // ==============================

        function createGraph(
            canvasId,
            markName,
            maximum,
            title
        ) {

            const data =
                createData(markName, maximum);


            const labels = [

                ...data.highStudents.map(
                    student => student.name
                ),

                ...data.averageStudents.map(
                    student => student.name
                ),

                ...data.lowStudents.map(
                    student => student.name
                )

            ];


            const marks = [

                ...data.highStudents.map(
                    student => student.mark
                ),

                ...data.averageStudents.map(
                    student => student.mark
                ),

                ...data.lowStudents.map(
                    student => student.mark
                )

            ];


            new Chart(
                document.getElementById(canvasId),
                {

                    type: "line",

                    data: {

                        labels: labels,

                        datasets: [

                            {

                                label: title,

                                data: marks,

                                borderWidth: 3,

                                tension: 0.3,

                                fill: false

                            }

                        ]

                    },

                    options: {

                        responsive: true,

                        maintainAspectRatio: false,

                        plugins: {

                            title: {

                                display: true,

                                text:
                                    "High → Average → Low"

                            }

                        },

                        scales: {

                            y: {

                                beginAtZero: true,

                                max: maximum,

                                title: {

                                    display: true,

                                    text:
                                        "Marks / " + maximum

                                }

                            },

                            x: {

                                title: {

                                    display: true,

                                    text:
                                        "Students"

                                }

                            }

                        }

                    }

                }
            );

        }


        // ==============================
        // CAE 1
        // ==============================

        createGraph(
            "cae1Chart",
            "cae1",
            40,
            "CAE 1 Student Performance"
        );


        // ==============================
        // CAE 2
        // ==============================

        createGraph(
            "cae2Chart",
            "cae2",
            40,
            "CAE 2 Student Performance"
        );


        // ==============================
        // END SEMESTER
        // ==============================

        createGraph(
            "endsemChart",
            "endsem",
            60,
            "End Semester Student Performance"
        );

    }

    catch (error) {

        console.log(
            "Graph Error:",
            error
        );

    }

}

loadGraphs();