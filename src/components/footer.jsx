function Footer() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    e.target.reset();
  };

  return (
    <footer className="footer" id="contact">
      <div className="contact-section">

        <div className="contact-info">
          <p className="contact-label">GET IN TOUCH</p>

          <h2>Contact DOLMA.</h2>

          <p>
            Have a question about our products, orders,
            or delivery? We'd love to hear from you.
          </p>

          <div className="contact-details">
            <div>
              <strong>📍 Address</strong>
              <span>Kathmandu, Nepal</span>
            </div>

            <div>
              <strong>📞 Phone</strong>
              <span>+977-98XXXXXXXX</span>
            </div>

            <div>
              <strong>✉️ Email</strong>
              <span>support@dolmafashion.com</span>
            </div>

            <div>
              <strong>🕐 Opening Hours</strong>
              <span>Sunday – Friday, 10 AM – 6 PM</span>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h3>Send Us a Message</h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="tel"
              placeholder="Your Phone"
              required
            />

            <textarea
              placeholder="Your Message"
              required
            />

            <button type="submit">
              SEND MESSAGE
            </button>

          </form>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 DOLMA. Women's Fashion. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;