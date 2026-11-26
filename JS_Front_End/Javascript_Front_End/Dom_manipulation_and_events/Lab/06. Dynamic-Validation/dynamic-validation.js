document.addEventListener('DOMContentLoaded', solve);

function solve() {
    //TODO
    const inputEl = document.getElementById("email");
    inputEl.addEventListener("change", validateEmail);

    function validateEmail(event) {
        const email = event.target.value;
        const regex = /^[a-z.+-]+@[a-z-]+\.[a-z]+$/;
        if (!regex.test(email)) {
            event.target.classList.add("error");
        } else {
            event.target.classList.remove("error");
        }
    }
}
