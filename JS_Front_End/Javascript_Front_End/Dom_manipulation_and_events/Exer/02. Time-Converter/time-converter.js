document.addEventListener('DOMContentLoaded', solve);

function solve() {
    //TODO
    const daysSubmitButton = document.getElementById("daysBtn");
    const hoursSubmitButton = document.getElementById("hoursBtn");
    const minutesSubmitButton = document.getElementById("minutesBtn");
    const secondsSubmitButton = document.getElementById("secondsBtn");

    daysSubmitButton.addEventListener("click", handleDaysSubmitButton);
    hoursSubmitButton.addEventListener("click", handleHoursSubmitButton);
    minutesSubmitButton.addEventListener("click", handleMinutesSubmitButton);
    secondsSubmitButton.addEventListener("click", handleSecondsSubmitButton);

    function chnageNumberInputElemsVals(days, hours, minutes, seconds) {
        document.getElementById("days-input").value = days.toFixed(2);
        document.getElementById("hours-input").value = hours.toFixed(2);
        document.getElementById("minutes-input").value = minutes.toFixed(2);
        document.getElementById("seconds-input").value = seconds.toFixed(2);
    }

    function handleDaysSubmitButton(event) {
        event.preventDefault();
        const inputDaysEl = event.target.parentElement.querySelector("input[type='number']");
        const days = Number(inputDaysEl.value);
        const hours = days * 24;
        const minutes = hours * 60;
        const seconds = minutes * 60;
        chnageNumberInputElemsVals(days, hours, minutes, seconds);
    }

    function handleHoursSubmitButton(event) {
        event.preventDefault();
        const inputHoursEl = event.target.parentElement.querySelector("input[type='number']");
        const days = inputHoursEl.value / 24;
        const hours = Number(inputHoursEl.value);
        const minutes = hours * 60;
        const seconds = minutes * 60;
        chnageNumberInputElemsVals(days, hours, minutes, seconds);
    }

    function handleMinutesSubmitButton(event) {
        event.preventDefault();
        const inputMinutesEl = event.target.parentElement.querySelector("input[type='number']");
        const days = inputMinutesEl.value / 1440;
        const hours = inputMinutesEl.value / 60;
        const minutes = Number(inputMinutesEl.value);
        const seconds = minutes * 60;
        chnageNumberInputElemsVals(days, hours, minutes, seconds);
    }

    function handleSecondsSubmitButton(event) {
        event.preventDefault();
        const inputSecondsEl = event.target.parentElement.querySelector("input[type='number']");
        const days = inputSecondsEl.value / 86400;
        const hours = inputSecondsEl.value / 3600;
        const minutes = inputSecondsEl.value / 60;
        const seconds = Number(inputSecondsEl.value);
        chnageNumberInputElemsVals(days, hours, minutes, seconds);
    }
}