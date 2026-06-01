const studentName = document.getElementById(`studentName`);
const studentMark = document.getElementById(`studentMark`);
const submitButton = document.getElementById(`submitbtn`);

//Getting the User Input and inserting into element
function submitBtn() {
    const elementList = document.createElement("li");
    const studentName = document.getElementById(`studentName`).value;
    const studentMark = parseInt(document.getElementById("studentMark").value);

    elementList.textContent = studentName + " - " + studentMark;
    document.getElementById("studentList").appendChild(elementList);

    //Grading and Scaling User Input
    
    if (studentMark >= 80) {
        document.getElementById("results").innerHTML = studentName + ", you have Passed with a Distcion.";
    } 
    else if (studentMark >= 65) {
        document.getElementById("results").innerHTML = studentName + ", you have Passed with Merit."; 
    }
    else if (studentMark >= 50) {
        document.getElementById("results").innerHTML = studentName + ", you have Passed.";
    }
    else {
        document.getElementById("results").innerHTML = studentName + ", you have Failed.";
    };

    //Validating The Input studentName
    if (studentName === "" || studentMark === "") {
    document.getElementById("results").innerHTML = "Please fill in the your name and enter your marks!!";
    }
}

