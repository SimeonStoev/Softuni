function solution() {
    const BASE_URL = 'http://localhost:3030/jsonstore/advanced/articles/list';
    const mainSectionEl = document.getElementById('main');

    function createArticles(data) {

        for (const artData of data) {
            const divEl = document.createElement("div");
            divEl.classList.add("accordion");
            divEl.innerHTML = `<div class="head">
                <span></span>
                <button class="button">More</button>
            </div>
            <div class="extra">
                <p></p>
            </div>`;

            mainSectionEl.appendChild(divEl);

            const titleEl = divEl.querySelector(".head span");
            const buttonEl = divEl.querySelector(".head button");
            titleEl.textContent = artData.title;
            buttonEl.id = artData._id;
            buttonEl.addEventListener("click", handleButtonClick);
        }
    }

    async function loadData() {
        try {
            const res = await fetch(`${BASE_URL}`);
            if (!res.ok) {
                throw new Error("Error");
            }
            const data = await res.json();
            createArticles(data);
        } catch (err) {
            console.error(err);
        }
    }

    loadData();

    async function handleButtonClick(event) {
        event.preventDefault();
        const buttonEl = event.target;
        const parentDivEl = event.target.parentElement.parentElement;

        try {
            const res = await fetch(`http://localhost:3030/jsonstore/advanced/articles/details/${buttonEl.id}`);
            if (!res.ok) {
                throw new Error("Error");
            }
            const data = await res.json();

            const pEl = parentDivEl.querySelector(".extra p");
            const hiddenDivEl = parentDivEl.querySelector(".extra");

            if (buttonEl.textContent === "More") {
                hiddenDivEl.style.display = "block";
                pEl.textContent = data.content;
            } else {
                hiddenDivEl.style.display = "none";
            }

            buttonEl.textContent = buttonEl.textContent === "More" ? "Less" : "More";
        } catch (err) {
            console.error(err);
        }
    }
}

solution()