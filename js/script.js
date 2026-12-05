 function calculateGrade() {
    // 1. Get the name and mark from the input boxes
    var name = document.getElementById("name").value;
    var mark = document.getElementById("mark").value;
    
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
    document.getElementById("result").innerHTML = name + " received grade " + grade + ".";
  }



