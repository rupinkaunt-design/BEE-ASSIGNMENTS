displayData();

function clearError() {

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("courseError").innerHTML = "";
    document.getElementById("feedbackError").innerHTML = "";

}

function saveData() {

    clearError();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var course = document.getElementById("course").value;
    var feedback = document.getElementById("feedback").value.trim();

    var valid = true;

    if (name.length < 3) {
        document.getElementById("nameError").innerHTML = "Name must contain at least 3 characters.";
        valid = false;
    }

    var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (emailPattern.test(email) == false) {
        document.getElementById("emailError").innerHTML = "Enter a valid email.";
        valid = false;
    }

    if (course == "") {
        document.getElementById("courseError").innerHTML = "Please select a course.";
        valid = false;
    }

    if (feedback == "") {
        document.getElementById("feedbackError").innerHTML = "Please enter feedback.";
        valid = false;
    }

    if (valid) {

        localStorage.setItem("name", name);
        localStorage.setItem("email", email);
        localStorage.setItem("course", course);
        localStorage.setItem("feedback", feedback);

        sessionStorage.setItem("student", name);

        displayData();

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("course").value = "";
        document.getElementById("feedback").value = "";

    }

}

function displayData() {

    var name = localStorage.getItem("name");
    var email = localStorage.getItem("email");
    var course = localStorage.getItem("course");
    var feedback = localStorage.getItem("feedback");

    if (name != null) {

        document.getElementById("storedData").innerHTML =
            "<b>Name:</b> " + name +
            "<br><b>Email:</b> " + email +
            "<br><b>Course:</b> " + course +
            "<br><b>Feedback:</b> " + feedback;

    } else {

        document.getElementById("storedData").innerHTML = "No feedback stored.";

    }

    var user = sessionStorage.getItem("student");

    if (user != null) {

        document.getElementById("sessionUser").innerHTML = "Current Session User: " + user;

    } else {

        document.getElementById("sessionUser").innerHTML = "";

    }

}

function deleteData() {

    localStorage.removeItem("name");
    localStorage.removeItem("email");
    localStorage.removeItem("course");
    localStorage.removeItem("feedback");

    sessionStorage.removeItem("student");

    displayData();

}