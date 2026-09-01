let students = [
    {
        id: 1,
        age: 22,
        course: "java"
    },
    {
        id: 2,
        age: 20,
        course: "mern"
    },
];

function viewstudents() {
    let result = "";

    students.forEach(function (student) {
        result +=
            "ID: " +
            student.id +
            "\nName: " +
            student.name +
            "\nage: " +
            student.age +
            "\ncourse: " +
            student.course

    });
    alert(result);
}



function addstudent() {
    let id = Number(prompt("Enter student ID:"));
    let name = prompt("Enter student name:");
    let age = Number(prompt("Enter student age:"));
    let course = prompt("Enter student course:");

    let student = {
        id: id,
        name: name,
        age: age,
        course: course,

    };
    students.push(student);
    alert("student added successfully");
    console.log(student);
}

function updateStudent() {
    let id = Number(prompt("Enter Student ID:"));

    let student = students.find(function (student) {
        return student.id === id;
    });

    if (student) {
        student.name = prompt("Enter New Name:", student.name);
        student.age = Number(prompt("Enter New Age:", student.age));
        student.course = prompt("Enter New Course:", student.course);
        alert("Student Updated Successfully!");
    } else {
        alert("Student Not Found!");
    }
    console.log(students);
}
// DELETE STUDENT

function deleteStudent() {
    let id = Number(prompt("Enter Student ID:"));

    let index = students.findIndex(function (student) {
        return student.id === id;
    });

    if (index !== -1) {
        students.splice(index, 1);

        alert("Student Deleted Successfully!");
    } else {
        alert("Student Not Found!");
    }

    console.log(students);
}
