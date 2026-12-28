// Simple helper to convert FakeStore API USD prices into Indian Rupees (INR)
export const USD_TO_INR = 83;

export function toINR(usdPrice) {
  return Math.round(usdPrice * USD_TO_INR);
}

export function formatINR(usdPrice) {
  return "₹" + toINR(usdPrice).toLocaleString("en-IN");
}

export function formatAmountINR(inrAmount) {
  return "₹" + Math.round(inrAmount).toLocaleString("en-IN");
}
