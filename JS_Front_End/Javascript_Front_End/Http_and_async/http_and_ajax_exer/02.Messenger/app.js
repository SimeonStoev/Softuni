function attachEvents() {
    const BASE_URL = 'http://localhost:3030/jsonstore/messenger';

    const textAreaEl = document.getElementById("messages");
    const submitButtonEl = document.getElementById("submit");
    const refreshButtonEl = document.getElementById("refresh");

    submitButtonEl.addEventListener("click", handleSubmitButtonClick);
    refreshButtonEl.addEventListener("click", handleRefreshButtonClick);

    async function handleSubmitButtonClick(event) {
        const nameEl = document.querySelector("#controls input[name='author']");
        const contentEl = document.querySelector("#controls input[name='content']");

        const res = await fetch(`${BASE_URL}`, {
            method: "Post",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                author: nameEl.value,
                content: contentEl.value,

            })
        });

        nameEl.value = "";
        contentEl.value = "";
    }

    async function handleRefreshButtonClick(event) {
        try {
            const res = await fetch(`${BASE_URL}`);
            if (!res.ok) {
                throw new Error(`Error GET ${BASE_URL}`);
            }
            const data = await res.json();

            textAreaEl.textContent = "";
            let messageList = [];

            for (const message of Object.values(data)) {
                messageList.push(`${message.author}: ${message.content}`);
            }

            textAreaEl.textContent = messageList.join("\n");
        } catch (err) {
            console.log(err)
        }
    }
}

attachEvents();