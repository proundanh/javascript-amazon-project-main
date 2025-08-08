import {
  cart,
  removeFromCart,
  updateCartQuantity,
  updateQuantity,
  updateDeliveryOption,
} from "../../data/cart.js";
import { products, getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import {
  deliveryOptions,
  getTheDeliveryOption,
  calculateDeliveryDate,
} from "../../data/deliveryOptions.js";
import { renderPaymentSummary } from "./paymentSummary.js";
import renderCheckoutHeader from "./checkoutHeader.js";

export function renderOrderSummary() {
  // function createPage() {
  let cartSummaryHTML = "";

  cart.forEach((cartItem) => {
    const productId = cartItem.id;

    const matchingProduct = getProduct(productId);
    console.log(matchingProduct);

    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getTheDeliveryOption(deliveryOptionId);

    // deliveryOptions.forEach((option) => {
    //   if (option.id === deliveryOptionId) deliveryOption = option;
    // });

    const dateString = calculateDeliveryDate(deliveryOption);

    cartSummaryHTML += `
  <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
            <div class="delivery-date">Delivery date: ${dateString}</div>

            <div class="cart-item-details-grid">
              <img
                class="product-image"
                src="${matchingProduct.image}"
              />

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">$${formatCurrency(
                  matchingProduct.priceCents
                )}</div>
                <div class="product-quantity">
                  <span> Quantity: <span class="quantity-label js-quantity-label-${
                    cartItem.id
                  }">${cartItem.quantity}</span> </span>
                  <span class="update-quantity-link link-primary
                  js-update-link"
                  data-product-id = ${cartItem.id}>
                    Update
                  </span>

                  <input class="quantity-input
                  input-${cartItem.id}
                  js-quantity-input"
                  data-product-id = ${cartItem.id}>

                  <span class="save-quantity-link link-primary
                  js-save-link"
                  data-product-id = ${cartItem.id}>
                    Save
                  </span>

                  <span class="delete-quantity-link link-primary js-delete-link"
                  data-product-id = ${cartItem.id}>
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionsHTML(matchingProduct, cartItem)};
              </div>
            </div>
          </div>`;
  });
  // console.log(cartSummaryHTML);
  document.querySelector(".js-order-summary").innerHTML = cartSummaryHTML;
  // }

  function deliveryOptionsHTML(matchingProduct, cartItem) {
    let html = "";
    deliveryOptions.forEach((deliveryOption) => {
      const dateString = calculateDeliveryDate(deliveryOption);
      const priceString =
        deliveryOption.priceCents === 0
          ? "FREE"
          : `$${formatCurrency(deliveryOption.priceCents)} -`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html += `
      <div class="delivery-option js-delivery-option"
      data-product-id = "${matchingProduct.id}"
      data-delivery-option-id = "${deliveryOption.id}">
        <input
          type="radio"
          ${isChecked ? "checked" : ""}
          class="delivery-option-input"
          name="delivery-option-${matchingProduct.id}"
        />
        <div>
          <div class="delivery-option-date">${dateString}</div>
          <div class="delivery-option-price">$${priceString} Shipping</div>
        </div>
      </div>
    `;
    });
    return html;
  }

  // createPage();

  document.querySelectorAll(".js-delete-link").forEach((link) => {
    link.addEventListener("click", () => {
      removeFromCart(link.dataset.productId);

      // const idx = cart.findIndex((item) => item.id === link.dataset.productId);
      // if (idx !== -1) {
      //   cart.splice(idx, 1);
      // }

      // const container = document.querySelector(
      //   `.js-cart-item-container-${link.dataset.productId}`
      // );
      // container.remove();
      // updateCartQuantity("return-to-home-link-quantity");
      // createPage();
      renderCheckoutHeader();
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-update-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      document
        .querySelector(`.js-cart-item-container-${link.dataset.productId}`)
        .classList.add("is-editing-quantity");
      // updateCartQuantity("return-to-home-link-quantity");

      // createPage();
    });
  });

  document.querySelectorAll(".js-save-link").forEach((link) => {
    link.addEventListener("click", () => {
      const productId = link.dataset.productId;
      document
        .querySelector(`.js-cart-item-container-${link.dataset.productId}`)
        .classList.remove("is-editing-quantity");

      const valueInput = Number(
        document.querySelector(`.input-${productId}`).value
      );
      if (valueInput < 0 || valueInput > 1000) {
        alert("Pls update quantity from 0 to 1000");
        return;
      }

      updateQuantity(productId, valueInput);

      document.querySelector(`.js-quantity-label-${productId}`).innerText =
        valueInput;
      // updateCartQuantity("return-to-home-link-quantity");

      // createPage();
      renderCheckoutHeader();
      renderOrderSummary();
      renderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-quantity-input").forEach((link) => {
    link.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        const productId = link.dataset.productId;
        document
          .querySelector(`.js-cart-item-container-${link.dataset.productId}`)
          .classList.remove("is-editing-quantity");

        const valueInput = Number(
          document.querySelector(`.input-${productId}`).value
        );
        if (valueInput < 0 || valueInput > 1000) {
          alert("Pls update quantity from 0 to 1000");
          return;
        }

        updateQuantity(productId, valueInput);

        document.querySelector(`.js-quantity-label-${productId}`).innerText =
          valueInput;
        // updateCartQuantity("return-to-home-link-quantity");

        // createPage();
        renderCheckoutHeader();
        renderOrderSummary();
        renderPaymentSummary();
      }
    });
  });

  // function updateCartQuantityForHeader() {
  //   let cartQuantity = 0;
  //   cart.forEach((cartItem) => {
  //     cartQuantity += cartItem.quantity;
  //   });
  //   document.querySelector(".return-to-home-link-quantity").innerHTML =
  //     cartQuantity;
  // }

  // updateCartQuantity("return-to-home-link-quantity");

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    element.addEventListener("click", () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
      renderPaymentSummary();
      renderCheckoutHeader();
    });
  });
}
