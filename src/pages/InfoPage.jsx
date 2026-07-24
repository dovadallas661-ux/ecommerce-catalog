import { Link } from "react-router-dom";
import "./InfoPage.css";

function InfoPage({ title, children }) {
  return (
    <main className="info-page">
      <div className="info-page-card">
        <h1>{title}</h1>
        <div className="info-page-content">{children}</div>
        <Link to="/" className="info-page-back-link">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default InfoPage;
