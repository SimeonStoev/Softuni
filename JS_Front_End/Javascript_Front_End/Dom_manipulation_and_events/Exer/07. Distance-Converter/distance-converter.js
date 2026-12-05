document.addEventListener('DOMContentLoaded', solve);

function solve() {
    //TODO
    const metricsDict = {
        'km': 1000,
        'm': 1,
        'cm': 0.01,
        'mm': 0.001,
        'mi': 1609.34,
        'yrd': 0.9144,
        'ft': 0.3048,
        'in': 0.0254
    };

    const inputDistanceEl = document.getElementById("inputDistance");
    const outputDistanceEl = document.getElementById("outputDistance");
    const convertButon = document.getElementById("convert");

    convertButon.addEventListener("click", handleConvertButtonClick);

    function handleConvertButtonClick(event) {
        const inputMetrics = document.getElementById("inputUnits").value;
        const meters = metricsDict[inputMetrics] * Number(inputDistanceEl.value);

        const outputMetrics = document.getElementById("outputUnits").value;
        const outputMetricResult = meters / metricsDict[outputMetrics];
        outputDistanceEl.value = outputMetricResult.toFixed(2);
    }
}