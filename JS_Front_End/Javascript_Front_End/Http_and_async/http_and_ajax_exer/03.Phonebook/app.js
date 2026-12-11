function attachEvents() {
    const BASE_URL = 'http://localhost:3030/jsonstore/phonebook';
    const loadButtonEl = document.getElementById("btnLoad");
    const createButonEl = document.getElementById("btnCreate");
    const unListEl = document.getElementById("phonebook");

    loadButtonEl.addEventListener("click", handleLoadButtonClick);
    createButonEl.addEventListener("click", handleCreateButtonClick);

    function load(data) {
        unListEl.innerHTML = "";

        for (const entry of Object.values(data)) {
            const liEl = document.createElement("li");
            liEl.id = entry._id;
            liEl.textContent = `${entry.person}: ${entry.phone}`;

            const delButtonEl = document.createElement("button");
            delButtonEl.textContent = "Delete";
            delButtonEl.addEventListener("click", handleDeleteLiElement);

            liEl.appendChild(delButtonEl);
            unListEl.appendChild(liEl);
        }
    }

    async function loadData() {
        try {
            const res = await fetch(`${BASE_URL}`);
            if (!res.ok) {
                throw new Error(`Server error in loading ${BASE_URL}`);
            }
            const data = await res.json();
            load(data);
        } catch (err) {
            console.log(err);
        }
    }

    async function handleLoadButtonClick(event) {
        await loadData();
    }

    async function handleDeleteLiElement(event) {
        const liEl = event.target.parentElement;
        try {
            const res = await fetch(`${BASE_URL}/${liEl.id}`, { method: 'DELETE' });
            if (!res.ok) {
                throw new Error(`Delete failed: ${res.status}`);
            }
            liEl.remove();
        } catch (err) {
            console.log(err);
        }
    }

    async function handleCreateButtonClick() {
        const personNameEl = document.getElementById("person");
        const personPhoneEl = document.getElementById("phone");

        if (personNameEl.value.trim() === "" || personPhoneEl.value.trim() === "") {
            return;
        }

        const payload = {
            person: personNameEl.value,
            phone: personPhoneEl.value
        };

        try {
            const res = await fetch(BASE_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            if (!res.ok) {
                throw new Error(`Create failed: ${res.status}`);
            }

            personNameEl.value = "";
            personPhoneEl.value = "";

            await loadData();
        } catch (err) {
            console.log(err);
        }
    }

}

attachEvents();