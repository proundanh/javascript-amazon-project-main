import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import isWeekend from "../scripts/utils/date.js";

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

export function calculateDeliveryDate(deliveryOption) {
  let today = dayjs();
  let remainingDay = deliveryOption.deliveryDays;
  while (remainingDay > 0) {
    today = today.add(1, "days");
    if (!isWeekend(today)) remainingDay--;
  }
  return today.format("dddd, MMMM D");
}

export function getTheDeliveryOption(id) {
  let result;
  deliveryOptions.forEach((option) => {
    if (option.id === id) result = option;
  });
  return result || deliveryOptions[0];
}
