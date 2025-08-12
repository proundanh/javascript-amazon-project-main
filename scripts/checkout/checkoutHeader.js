import * as cartData from "../../data/cart.js";
// import { loadProducts } from "../../data/products.js";
// loadProducts(renderCheckoutHeader);

export default function renderCheckoutHeader() {
  let temp;
  if (cartData.getTotalQuantity() > 1) temp = "Items";
  else if (cartData.getTotalQuantity() === 1) temp = "Item";

  const html = `
    <div class="header-content">
        <div class="checkout-header-left-section">
          <a href="amazon.html">
            <img class="amazon-logo" src="images/amazon-logo.png" />
            <img
              class="amazon-mobile-logo"
              src="images/amazon-mobile-logo.png"
            />
          </a>
        </div>

        <div class="checkout-header-middle-section">
          Checkout (<a
            class="return-to-home-link return-to-home-link-quantity"
            href="amazon.html"
          >${cartData.getTotalQuantity()} ${temp}</a
          >)
        </div>

        <div class="checkout-header-right-section">
          <img src="images/icons/checkout-lock-icon.png" />
        </div>
    </div>        
    `;
  document.querySelector(".js-checkout-header").innerHTML = html;
}
