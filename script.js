function checkAge(event) {
    event.preventDefault(); // stop form submission

    // get age value
    let age = document.getElementById("Age").value;

    // convert age to number
    age = Number(age);

    if (age < 18) {
        alert("Voter cannot vote");
    } else {
        alert("Vote Casted Successfully!");
    }
}
