document.addEventListener('DOMContentLoaded', solve);

function solve() {
    //TODO
    function encode(str) {
        let decoded = '';
        for (let i = 0; i < str.length; i++) {
            decoded += String.fromCharCode(str.charCodeAt(i) + 1);
        }
        return decoded;
    }

    function decode(str) {
        let decoded = '';
        for (let i = 0; i < str.length; i++) {
            decoded += String.fromCharCode(str.charCodeAt(i) - 1);
        }
        return decoded;
    }

    const encodeFormEl = document.getElementById("encode");
    const decodeFormEl = document.getElementById("decode");
    const encodeTextAreaEl = encodeFormEl.querySelector("textarea");
    const decodeTextAreaEl = decodeFormEl.querySelector("textarea");
    const encodeButtonEl = encodeFormEl.querySelector("button");
    const decodeButtonEl = decodeFormEl.querySelector("button");

    encodeButtonEl.addEventListener("click", handleEncodeButtonClick);
    decodeButtonEl.addEventListener("click", handleDecodeButtonClick);

    function handleEncodeButtonClick(event) {
        event.preventDefault();
        const encodeText = encode(encodeTextAreaEl.value);
        decodeTextAreaEl.value = encodeText;
        encodeTextAreaEl.value = "";
    }

    function handleDecodeButtonClick(event) {
        event.preventDefault();
        const decodeText = decode(decodeTextAreaEl.value);
        decodeTextAreaEl.value = decodeText;
    }

}