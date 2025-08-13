import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import formatCurrency from "../utils/money.js";
import { getTheDeliveryOption } from "../../data/deliveryOptions.js";
import { addOrder, orders } from "../../data/orders.js";

export function renderPaymentSummary() {
  let productPriceCents = 0;
  let shippingPriceCents = 0;
  let quantitySum = 0;
  cart.forEach((cartItem) => {
    const productId = cartItem.id;
    const product = getProduct(productId);
    quantitySum += cartItem.quantity;
    productPriceCents += product.priceCents * cartItem.quantity;

    shippingPriceCents += getTheDeliveryOption(
      cartItem.deliveryOptionId
    ).priceCents;
  });
  const totalBeforeTax = productPriceCents + shippingPriceCents;
  const taxCent = totalBeforeTax / 10;
  const totalCents = totalBeforeTax + taxCent;

  const paymentSummaryHTML = `
         <div class="payment-summary-title">Order Summary</div>

          <div class="payment-summary-row">
            <div>Items (${quantitySum}):</div>
            <div class="payment-summary-money">$${formatCurrency(
              productPriceCents
            )}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${formatCurrency(
              shippingPriceCents
            )}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatCurrency(
              totalBeforeTax
            )}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatCurrency(taxCent)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatCurrency(
              totalCents
            )}</div>
          </div>

          <button class="place-order-button button-primary
          js-place-order">
            Place your order
          </button>
  `;

  document.querySelector(".payment-summary").innerHTML = paymentSummaryHTML;

  document
    .querySelector(".js-place-order")
    .addEventListener("click", async () => {
      try {
        // chuẩn bị body đúng cấu trúc backend mong đợi
        const payload = {
          cart: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            deliveryOptionId: item.deliveryOptionId,
          })),
        };
        console.log("Sending order payload:", payload);
        const response = await fetch("https://supersimplebackend.dev/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const order = await response.json();
        addOrder(order);

        if (!response.ok) {
          // backend trả lỗi: hiển thị rõ ra console / UI
          console.error("Order error:", order);
          return;
        }

        console.log("Order success:", order);
      } catch (err) {
        console.error("Network or unexpected error:", err);
      }

      window.location.href = "orders.html";
    });
}
