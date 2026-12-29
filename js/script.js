 function calculateGrade() {
    // 1. Get the name and the average mark
    var name = document.getElementById("name").value.trim();
    var mark = getAverage(readMarks());
    
  if (name === "") {
        showMessage("Please enter the student name.", true);
        return;
    }
if (hasEmptyMark()) {
        showMessage("Please enter all three marks.", true);
        return;
    }
if (!readMarks().every(isValidMark)) {
        showMessage("Marks must be from 0 to 100.", true);
        return;
    }
var grade;

    if (mark >= 90) {
      grade = "A+";
    } else if (mark >= 80) {
      grade = "A";
    } else if (mark >= 70) {
      grade = "B";
    } else if (mark >= 60) {
      grade = "C";
    } else if (mark >= 50) {
      grade = "D";
    } else {
      grade = "F";
    }
     showMessage(name + " received grade " + grade + ". Average: " + roundMark(mark) + ", Status: " + getStatus(mark), false);
    addStudent(name, mark, grade);
    clearForm();
}
// Read one mark as a number
function readMark(id) {
    return Number(document.getElementById(id).value);
}

// Read the marks of all three subjects
function readMarks() {
    return [readMark("mark1"), readMark("mark2"), readMark("mark3")];
}
// Add the marks together
function getTotal(marks) {
    return marks.reduce((sum, mark) => sum + mark, 0);
}

// Average of the marks
function getAverage(marks) {
    return getTotal(marks) / marks.length;
}

// Keep at most two decimal places
function roundMark(value) {
    return Math.round(value * 100) / 100;
}
// 50 and above is a pass
function getStatus(average) {
    return average >= 50 ? "Pass" : "Fail";
}

// Show a message in the result box
function showMessage(text, isError) {
    var result = document.getElementById("result");
    result.textContent = text;
    result.classList.toggle("error", isError);
}

// True when any mark box is empty
function hasEmptyMark() {
    return ["mark1", "mark2", "mark3"].some(id => document.getElementById(id).value === "");
}

// Marks must be between 0 and 100
function isValidMark(mark) {
    return mark >= 0 && mark <= 100;
}

// Every calculated student is kept here
var students = [];

// Add one text cell to a table row
function addCell(row, value) {
    row.insertCell().textContent = value;
}

// Draw the table from the students array
function displayStudents() {
    showSummary();
    var list = document.getElementById("studentList");
    list.innerHTML = "";
    getMatches().forEach(student => {
        var row = list.insertRow();
        addCell(row, student.name);
        addCell(row, student.average);
        addCell(row, student.grade);
        addCell(row, student.status);
        row.cells[3].className = student.status.toLowerCase();
        row.insertCell().appendChild(createDeleteButton(student));
    });
}
// Add a student and redraw the table
function addStudent(name, average, grade) {
    students.push({ name: name, average: roundMark(average), grade: grade, status: getStatus(average) });
    saveStudents();
    displayStudents();
}

// Empty the input boxes
function clearForm() {
    ["name", "mark1", "mark2", "mark3"].forEach(id => document.getElementById(id).value = "");
    document.getElementById("name").focus();
}


// Keep the list after a page refresh
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Get the stored list back
function loadStudents() {
    students = JSON.parse(localStorage.getItem("students")) || [];
}

loadStudents();
displayStudents();

// Remove one student from the list
function deleteStudent(student) {
    students.splice(students.indexOf(student), 1);
    saveStudents();
    displayStudents();
}

// Build the Delete button for one row
function createDeleteButton(student) {
    var button = document.createElement("button");
    button.textContent = "Delete";
    button.className = "btn btn-sm btn-outline-danger";
    button.onclick = () => deleteStudent(student);
    return button;
}
// Remove every student after asking first
function clearAll() {
    if (!confirm("Delete all students?")) return;
    students = [];
    saveStudents();
    displayStudents();
}

// Students whose name matches the search box
function getMatches() {
    var text = document.getElementById("search").value.toLowerCase();
    return students.filter(student => student.name.toLowerCase().includes(text));
}

document.getElementById("search").addEventListener("input", displayStudents);

// Number of students who passed
function countPassed() {
    return students.filter(student => student.status === "Pass").length;

}



// Average of all student averages
function getClassAverage() {
    if (students.length === 0) return 0;
    return roundMark(getAverage(students.map(student => student.average)));
}

// Show totals above the table
function showSummary() {
    document.getElementById("summary").textContent =
        "Students: " + students.length + " | Passed: " + countPassed() + " | Class average: " + getClassAverage();
}

["name", "mark1", "mark2", "mark3"].forEach(id => {
    document.getElementById(id).addEventListener("keydown", event => {
        if (event.key === "Enter") calculateGrade();
    });
});

  