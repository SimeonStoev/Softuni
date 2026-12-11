async function loadRepos() {
   const resEl = document.getElementById("res");
   const res = await fetch("https://api.github.com/users/testnakov/repos");
   const text = await res.text();
   resEl.textContent = text;
}