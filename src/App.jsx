import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import Products from "./components/products";
import Footer from "./components/footer";

function App() {
  return (
    <>
      <Navbar />

      <Hero />

      <Categories />

      <Products />

      <Footer />
    </>
  );
}

export default App;