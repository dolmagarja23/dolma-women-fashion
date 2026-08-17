import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Dresses",
    price: 2499,
    images: [
      "/images/dresses.jpg",
      "/images/dresses2.jpg",
      "/images/dresses3.jpg",
      "/images/dresses4.jpg",
      "/images/dresses5.jpg",
    ],
  },
  {
    id: 2,
    name: "Bottoms",
    price: 1999,
    images: [
      "/images/bottoms.jpg",
      "/images/bottoms1.jpg",
      "/images/bottoms2.jpg",
      "/images/bottoms3.jpg",
      "/images/bottoms4.jpg",
    ],
  },
  {
    id: 3,
    name: "Jackets",
    price: 2999,
    images: [
      "/images/jackets.jpg",
      "/images/jacket.jpg",
      "/images/jacket2.jpg",
      "/images/jacket3.jpg",
      "/images/jacket4.jpg",
    ],
  },
  {
    id: 4,
    name: "Shoes",
    price: 2499,
    images: [
      "/images/shoes.jpg",
    ],
  },
  {
    id: 5,
    name: "Tops",
    price: 1799,
    images: [
      "/images/tops.jpg",
      "/images/tops1.jpg",
      "/images/tops2.jpg",
      "/images/tops3.jpg",
    ],
  },
  {
    id: 6,
    name: "T-Shirts",
    price: 1299,
    images: [
      "/images/tshirt.jpg",
      "/images/tshirt1.jpg",
      "/images/tshirt2.jpg",
      "/images/tshirt3.jpg",
      "/images/tshirt4.jpg",
    ],
  },
];

function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  const [cart, setCart] = useState([]);

  const [showCart, setShowCart] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "",
  });

  const openProduct = (product) => {
    setSelectedProduct(product);
    setSelectedImage(0);
  };

  const addToCart = (product) => {
    setCart((oldCart) => [...oldCart, product]);
    alert(`${product.name} added to cart!`);
  };

  const removeFromCart = (index) => {
    setCart((oldCart) => oldCart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (
      !customer.name ||
      !customer.phone ||
      !customer.address ||
      !customer.payment
    ) {
      alert("Please fill in all customer details.");
      return;
    }

    alert(
      `Thank you ${customer.name}! Your order has been placed successfully.`
    );

    setCart([]);
    setCustomer({
      name: "",
      phone: "",
      address: "",
      payment: "",
    });

    setShowCart(false);
  };

  return (
    <section className="products-section" id="products">
      <div className="products-header">
        <h2>OUR COLLECTION</h2>

        <button
          className="cart-button"
          onClick={() => setShowCart(true)}
        >
          🛒 Cart ({cart.length})
        </button>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div
              className="product-image-container"
              onClick={() => openProduct(product)}
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="product-image"
              />

              <div className="view-product">
                View Product
              </div>
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>

              <p className="price">
                Rs. {product.price.toLocaleString()}
              </p>

              <button
                className="buy-button"
                onClick={() => openProduct(product)}
              >
                VIEW & BUY
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PRODUCT DETAILS POPUP */}

      {selectedProduct && (
        <div className="modal-overlay">
          <div className="product-modal">
            <button
              className="close-button"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <div className="modal-content">
              <div className="gallery">
                <img
                  src={selectedProduct.images[selectedImage]}
                  alt={selectedProduct.name}
                  className="main-product-image"
                />

                <div className="thumbnail-container">
                  {selectedProduct.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${selectedProduct.name} ${index + 1}`}
                      className={`thumbnail ${
                        selectedImage === index ? "active-thumbnail" : ""
                      }`}
                      onClick={() => setSelectedImage(index)}
                    />
                  ))}
                </div>
              </div>

              <div className="product-details">
                <h2>{selectedProduct.name}</h2>

                <h3>
                  Rs. {selectedProduct.price.toLocaleString()}
                </h3>

                <p>
                  Explore our women's fashion collection and choose
                  your favourite style.
                </p>

                <label>Size</label>

                <select className="size-select">
                  <option>Select Size</option>
                  <option>XS</option>
                  <option>S</option>
                  <option>M</option>
                  <option>L</option>
                  <option>XL</option>
                </select>

                <button
                  className="add-cart-button"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  🛒 ADD TO CART
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART POPUP */}

      {showCart && (
        <div className="modal-overlay">
          <div className="cart-modal">
            <button
              className="close-button"
              onClick={() => setShowCart(false)}
            >
              ×
            </button>

            <h2>YOUR CART</h2>

            {cart.length === 0 ? (
              <p className="empty-cart">
                Your cart is empty.
              </p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((product, index) => (
                    <div className="cart-item" key={index}>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                      />

                      <div>
                        <h3>{product.name}</h3>
                        <p>
                          Rs. {product.price.toLocaleString()}
                        </p>
                      </div>

                      <button
                        className="remove-button"
                        onClick={() => removeFromCart(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>

                <h3 className="cart-total">
                  Total: Rs. {total.toLocaleString()}
                </h3>

                <form
                  className="checkout-form"
                  onSubmit={placeOrder}
                >
                  <h2>Customer Details</h2>

                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={customer.name}
                    onChange={handleChange}
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={customer.phone}
                    onChange={handleChange}
                  />

                  <textarea
                    name="address"
                    placeholder="Delivery Address"
                    value={customer.address}
                    onChange={handleChange}
                  />

                  <select
                    name="payment"
                    value={customer.payment}
                    onChange={handleChange}
                  >
                    <option value="">
                      Select Payment Method
                    </option>
                    <option value="Cash on Delivery">
                      Cash on Delivery
                    </option>
                    <option value="eSewa">
                      eSewa
                    </option>
                    <option value="Khalti">
                      Khalti
                    </option>
                    <option value="Bank Transfer">
                      Bank Transfer
                    </option>
                  </select>

                  <button
                    type="submit"
                    className="place-order-button"
                  >
                    PLACE ORDER
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Products;