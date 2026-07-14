/* =========================================================
   script.js
   Covers Tutorial 9 - JavaScript
   ========================================================= */

/* ----- Requirement: function that keeps track of current day and time -----
   Requirement: run a command at a specified interval (setInterval) ----- */
function updateClock() {
    var now = new Date();
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var dayName = days[now.getDay()];
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var seconds = now.getSeconds();

    // add a leading zero if the number is less than 10
    if (minutes < 10) { minutes = "0" + minutes; }
    if (seconds < 10) { seconds = "0" + seconds; }

    document.getElementById("clock").innerHTML = dayName + " " + hours + ":" + minutes + ":" + seconds;
}
updateClock();                     // run once when the page loads
setInterval(updateClock, 1000);    // then run again every second


/* ----- Requirement: Include a countdown function ----- */
function updateCountdown() {
    var saleEndDate = new Date("2026-12-31T23:59:59");
    var now = new Date();
    var msLeft = saleEndDate - now;

    if (msLeft <= 0) {
        document.getElementById("countdown").innerHTML = "Sale has ended!";
        return;
    }

    // Requirement: Use a Math method (Math.floor rounds down to a whole number)
    var daysLeft = Math.floor(msLeft / (1000 * 60 * 60 * 24));
    var hoursLeft = Math.floor((msLeft / (1000 * 60 * 60)) % 24);
    var minutesLeft = Math.floor((msLeft / (1000 * 60)) % 60);

    document.getElementById("countdown").innerHTML = daysLeft + "d " + hoursLeft + "h " + minutesLeft + "m";
}
updateCountdown();
setInterval(updateCountdown, 60000);   // refresh once a minute


/* ----- Requirement: Delay one command (setTimeout) -----
   Requirement: Send an alert using JavaScript ----- */
function showWelcomeMessage() {
    alert("Welcome to Dominican Paradise Resort! Ready to plan your getaway?");
}
setTimeout(showWelcomeMessage, 4000);   // wait 4 seconds, then show the alert


/* ----- Requirement: Use a Math method + convert a number to text -----
   Called from the "Get My Discount Code" button in booking.html ----- */
function getDiscount() {
    // Math.random() gives a decimal between 0 and 1, Math.floor rounds it down
    var discount = Math.floor(Math.random() * 16) + 5; // random number 5-20

    // Requirement: Convert between a number and a text
    var discountText = discount.toString();
    var code = "PARADISE" + discountText;

    document.getElementById("discountResult").innerHTML = "Your code: " + code + " (" + discount + "% off)";
}


/* ----- Extra number/text conversion example -----
   Called from the guest count input in booking.html ----- */
function showGuestCount() {
    var guestInput = document.getElementById("guests");
    var guestNumber = Number(guestInput.value);   // text from the input -> number
    var guestText = guestNumber.toString();        // number -> text

    console.log("Booking for " + guestText + " guest(s).");
}
