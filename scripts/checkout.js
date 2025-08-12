import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
// import isSatSun from "./checkout/orderSummary.js";
import renderCheckoutHeader from "./checkout/checkoutHeader.js";
// import "../data/cart-class.js";
import "../data/backend-practice.js";
import { loadProducts } from "../data/products.js";
import { loadCart } from "../data/cart.js";

// new Promise((resolve) => {
//   loadProducts(() => {
//     resolve("value1");
//   });
// })

//   .then((value) => {
//     console.log(value);
//     return new Promise((resolve) => {
//       loadCart(() => {
//         resolve();
//       });
//     });
//   })

//   .then(() => {
//     renderOrderSummary();
//     renderPaymentSummary();
//     renderCheckoutHeader();
//   });

Promise.all([
  new Promise((resolve) => {
    loadProducts(() => {
      resolve("value1");
    });
  }),
  new Promise((resolve) => {
    loadCart(() => {
      resolve();
    });
  }),
]).then(() => {
  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();
});
/*
loadProducts(() => {
  loadCart(() => {
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();
  });
});
*/

//ex 15
// const today = dayjs();
// console.log(today.format("MMMM D"));

// console.log(today.add(1, "month").format("MMMM D"));
// console.log(today.subtract(1, "month").format("MMMM D"));

// console.log(today.subtract(1, "month").format("dddd"));
// console.log(isSatSun(today.add(3, "day")));
