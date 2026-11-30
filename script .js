function saveStudent() {

    let name = document.getElementById("name").value;
    let regno = document.getElementById("regno").value;
    let dept = document.getElementById("dept").value;
    let marks = document.getElementById("marks").value;

    if (name === "" || regno === "" || dept === "" || marks === "") {
        alert("Please fill all details!");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = regno;
    row.insertCell(2).innerHTML = dept;
    row.insertCell(3).innerHTML = marks;

    alert("Student Details Saved Successfully!");

    document.getElementById("studentForm").reset();
}
