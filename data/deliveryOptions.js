export function getTheDeliveryOption(id) {
  let result;
  deliveryOptions.forEach((option) => {
    if (option.id === id) result = option;
  });
  return result || deliveryOptions[0];
}

export const deliveryOptions = [
  {
    id: "1",
    deliveryDays: 7,
    priceCents: 0,
  },
  {
    id: "2",
    deliveryDays: 3,
    priceCents: 499,
  },
  {
    id: "3",
    deliveryDays: 1,
    priceCents: 999,
  },
];
