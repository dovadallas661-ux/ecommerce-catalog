import { formatNairaFromUsd, formatUSD } from "./currency";

export const WHATSAPP_NUMBER = "2347083868795";

export const WHATSAPP_SUPPORT_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export function getWhatsAppOrderUrl(message) {
  return `${WHATSAPP_SUPPORT_URL}?text=${encodeURIComponent(message)}`;
}

export function generateOrderReference() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `SHOP-${randomNumber}`;
}

export function buildWhatsAppOrderMessage({
  orderReference,
  customer,
  shipping,
  paymentMethod,
  cartItems,
  subtotalUsd,
}) {
  const paymentLabel =
    paymentMethod === "card" ? "Card" : "Cash on Delivery";

  const itemsText = cartItems
    .map((item, index) => {
      const lineTotalUsd = item.price * item.quantity;

      return [
        `${index + 1}. ${item.title}`,
        `Quantity: ${item.quantity}`,
        `Price: ${formatUSD(item.price)}`,
        `Naira: ≈ ${formatNairaFromUsd(item.price)}`,
        `Line Total: ${formatUSD(lineTotalUsd)} / ≈ ${formatNairaFromUsd(lineTotalUsd)}`,
      ].join("\n");
    })
    .join("\n\n");

  return [
    "NEW ORDER",
    `Order Reference: ${orderReference}`,
    "",
    "CUSTOMER INFORMATION",
    `Name: ${customer.fullName}`,
    `Email: ${customer.email}`,
    `Phone: ${customer.phone}`,
    "",
    "SHIPPING ADDRESS",
    `Street: ${shipping.street}`,
    `City: ${shipping.city}`,
    `State: ${shipping.state}`,
    `Postal Code: ${shipping.postalCode}`,
    "",
    "PAYMENT METHOD",
    paymentLabel,
    "",
    "ORDER ITEMS",
    "",
    itemsText,
    "",
    "ORDER SUMMARY",
    "",
    `Subtotal: ${formatUSD(subtotalUsd)}`,
    `≈ ${formatNairaFromUsd(subtotalUsd)}`,
    "",
    "Shipping: Free",
    "",
    `TOTAL: ${formatUSD(subtotalUsd)}`,
    `≈ ${formatNairaFromUsd(subtotalUsd)}`,
  ].join("\n");
}
