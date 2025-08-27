
import './productList.css';
import { useEffect, useState } from "react";
import { fetchProducts } from "./productsService";

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [searchPrice, setSearchPrice] = useState("");
  const [searchCategory, setSearchCategory] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetchProducts();
        setProducts(response);
      } catch (error) {
        console.error("Failed to fetch products", error);
      }
    };
    loadProducts();
  }, []);

const filteredProducts = products.filter((p) => {
  if (search && !p.title.toLowerCase().includes(search.toLowerCase())) {
    return false;
  }
  if (searchCategory && p.category !== searchCategory) {
    return false;
  }
  if (searchPrice && p.price > Number(searchPrice)) {
    return false;
  }
  return true;
});


  return (
    <>
      <div className="search">
        <input
          type="text"
          placeholder="Search product"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max price"
          value={searchPrice}
          onChange={(e) => setSearchPrice(e.target.value)}
        />

        <select
          value={searchCategory}
          onChange={(e) => setSearchCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Audio">Audio</option>
          <option value="Home">Home</option>
          <option value="Kitchen">Kitchen</option>
          <option value="Furniture">Furniture</option>
          <option value="Electronics">Electronics</option>
        </select>
      </div>

      <h1 style={{ color: "#2f725aff" }}>Our Products</h1>
      <div className="products">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} />
              <h2>{product.title}</h2>
              <h3>{product.subtitle}</h3>
              <p>{product.description}</p>
              <p><b>Category:</b> {product.category}</p>
              <p><b>Price:</b> ${product.price}</p>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </>
  );
};

export default ProductsList;
