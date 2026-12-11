function lockedProfile() {
    const BASE_URL = "http://localhost:3030/jsonstore/advanced/profiles";
    const mainEl = document.getElementById("main");
    mainEl.innerHTML = "";

    async function LoadData() {
        try {
            const res = await fetch(`${BASE_URL}`);
            if (!res.ok) {
                throw new Error(`Error in loading data from ${BASE_URL}`);
            }
            const data = await res.json();
            addProflesToDom(Object.values(data));
        } catch (err) {
            console.log(err);
        }

    }

    function addProflesToDom(profilesList) {
        let userCounter = 0;
        for (const profileData of profilesList) {
            userCounter++;
            const divEl = document.createElement("div");
            divEl.classList.add("profile");
            divEl.innerHTML = `<img src="./iconProfile2.png" class="userIcon" />
				<label>Lock</label>
				<input type="radio" name="user${userCounter}Locked" value="lock" checked>
				<label>Unlock</label>
				<input type="radio" name="user${userCounter}Locked" value="unlock"><br>
				<hr>
				<label>Username</label>
				<input type="text" name="user${userCounter}Username" value="" disabled readonly />
				<div class="user${userCounter}Username" hidden>
					<hr>
					<label>Email:</label>
					<input type="email" name="user${userCounter}Email" value="" disabled readonly />
					<label>Age:</label>
					<input type="number" name="user${userCounter}Age" value="" disabled readonly />
				</div>
				
				<button>Show more</button>`;

            divEl.querySelector(`input[name='user${userCounter}Username']`).value = profileData.username;
            divEl.querySelector(`input[name='user${userCounter}Email']`).value = profileData.email;
            divEl.querySelector(`input[name='user${userCounter}Age']`).value = profileData.age;

            const buttonEl = divEl.querySelector("button");
            buttonEl.addEventListener("click", handleShowMoreClick);
            mainEl.appendChild(divEl);
        }
    }

    function handleShowMoreClick(event) {
        const divEl = event.target.parentElement;
        const lockRadioButtonEl = divEl.querySelector("input[type='radio'][value='lock']");

        if (!lockRadioButtonEl.checked) {
            const buttonEl = divEl.querySelector("button");
            const hiddenDivElement = divEl.querySelector("div");
            if (buttonEl.textContent === "Show more") {
                hiddenDivElement.hidden = false;
            } else {
                hiddenDivElement.hidden = true;
            }
            buttonEl.textContent = buttonEl.textContent === "Show more" ? "Hide it" : "Show more";
        }
    }

    LoadData();
}