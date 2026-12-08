async function loadRepos() {
	const username = document.getElementById("username").value;
	const ulEl = document.getElementById("repos");

	const res = await fetch(`https://api.github.com/users/${username}/repos`);
	const resJson = await res.json();

	addNewListItemsToUlFromJson(resJson);

	function addNewListItemsToUlFromJson(json) {
		ulEl.innerHTML = "";
		for (const jsonEl of json) {
			console.log(`${jsonEl.full_name} - ${jsonEl.html_url}`);
			const liEl = document.createElement("li");
			const linkEl = document.createElement("a");
			linkEl.href = jsonEl.html_url;
			linkEl.textContent = jsonEl.full_name;

			liEl.appendChild(linkEl);
			ulEl.appendChild(liEl);
		}
	}
}