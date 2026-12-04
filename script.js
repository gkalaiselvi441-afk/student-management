
let students = [];

document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let regno = document.getElementById("regno").value;
    let marks = Number(document.getElementById("marks").value);
    let attendance = Number(document.getElementById("attendance").value);

    if (students.some(student => student.regno === regno)) {
        alert("Register Number Already Exists!");
        return;
    }

    let percentage = (marks / 500) * 100;

    students.push({
        name,
        regno,
        marks,
        percentage,
        attendance
    });

    students.sort((a, b) => b.marks - a.marks);

    displayStudents();

    document.getElementById("studentForm").reset();
});

function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach((student, index) => {

        let row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.regno}</td>
                <td>${student.marks}</td>
                <td>${student.percentage.toFixed(2)}%</td>
                <td>${index + 1}</td>
                <td>${student.attendance}%</td>
            </tr>
        `;

        list.innerHTML += row;
    });
}
