import {
  cart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
} from "../data/cart.js";
import { products, loadProducts } from "../data/products.js";
import formatCurrency from "./utils/money.js";
console.log("hello");

loadProducts(renderProductsGrid);

function renderProductsGrid() {
  let productsHTML = "";

  products.forEach((product) => {
    productsHTML += `
        <div class="product-container">
          <div class="product-image-container">
            <img
              class="product-image"
              src="${product.image}"
            />
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img
              class="product-rating-stars"
              src="${product.getStarsUrl()}"
            />
            <div class="product-rating-count link-primary">${
              product.rating.count
            }</div>
          </div>

          <div class="product-price">${product.getPrice()}
          </div>

          <div class="product-quantity-container">
            <select class="js-quantity-selector-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

            ${product.extraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${
            product.id
          } data-timer-id =''">
            
          </div>

          <button class="add-to-cart-button
           button-primary
           js-add-to-cart-button"
           data-product-id = "${product.id}"
           
           >Add to Cart</button>
        </div>
    `;
  });

  // console.log(productsHTML);

  document.querySelector(".js-products-grid").innerHTML = productsHTML;

  document.querySelectorAll(".js-add-to-cart-button").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      addedMessage(productId);
      addToCart(productId);
      updateCartQuantity("js-cart-quantity");
      console.log(cart);
    });
  });
  // let cartQuantity = 0;
  updateCartQuantity("js-cart-quantity");
  //export from cart
  // function updateCartQuantity() {
  //   let cartQuantity = 0;
  //   cart.forEach((cartItem) => {
  //     cartQuantity += cartItem.quantity;
  //   });
  //   document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
  // }

  function addedMessage(productId) {
    document.querySelector(
      `.js-added-to-cart-${productId}`
    ).innerHTML = `<img src="images/icons/checkmark.png" />
            Added`;
    document
      .querySelector(`.js-added-to-cart-${productId}`)
      .classList.add(`css-added-to-cart-on`);
    addedMessageSetTimeOut(productId);
  }

  function addedMessageSetTimeOut(productId) {
    const targetEl = document.querySelector(`.js-added-to-cart-${productId}`);
    const prevTimer = targetEl.dataset.timerId;
    //lưu cái timeId timeout từng thằng tự quản lý, tới hàm kiểm tra xem nó có tồn tại trước k, nếu có thì clear và gán lại timeId mới
    if (prevTimer) clearTimeout(prevTimer);
    const newTimeId = setTimeout(() => {
      document
        .querySelector(`.js-added-to-cart-${productId}`)
        .classList.remove(`css-added-to-cart-on`);
    }, 2000);
    targetEl.dataset.timerId = newTimeId;
  }
}
