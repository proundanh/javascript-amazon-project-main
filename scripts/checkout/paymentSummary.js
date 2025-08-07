import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import { getTheDeliveryOption } from "../../data/deliveryOptions.js";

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

          <button class="place-order-button button-primary">
            Place your order
          </button>
  `;

  document.querySelector(".payment-summary").innerHTML = paymentSummaryHTML;
}
