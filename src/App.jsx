import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Account from "./pages/Account";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import InfoPage from "./pages/InfoPage";
import { WHATSAPP_SUPPORT_URL } from "./constants/support";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/account" element={<Account />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route
          path="/about"
          element={
            <InfoPage title="About">
              <p>
                We are a curated online store offering quality products across
                electronics, fashion, and everyday essentials.
              </p>
              <p>
                Our mission is to make shopping simple, reliable, and enjoyable
                for every customer.
              </p>
            </InfoPage>
          }
        />
        <Route
          path="/blog"
          element={
            <InfoPage title="Blog">
              <p>
                Stay tuned for product highlights, shopping guides, and store
                updates.
              </p>
              <p>New articles will be published here soon.</p>
            </InfoPage>
          }
        />
        <Route
          path="/contact"
          element={
            <InfoPage title="Contact">
              <p>
                Have a question?{" "}
                <a
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Support
                </a>
                .
              </p>
              <p>We typically respond within one business day.</p>
            </InfoPage>
          }
        />
        <Route
          path="/refunds"
          element={
            <InfoPage title="Refunds">
              <p>
                Items can be returned within 30 days of delivery in their
                original condition.
              </p>
              <p>Refunds are processed within 5–7 business days after approval.</p>
            </InfoPage>
          }
        />
        <Route
          path="/shipping"
          element={
            <InfoPage title="Shipping">
              <p>Standard shipping is available nationwide.</p>
              <p>
                Orders are usually dispatched within 1–2 business days and
                delivered within 3–7 business days.
              </p>
            </InfoPage>
          }
        />
        <Route
          path="/support"
          element={
            <InfoPage title="Support">
              <p>
                Need help with an order, product, or your account? Our support
                team is here to assist you.
              </p>
              <p>
                <a
                  href={WHATSAPP_SUPPORT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Support
                </a>{" "}
                or visit the Contact page.
              </p>
            </InfoPage>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
