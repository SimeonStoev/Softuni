document.addEventListener('DOMContentLoaded', solve);

function solve() {
   //TODO
   let products = [];
   const addButtonElement = document.querySelectorAll('.add-product');
   addButtonElement.forEach(button => {
      button.addEventListener('click', addToCart);
   });

   function mergeProductToProducts(productName, productPrice, productList) {
      let isProductExists = false;
      for (let product of productList) {
         if (product["name"] === productName) {
            product["quantity"] += 1;
            isProductExists = true;
            break;
         }
      }

      if (!isProductExists) {
         const product = { "name": productName, "price": productPrice, "quantity": 1 };
         productList.push(product);
      }
   }

   function addToCart(e) {
      const productElement = e.target.parentElement.parentElement;
      const productName = productElement.querySelector('.product-title').textContent;
      const productPrice = Number(productElement.querySelector('.product-line-price').textContent);
      const cartTextArea = document.querySelector('textarea');
      cartTextArea.value += `Added ${productName} for ${productPrice.toFixed(2)} to the cart.\n`;

      mergeProductToProducts(productName, productPrice, products);
   }

   const buttonCheckoutEl = document.querySelector(".checkout");
   buttonCheckoutEl.addEventListener("click", checkoutLogic);

   function getProductsAndTotalPrice(products) {
      let totalPrice = 0;
      let productNames = [];
      for (let product of products) {
         totalPrice += product.price * product.quantity;
         productNames.push(product.name);
      }
      return { productNames, totalPrice };
   }

   function checkoutLogic(e) {
      let { productNames, totalPrice } = getProductsAndTotalPrice(products);
      const cartTextArea = document.querySelector('textarea');
      cartTextArea.value += `You bought ${productNames.join(", ")} for ${totalPrice.toFixed(2)}.`;

      e.target.disabled = true;
      const addButtonElements = document.querySelectorAll('.add-product');
      addButtonElements.forEach(button => button.disabled = true);
   }

}
