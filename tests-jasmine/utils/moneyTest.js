import formatCurrency from "../../scripts/utils/money.js";

// console.log("test suite: formatCurrency");

// console.log("Converts Cents into $");
// if (formatCurrency(2095) === "20.95") console.log("passed");
// else console.log("failed");
// console.log("work with 0");

// formatCurrency(0) === "0.00" ? console.log("passed") : console.log("failed");
// console.log("rounds up to the nearest cent");

// formatCurrency(2000.5) === "20.01"
//   ? console.log("passed")
//   : console.log("failed");

describe("test suite: formatCurrency", () => {
  it("Converts Cents into $", () => {
    expect(formatCurrency(2095)).toEqual("20.95");
  });

  it("work with 0", () => {
    expect(formatCurrency(0)).toEqual("0.00");
  });

  it("rounds up to the nearest cent", () => {
    expect(formatCurrency(2000.5)).toEqual("20.01");
  });
});
