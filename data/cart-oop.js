function Cart(localStorageKey) {
  const cart = {
    cartItem: undefined,
    loadFromStorage() {
      this.cartItem = JSON.parse(localStorage.getItem(localStorageKey));
      if (!this.cartItem) {
        this.cartItem = [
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
    },

    saveToStorage() {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItem));
    },

    addToCart(id) {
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
      this.cartItem.forEach((cartItem) => {
        if (cartItem.id === id) matchingItem = cartItem;
      });
      if (matchingItem) matchingItem.quantity += quantity;
      else
        this.cartItem.push({
          id,
          quantity,
          deliveryOptionId: "1",
        });
      this.saveToStorage();
    },

    removeFromCart(id) {
      this.cartItem = this.cartItem.filter((item) => item.id !== id);
      this.saveToStorage();
    },

    updateDeliveryOption(productId, deliveryOptionId) {
      this.cartItem.forEach((cartItem) => {
        if (cartItem.id === productId)
          cartItem.deliveryOptionId = deliveryOptionId;
      });
      this.saveToStorage();
    },

    updateCartQuantity(classIdToChange) {
      let cartQuantity = 0;
      this.cartItem.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });
      document.querySelector(`.${classIdToChange}`).innerHTML = cartQuantity;
    },

    // import { deliveryOptions } from "./deliveryOptions";

    // export let cart;

    getTotalQuantity() {
      let cartQuantity = 0;
      this.cartItem.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      });
      return cartQuantity;
    },

    ///////////////////////////////////////////////
    // let stored = JSON.parse(localStorage.getItem("cart")) || [];
    // cart = stored.map((item) => ({
    //   id: item.id ?? item.productId, // nếu có productId thì đổi thành id
    //   quantity: item.quantity,
    // }));
    //clear LocalStorage cũ thôi
    //////////////////////////////////////////////

    updateQuantity(productId, newQuantity) {
      this.cartItem.forEach((item) => {
        if (item.id === productId) {
          item.quantity = newQuantity;
          localStorage.setItem("cart", JSON.stringify(this.cartItem));
          return;
        }
      });
    },
  };

  return cart;
}

const cart = Cart("cart");
const businessCart = Cart("cart-business");

cart.loadFromStorage();
businessCart.loadFromStorage();

cart.addToCart("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");

businessCart.loadFromStorage();

// console.log(cart);
