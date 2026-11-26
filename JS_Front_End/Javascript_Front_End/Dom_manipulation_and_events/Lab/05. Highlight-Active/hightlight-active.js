document.addEventListener('DOMContentLoaded', focused);

function focused() {
    //TODO
    for (let elm of document.querySelectorAll(".panel input")) {
        elm.addEventListener("focus", addFocusClass);
        elm.addEventListener("blur", removeFocusClass);
    }

    function addFocusClass(e) {
        e.target.parentElement.classList.add("focused");
    }

    function removeFocusClass(e) {
        e.target.parentElement.classList.remove("focused");
    }

}


/*
document.querySelectorAll(".panel input").forEach(input => {
    input.addEventListener("focus", e => e.target.parentElement.classList.add("focused"));
    input.addEventListener("blur", e => e.target.parentElement.classList.remove("focused"));
});
*/