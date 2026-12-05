document.addEventListener('DOMContentLoaded', solve);

function solve() {
    //TODO
    const sizeEl = document.getElementById('size');
    sizeEl.addEventListener('change', handleSudokuSizeChange);

    function handleSudokuSizeChange(event) {
        const newSize = event.target.value;
        // Update the Sudoku grid size based on the newSize
        updateSudokuGrid(newSize);
    }

    function updateSudokuGrid(size) {
        const sudokuContainer = document.querySelector("table tbody");
        sudokuContainer.innerHTML = ''; // Clear existing grid

        for (let row = 0; row < size; row++) {
            const trEl = document.createElement('tr');

            for (let col = 0; col < size; col++) {
                const tdEl = document.createElement('td');
                const inputEl = document.createElement('input');
                inputEl.step = 1;
                inputEl.min = 1;
                inputEl.max = size;
                inputEl.type = "number";
                tdEl.appendChild(inputEl);
                trEl.appendChild(tdEl);
            }

            sudokuContainer.appendChild(trEl);
        }
    }

    const clearButtonEl = document.querySelector(".buttons input[type='reset']");
    const submitButtonEl = document.querySelector(".buttons input[type='submit']");
    clearButtonEl.addEventListener("click", handleClearButtonClick);
    submitButtonEl.addEventListener("click", handleSubmitButtonClick);

    function handleClearButtonClick(event) {
        const tableRows = document.querySelectorAll("table tbody tr");
        tableRows.forEach(row => {
            const inputs = row.querySelectorAll("input");
            inputs.forEach(input => {
                input.value = '';
            });
        });

        document.getElementById("check").textContent = '';
    }

    function validateSudoku() {
        const tableRows = document.querySelectorAll("table tbody tr");
        const size = tableRows.length;

        for (let i = 0; i < size; i++) {
            const rowValues = new Set();
            const colValues = new Set();

            for (let j = 0; j < size; j++) {
                const rowInput = tableRows[i].querySelector(`td:nth-child(${j + 1}) input`);
                const colInput = tableRows[j].querySelector(`td:nth-child(${i + 1}) input`);

                if (rowInput.value === '' || colInput.value === '') {
                    return false; // If any input is empty, the Sudoku is invalid
                }

                rowValues.add(rowInput.value);
                colValues.add(colInput.value);
            }
            if (rowValues.size !== size || colValues.size !== size) {
                return false;
            }
        }

        return true;
    }

    function handleSubmitButtonClick(event) {
        /*
            Проверка дали судокото е правилно въведено. За да е изпълнено: 
                едно число трябва да е уникално за реда и колоната, в които се намира
        */
        event.preventDefault();
        const isValid = validateSudoku();
        if (isValid) {
            document.getElementById("check").textContent = "Success!";
            document.querySelector("table").style.border = "2px solid green";
        } else {
            document.getElementById("check").textContent = "Keep trying...";
            document.querySelector("table").style.border = "2px solid red";
        }
    }
}