document.addEventListener('DOMContentLoaded', solve);

function solve() {
    //TODO
    const showMoreButtons = document.querySelectorAll('.profile button');
    for (const button of showMoreButtons) {
        button.addEventListener('click', handleShowMoreButtonClick);
    }

    function handleShowMoreButtonClick(event) {
        const buttonText = event.target.textContent;
        const profileDiv = event.target.parentElement;
        const hiddenDivElm = profileDiv.querySelector(".hidden-fields");
        const lockButtonEl = profileDiv.querySelector(".radio-group input[type='radio']");

        if (!lockButtonEl.checked) {
            hiddenDivElm.style.display = buttonText == "Show more" ? "block" : "none";
            event.target.textContent = buttonText === "Show more" ? "Show less" : "Show more";
        }
    }
}