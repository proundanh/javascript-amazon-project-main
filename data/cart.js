// import { deliveryOptions } from "./deliveryOptions";

export let cart;
loadFromStorage();
export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem("cart"));
  if (!cart) {
    cart = [
      {
        id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
        quantity: 2,
        deliveryOptionId: "1",
      },
      {
        id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
        quantity: 1,
        deliveryOptionId: "2",
      },
    ];
  }
}

export function getTotalQuantity() {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  return cartQuantity;
}

///////////////////////////////////////////////
// let stored = JSON.parse(localStorage.getItem("cart")) || [];
// cart = stored.map((item) => ({
//   id: item.id ?? item.productId, // nếu có productId thì đổi thành id
//   quantity: item.quantity,
// }));
//clear LocalStorage cũ thôi
//////////////////////////////////////////////
export function addToCart(id) {
  let quantity = 1;
  if (document.querySelector(`.js-quantity-selector-${id}`) !== null) {
    quantity = Number(
      document.querySelector(`.js-quantity-selector-${id}`).value
    );
  }

  // const quantity = Number(
  //   document.querySelector(`.js-quantity-selector-${id}`).value
  // );
  let matchingItem;
  cart.forEach((cartItem) => {
    if (cartItem.id === id) matchingItem = cartItem;
  });
  if (matchingItem) matchingItem.quantity += quantity;
  else
    cart.push({
      id,
      quantity,
      deliveryOptionId: "1",
    });
  saveToStorage();
}

export function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

export function updateCartQuantity(classIdToChange) {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  });
  document.querySelector(`.${classIdToChange}`).innerHTML = cartQuantity;
}

export function updateQuantity(productId, newQuantity) {
  cart.forEach((item) => {
    if (item.id === productId) {
      item.quantity = newQuantity;
      localStorage.setItem("cart", JSON.stringify(cart));
      return;
    }
  });
}

export function updateDeliveryOption(productId, deliveryOptionId) {
  cart.forEach((cartItem) => {
    if (cartItem.id === productId) cartItem.deliveryOptionId = deliveryOptionId;
  });
  saveToStorage();
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();
  xhr.addEventListener("load", () => {
    console.log(xhr.response);
    fun();
  });
  xhr.open("GET", "https://supersimplebackend.dev/cart");
  xhr.send();
}

export async function loadCartFetch() {
  const promise = await fetch("https://supersimplebackend.dev/cart");
  const response = promise.text();
  console.log(response);
}
