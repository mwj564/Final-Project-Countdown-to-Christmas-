const dateElement = document.getElementById("date");
const countdownTimer = document.getElementById("countdown");

function runClock() {

    // Assigns the current and target date and time to a series of variables and displays them in the HTML elements
    let currentDate = new Date();
    let localDate = currentDate.toLocaleDateString();
    let localTime = currentDate.toLocaleTimeString();
    dateElement.innerHTML = `Today is: <br/>${localDate} <br/> at ${localTime}`;

    let thisYear = currentDate.getFullYear();
    let christmasDate = new Date(`December 25, ${thisYear} 00:00:00`);

    // Calculate days, hours, minutes, and seconds remaining
    let timeDifference = christmasDate - currentDate;
    let days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    let hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
    
    countdownTimer.innerHTML = `There are: <br/>${days}d ${hours}h ${minutes}m ${seconds}s <br/> till' Christmas!`;
}

runClock();
setInterval(runClock, 1000);