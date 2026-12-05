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

  const buyButtonEl = document.querySelector("#shop input[type='submit']");
  console.log(buyButtonEl);
  buyButtonEl.addEventListener("click", handleBuyButtonClick);

  function handleBuyButtonClick(event) {
    event.preventDefault();
    const tableRowElms = document.querySelectorAll("tbody tr");
    let boughtFurniture = [];
    let totalPrice = 0;
    let totalDecFactor = 0;

    for (const row of tableRowElms) {
      const checkbox = row.querySelector("input[type='checkbox']");
      if (checkbox.checked) {
        boughtFurniture.push(row.querySelector("td:nth-child(2) p").textContent);
        totalPrice += Number(row.querySelector("td:nth-child(3) p").textContent);
        totalDecFactor += Number(row.querySelector("td:nth-child(4) p").textContent);
      }
    }

    const textAreaEl = document.querySelector("#shop textarea");

    textAreaEl.value = boughtFurniture.length !== 0 ? `Bought furniture: ${boughtFurniture.join(", ")}\nTotal price: ${totalPrice}\nAverage decoration factor: ${(totalDecFactor / boughtFurniture.length)}
    ` : "";
  }
}