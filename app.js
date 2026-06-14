function calculateAge() {
    
    var birthDateInput = document.getElementById("birthDate").value;
    
    if (birthDateInput == "") {
        alert("Pehle date select karein!");
        return;
    }

    var birthDate = new Date(birthDateInput);
    var today = new Date();

    
    var years = today.getFullYear() - birthDate.getFullYear();
    var months = today.getMonth() - birthDate.getMonth();
    var days = today.getDate() - birthDate.getDate();

    
    if (days < 0) {
        months--;
        days += 30; r
    }

    if (months < 0) {
        years--;
        months += 12;
    }

   
    var resultDisplay = "You are " + years + " years, " + months + " months, and " + days + " days old.";
    document.getElementById("resultText").innerText = resultDisplay;
}