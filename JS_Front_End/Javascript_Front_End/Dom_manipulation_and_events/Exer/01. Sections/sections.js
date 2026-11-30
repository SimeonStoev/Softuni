document.addEventListener('DOMContentLoaded', solve);

function solve() {
   // TODO
   const inputSubmitEl = document.querySelector("#task-input input[type='submit']");
   const inputTextEl = document.querySelector("#task-input input[type='text']");
   const contentDivEl = document.getElementById("content");

   inputSubmitEl.addEventListener("click", handleSubmitClick);

   function handleSubmitClick(event) {
      event.preventDefault();
      const inputTextVals = inputTextEl.value.split(", ");

      for (const textVal of inputTextVals) {
         let newDivEl = document.createElement("div");
         let newParEl = document.createElement("p");
         newParEl.style.display = 'none';
         newParEl.textContent = textVal;
         newDivEl.appendChild(newParEl);
         contentDivEl.appendChild(newDivEl);

         newDivEl.addEventListener("click", handleClickNewDiv);
      }
   }

   function handleClickNewDiv(event) {
      const parEl = event.target.querySelector('p');
      parEl.style.display = parEl.style.display === "none" ? "block" : "none";
   }
}

/*
 * div -> p hidden element
 */