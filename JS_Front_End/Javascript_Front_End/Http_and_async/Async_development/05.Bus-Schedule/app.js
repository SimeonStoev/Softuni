function solve() {
    const departButtonEl = document.getElementById("depart");
    const arriveButtonEl = document.getElementById("arrive");
    const infoSpanEl = document.querySelector(".info");

    let nextStopId = 'depot';
    let stopName = "";

    async function depart() {
        try {
            const res = await fetch(`http://localhost:3030/jsonstore/bus/schedule/${nextStopId}`);

            if (!res.ok) {
                throw new Error();
            }

            const resJson = await res.json();

            if (!resJson.name || !resJson.next) {
                throw new Error();
            }

            stopName = resJson.name;
            nextStopId = resJson.next;

            infoSpanEl.textContent = `Next stop ${stopName}`;
            departButtonEl.disabled = true;
            arriveButtonEl.disabled = false;
        } catch (err) {
            infoSpanEl.textContent = "Error";
            departButtonEl.disabled = true;
            arriveButtonEl.disabled = true;
        }
    }

    function arrive() {
        infoSpanEl.textContent = `Arriving at ${stopName}`;
        departButtonEl.disabled = false;
        arriveButtonEl.disabled = true;
    }

    return {
        depart,
        arrive
    };
}

let result = solve();