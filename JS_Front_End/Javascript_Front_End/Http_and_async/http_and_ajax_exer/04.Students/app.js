const submitBtnEl = document.getElementById('submit');
const tableEl = document.querySelector("#results tbody");
const BASE_URL = "http://localhost:3030/jsonstore/collections/students";

submitBtnEl.addEventListener("click", handleSubmitButtonClick);

async function firstLoadOfData() {
    const firstTableLoadData = await readData();
    addNewRows(firstTableLoadData);
}

firstLoadOfData();


function isInputValid(firstName, lastName, facultyNumber, grade) {
    return firstName.trim() !== "" && lastName.trim() !== "" && facultyNumber.trim() !== "" && /^\d+$/.test(facultyNumber)
        && grade !== "";
}

async function postData(firstName, lastName, facultyNumber, grade) {
    try {
        const response = await fetch(`${BASE_URL}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                firstName: firstName,
                lastName: lastName,
                facultyNumber: facultyNumber,
                grade: grade
            })
        });

        if (!response.ok) {
            throw new Error("Error posting data: " + BASE_URL);
        }
        return 1;
    } catch (error) {
        console.error(error);
        return 0;
    }
}

async function readData() {
    try {
        const response = await fetch(`${BASE_URL}`);

        if (!response.ok) {
            throw new Error("Error getting data: " + BASE_URL);
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.log(error);
        return "";
    }
}

function addNewRows(tableData) {
    for (const rowData of Object.values(tableData)) {
        const trEl = document.createElement("tr");
        const firstNameTdEl = document.createElement("td");
        firstNameTdEl.textContent = rowData.firstName;
        const lastNameTdEl = document.createElement("td");
        lastNameTdEl.textContent = rowData.lastName;
        const facultyNumberTdEl = document.createElement("td");
        facultyNumberTdEl.textContent = rowData.facultyNumber;
        const gradeTdEl = document.createElement("td");
        gradeTdEl.textContent = rowData.grade;
        trEl.appendChild(firstNameTdEl);
        trEl.appendChild(lastNameTdEl);
        trEl.appendChild(facultyNumberTdEl);
        trEl.appendChild(gradeTdEl);
        tableEl.appendChild(trEl);
    }
}

async function handleSubmitButtonClick(event) {
    event.preventDefault();

    const firstNameEl = document.querySelector(".inputs input[name='firstName']");
    const lastNameEl = document.querySelector(".inputs input[name='lastName']");
    const facultyNumberEl = document.querySelector(".inputs input[name='facultyNumber']");
    const gradeEl = document.querySelector(".inputs input[name='grade']");

    if (!isInputValid(firstNameEl.value, lastNameEl.value, facultyNumberEl.value, Number(gradeEl.value))) {
        return;
    }

    const postResult = await postData(firstNameEl.value, lastNameEl.value, facultyNumberEl.value, Number(gradeEl.value));
    if (postResult === 1) {
        const newRecord = {
            'newRecKey': {
                firstName: firstNameEl.value,
                lastName: lastNameEl.value,
                facultyNumber: facultyNumberEl.value,
                grade: Number(gradeEl.value)
            }
        }
        addNewRows(newRecord);

        firstNameEl.value = "";
        lastNameEl.value = "";
        facultyNumberEl.value = "";
        gradeEl.value = "";
    }

}