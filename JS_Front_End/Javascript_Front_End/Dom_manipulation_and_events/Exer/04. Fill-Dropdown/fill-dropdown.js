document.addEventListener('DOMContentLoaded', solve);

function solve() {
    //TODO
    const inputSubmitEl = document.querySelector("input[type='submit']");
    inputSubmitEl.addEventListener("click", handleSumbitButtonClick);

    function handleSumbitButtonClick(event) {
        event.preventDefault();
        const newItemTextEl = document.getElementById("newItemText");
        const newItemValueEl = document.getElementById("newItemValue");
        const newItemText = newItemTextEl.value;
        const newItemValue = newItemValueEl.value;

        const newOptionEl = document.createElement("option");
        newOptionEl.value = newItemValue;
        newOptionEl.textContent = newItemText;

        const selectEl = document.getElementById("menu");
        selectEl.appendChild(newOptionEl);

        newItemTextEl.value = "";
        newItemValueEl.value = "";
    }
}