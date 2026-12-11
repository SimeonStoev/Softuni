async function loadCommits() {
    const username = document.getElementById("username").value;
    const repo = document.getElementById("repo").value;
    const ulListEl = document.getElementById("commits");
    ulListEl.innerHTML = "";

    try {
        const res = await fetch(`https://api.github.com/repos/${username}/${repo}/commits`);
        if (!res.ok) { // res.ok е false при 400, 404, 500 и т.н.
            throw new Error(`Error: ${res.status} (Not Found)`);
        }
        const jsonRes = await res.json();

        for (const repoCommit of jsonRes) {
            const liEl = document.createElement("li");
            liEl.textContent = `${repoCommit.commit.author.name}: ${repoCommit.commit.message}`;
            ulListEl.appendChild(liEl);
        }

    } catch (err) {
        const liEl = document.createElement("li");
        liEl.textContent = err.message;
        ulListEl.appendChild(liEl);
    }
}