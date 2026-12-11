async function getInfo() {
    const resultDivEl = document.getElementById("result");
    const stopNameDivEl = resultDivEl.querySelector("#stopName");
    const busesDivEl = resultDivEl.querySelector("#buses")
    stopNameDivEl.textContent = "";
    busesDivEl.textContent = "";

    const stopId = Number(document.getElementById("stopId").value);

    try {
        const res = await fetch(`http://localhost:3030/jsonstore/bus/businfo/${stopId}`);

        if (!res.ok) {
            throw new Error();
        }

        const jsonRes = await res.json();

        stopNameDivEl.textContent = jsonRes.name;

        for (const [busId, time] of Object.entries(jsonRes.buses)) {
            const liEl = document.createElement("li");
            liEl.textContent = `Bus ${busId} arrives in ${time} minutes`;
            busesDivEl.appendChild(liEl);
        }
    } catch {
        stopNameDivEl.textContent = "Error";
        busesDivEl.innerHTML = "";
    }
}