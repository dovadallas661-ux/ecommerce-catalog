export const USD_TO_NGN_RATE = 1500;

export function formatUSD(price) {
  return `$${Number(price).toFixed(2)}`;
}

export function convertUsdToNaira(price) {
  return Number(price) * USD_TO_NGN_RATE;
}

export function formatNaira(price) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(price));
}

export function formatNairaFromUsd(usdPrice) {
  return formatNaira(convertUsdToNaira(usdPrice));
}
