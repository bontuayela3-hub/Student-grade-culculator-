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




  }