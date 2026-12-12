const movieListDivEl = document.querySelector("#movie-list");
movieListDivEl.innerHTML = "";

let changeMovieId = "";

const BASE_URL = "http://localhost:3030/jsonstore/movies"
const loadMoivesButtonEl = document.getElementById("load-movies");
const addMovieButtonEl = document.getElementById("add-movie");
const editMovieButtonEl = document.getElementById("edit-movie");
const titleInputEl = document.getElementById("title");
const directorInputEl = document.getElementById("director");
const yearInputEl = document.getElementById("year");

loadMoivesButtonEl.addEventListener("click", handleLoadMovieButtonClick);
addMovieButtonEl.addEventListener("click", handleAddMovieButtonClick);
editMovieButtonEl.addEventListener("click", handleEditMovieButtonClick);

function setInputFields(director, title, year) {
    directorInputEl.value = director;
    titleInputEl.value = title;
    yearInputEl.value = year;
}

function areInputFieldValuesValid() {
    if (titleInputEl.value === "" || directorInputEl.value === "" || yearInputEl.value === "") {
        return false;
    }
    return true;
}

async function handleEditMovieButtonClick(event) {
    try {
        const res = await fetch(`${BASE_URL}/${changeMovieId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                director: directorInputEl.value,
                title: titleInputEl.value,
                year: yearInputEl.value
            })
        });

        if (!res.ok) {
            throw new Error("Error in adding movie to " + BASE_URL);
        }
        await loadDataByGetRequest();
        setInputFields("", "", "");

        addMovieButtonEl.disabled = false;
        editMovieButtonEl.disabled = true;
    } catch (error) {
        console.log(error);
    }
}

async function handleAddMovieButtonClick() {
    if (!areInputFieldValuesValid()) {
        return;
    }

    const movie = {
        director: directorInputEl.value,
        title: titleInputEl.value,
        year: yearInputEl.value
    };
    setInputFields("", "", "");

    try {
        const res = await fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(movie)
        });

        if (!res.ok) {
            throw new Error("Error in adding movie to " + BASE_URL);
        }
        await loadDataByGetRequest();
    } catch (error) {
        console.log(error);
    }
}

async function handleLoadMovieButtonClick(event) {
    addMovieButtonEl.disabled = false;
    editMovieButtonEl.disabled = true;
    await loadDataByGetRequest();
}

async function loadDataByGetRequest() {
    try {
        const res = await fetch(`${BASE_URL}`);
        if (!res.ok) {
            throw new Error("Error in loadind data from " + BASE_URL);
        }
        const data = await res.json();
        loadData(data);
    } catch (error) {
        console.log(error);
    }
}

function loadData(data) {
    movieListDivEl.innerHTML = "";
    for (let [key, movieData] of Object.entries(data)) {
        const movieDiv = document.createElement("div");
        const id = movieData._id || key;
        movieDiv.classList.add("movie");
        movieDiv.innerHTML = `<div class="content" id=${id}>
            <p>${movieData.title}</p>
            <p>${movieData.director}</p>
            <p>${movieData.year}</p>
        </div>
        <div class="buttons-container">
            <button class="change-btn">Change</button>
            <button class="delete-btn">Delete</button>
        </div>`;

        movieListDivEl.appendChild(movieDiv);

        const movieChangeButtonEl = movieDiv.querySelector(".change-btn");
        const movieDeleteButtonEl = movieDiv.querySelector(".delete-btn");

        movieChangeButtonEl.addEventListener("click", handleChangeMovieButtonClick);
        movieDeleteButtonEl.addEventListener("click", handleDeleteMovieButtonClick);
    }
}

function handleChangeMovieButtonClick(event) {
    const parentEL = event.currentTarget.parentElement.parentElement;
    const movieEl = parentEL.querySelector(".content");
    setInputFields(movieEl.querySelector("p:nth-child(2)").textContent,
        movieEl.querySelector("p:nth-child(1)").textContent,
        movieEl.querySelector("p:nth-child(3)").textContent);

    changeMovieId = movieEl.id;

    addMovieButtonEl.disabled = true;
    editMovieButtonEl.disabled = false;

    parentEL.remove();
}

async function deleteMovie(id) {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
        if (!res.ok) {
            throw new Error(`Delete of movie failed: ${res.status}`);
        }
        await loadDataByGetRequest();
    } catch (error) {
        console.log(error);
    }
}

async function handleDeleteMovieButtonClick(event) {
    const movieEl = event.currentTarget.parentElement.parentElement.querySelector(".content");
    await deleteMovie(movieEl.id);
}