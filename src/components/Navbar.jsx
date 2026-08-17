import { useState } from "react";

function Navbar() {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo">DOLMA.</div>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#shop">SHOP</a>
          <a href="#categories">CATEGORIES</a>

          <button
            className="contact-btn"
            onClick={() => setShowContact(true)}
          >
            CONTACT
          </button>
        </div>

        <div className="nav-icons">
          <span>🔍</span>
          <span>♡</span>
          <span>🛒</span>
        </div>
      </nav>

      {showContact && (
        <div
          className="contact-overlay"
          onClick={() => setShowContact(false)}
        >
          <div
            className="contact-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setShowContact(false)}
            >
              ×
            </button>

            <h2>Contact DOLMA.</h2>

            <p>Have any questions? We'd love to hear from you.</p>

            <div className="contact-details">
              <p>📧 <strong>Email:</strong> dolmafashion@gmail.com</p>
              <p>📞 <strong>Phone:</strong> +977 9800000000</p>
              <p>📍 <strong>Location:</strong> Kathmandu, Nepal</p>
              <p>📱 <strong>Instagram:</strong> @dolma.fashion</p>
            </div>

            <button
              className="close-contact"
              onClick={() => setShowContact(false)}
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;