import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
// import isSatSun from "./checkout/orderSummary.js";
import renderCheckoutHeader from "./checkout/checkoutHeader.js";
// import "../data/cart-class.js";
import "../data/backend-practice.js";
import { loadProducts } from "../data/products.js";
import { loadCart, loadCartFetch } from "../data/cart.js";
import { loadProductsFetch } from "../data/products.js";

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

// Promise.all([
//   loadProductsFetch(),
//   new Promise((resolve) => {
//     loadCart(() => {
//       resolve();
//     });
//   }),
// ]).then(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
//   renderCheckoutHeader();
// });

async function loadPage() {
  try {
    //throw 'error1';
    await loadProductsFetch();
    //có thể lưu giá trị resolve trả về vào 1 biến
    //như ở đây biến value lưu gái trị 'value1'
    const value = await new Promise((resolve, reject) => {
      //throw 'error2'
      //throw là để tạo 1 error thủ công để thông báo xuống cho cái catch ở dưới chụp
      // nma throw không có báo lỗi đc trong hàm callback ( trong tương lai nên phải sài reject với
      // promise )
      loadCart(() => {
        //reject('error3')
        resolve("value1");
      });
    });
  } catch (error) {
    console.log("Unexpected error. Pls try again later");
  }

  //await chỉ sử dụng được trong async fun
  // await sẽ đợi 1 promise hoàn thành xong hết ( resolve ) rồi mới iếp tục dòng code

  renderOrderSummary();
  renderPaymentSummary();
  renderCheckoutHeader();

  // return "value2";
} //async nó làm cho 1 hàm trở thành 1 promise/return 1 promise/nếu có return trong async fun thì nó sẽ trở thành value para của .then() kế
// loadPage().then((value) => {
//   console.log(value);
// });

async function loadPageV2() {
  await Promise.all([loadProductsFetch(), loadCartFetch()]).then(() => {
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();
  });
}
loadPageV2();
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
