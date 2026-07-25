import { formatNairaFromUsd, formatUSD } from "../utils/currency";
import "./PriceDisplay.css";

function PriceDisplay({
  price,
  className = "",
  size = "default",
  showApproxLabel = true,
  suffix = "",
}) {
  return (
    <div className={`price-display price-display--${size} ${className}`.trim()}>
      <span className="price-usd">
        {formatUSD(price)}
        {suffix}
      </span>
      <span className="price-naira">
        {showApproxLabel ? "≈ " : ""}
        {formatNairaFromUsd(price)}
        {suffix}
      </span>
    </div>
  );
}

export default PriceDisplay;
