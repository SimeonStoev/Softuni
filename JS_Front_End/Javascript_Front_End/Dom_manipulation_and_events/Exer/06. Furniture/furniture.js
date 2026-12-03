document.addEventListener('DOMContentLoaded', solve);

function solve() {
  //TODO
  function addFurniture(furniture, tableParentEl) {
    const trEl = document.createElement("tr");

    const tdImgEl = document.createElement("td");
    const imageEl = document.createElement("img");
    imageEl.src = furniture.img;
    tdImgEl.appendChild(imageEl);
    trEl.appendChild(tdImgEl);

    const tdNameEl = document.createElement("td");
    const nameEl = document.createElement("p");
    nameEl.textContent = furniture.name;
    tdNameEl.appendChild(nameEl);
    trEl.appendChild(tdNameEl);

    const tdPriceEl = document.createElement("td");
    const priceEl = document.createElement("p");
    priceEl.textContent = furniture.price;
    tdPriceEl.appendChild(priceEl);
    trEl.appendChild(tdPriceEl);

    const tdDecFactorEl = document.createElement("td");
    const decFactorEl = document.createElement("p");
    decFactorEl.textContent = furniture.decFactor;
    tdDecFactorEl.appendChild(decFactorEl);
    trEl.appendChild(tdDecFactorEl);

    const tdMarkEl = document.createElement("td");
    const markEl = document.createElement("input");
    markEl.type = "checkbox";
    markEl.value = 0;
    tdMarkEl.appendChild(markEl);
    trEl.appendChild(tdMarkEl);

    tableParentEl.appendChild(trEl);
  }

  const generateButtonEl = document.querySelector("#input input[type='submit']");
  generateButtonEl.addEventListener('click', handleGenerateButtonClick);

  function handleGenerateButtonClick(event) {
    event.preventDefault();
    const textAreaEl = event.target.parentElement.querySelector("textarea");
    const furnitureObjs = JSON.parse(textAreaEl.value);
    const tableParentEl = document.querySelector("#shop tbody");
    console.log(tableParentEl);

    for (const furniture of furnitureObjs) {
      addFurniture(furniture, tableParentEl);
    }
  }
}