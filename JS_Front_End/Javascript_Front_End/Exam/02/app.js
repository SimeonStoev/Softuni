window.addEventListener("load", solve);

function solve() {
    const formEl = document.querySelector("form");
    const createButtonEL = document.getElementById("create-btn");
    const nameInputEl = document.getElementById("name");
    const lacationEl = document.getElementById("location");
    const genderInputEl = document.getElementById("gender");
    const ulPrepListEl = document.getElementById("preparing-list");
    const ulCharListEl = document.getElementById("character-list");

    createButtonEL.addEventListener("click", handleCreateButtonClick);


    function handleCreateButtonClick(event) {
        const liEl = document.createElement("li");
        liEl.classList.add("creating");

        // Bad practice to use innerHTML, but for this example, it's okay
        liEl.innerHTML = `<article>
        <h4>${nameInputEl.value}</h4>
        <p>${lacationEl.value}</p>
        <p>${genderInputEl.value}</p>
        </article>
        <button class="action-btn edit">Edit</button>
        <button class="action-btn done">Done</button>`;

        ulPrepListEl.appendChild(liEl);

        const editButton = liEl.querySelector(".edit");
        const doneButton = liEl.querySelector(".done");

        editButton.addEventListener("click", handleEditButtonClick);
        doneButton.addEventListener("click", handleDoneButtonClick);

        event.currentTarget.disabled = true;
        formEl.reset();
    }

    function handleEditButtonClick(event) {
        const parentEl = event.currentTarget.parentElement;
        const nameLiEl = parentEl.querySelector("article h4");
        const locationLiEL = parentEl.querySelector("article p:nth-child(2)");
        const genderLiEl = parentEl.querySelector("article p:nth-child(3)");

        nameInputEl.value = nameLiEl.textContent;
        lacationEl.value = locationLiEL.textContent;
        genderInputEl.value = genderLiEl.textContent;

        createButtonEL.disabled = false;
        parentEl.remove();
    }

    function handleDoneButtonClick(event) {
        const parentEl = event.currentTarget.parentElement;
        const nameLiEl = parentEl.querySelector("article h4");
        const locationLiEL = parentEl.querySelector("article p:nth-child(2)");
        const genderLiEl = parentEl.querySelector("article p:nth-child(3)");

        const liEl = document.createElement("li");
        liEl.classList.add("creating");

        // Bad practice to use innerHTML, but for this example, it's okay
        liEl.innerHTML = `<article>
        <h4>${nameLiEl.textContent}</h4>
        <p>${locationLiEL.textContent}</p>
        <p>${genderLiEl.textContent}</p>
        </article>`;

        ulCharListEl.appendChild(liEl);


        createButtonEL.disabled = false;
        parentEl.remove();
    }
}
