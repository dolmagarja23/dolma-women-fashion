function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p>NEW COLLECTION 2026</p>

        <h1>
          Fashion Made
          <br />
          For Her.
        </h1>

        <p>
          Discover our latest women's fashion collection,
          designed to make you feel confident, comfortable
          and beautiful.
        </p>

        <button onClick={() => {
          document.getElementById("shop").scrollIntoView({
            behavior: "smooth",
          });
        }}>
          SHOP NOW
        </button>
      </div>

      <div className="hero-image">
        <img
          src="/images/dresses.jpg"
          alt="Women's fashion collection"
        />
      </div>
    </section>
  );
}

export default Hero;