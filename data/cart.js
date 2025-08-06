export let cart = [
  {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 2,
  },
  {
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity: 1,
  },
];

export function addToCart(productId) {
  const quantity = Number(
    document.querySelector(`.js-quantity-selector-${productId}`).value
  );
  let matchingItem;
  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) matchingItem = cartItem;
  });
  if (matchingItem) matchingItem.quantity += quantity;
  else
    cart.push({
      productId,
      quantity,
    });
}

export function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
}
