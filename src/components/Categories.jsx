function Categories() {
  const categories = [
    {
      name: "DRESSES",
      image: "/images/dresses.jpg",
    },
    {
      name: "TOPS",
      image: "/images/tops.jpg",
    },
    {
      name: "SHOES",
      image: "/images/shoes.jpg",
    },
  ];

  return (
    <section className="categories" id="categories">
      <h2>SHOP BY CATEGORY</h2>

      <div className="category-container">
        {categories.map((category) => (
          <div className="category-card" key={category.name}>
            <img src={category.image} alt={category.name} />
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;