import "./products.css";
import ProductCard from "../components/product-card";
import { useState, useEffect } from "react";

function Products() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [lastSeenId, setLastSeenId] = useState(0);

  function FetchProducts(categoryId, lastId) {
    const params = new URLSearchParams({
      lastSeenId: String(lastId),
    });

    if (categoryId) {
      params.set("categoryId", String(categoryId));
    }

    return fetch(
      `https://localhost:7096/api/products/catalog?${params.toString()}`,
    ).then((res) => res.json());
  }

  useEffect(() => {
    FetchProducts(null, 0)
      .then((data) => {
        console.log(data);
        setProducts(data.products);
        setLastSeenId(data.lastSeenId);
      })
      .finally(() => {
        setIsLoading(false);
      });

    fetch("https://localhost:7096/api/categories/all")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data.categories);
      });
  }, []);

  return (
    <>
      <div className="filters">
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setIsLoading(true);

            FetchProducts(e.target.value, 0)
              .then((data) => {
                console.log(data);
                setProducts(data.products);
                setLastSeenId(data.lastSeenId);
              })
              .finally(() => {
                setIsLoading(false);
              });
          }}
        >
          <option value="">All</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      {!isLoading && products.length === 0 ? (
        <div className="loading-text">There is no products</div>
      ) : (
        <div className="products">
          {products.map((p) => (
            <ProductCard key={p.id ?? p.Id} product={p} />
          ))}
        </div>
      )}
      {isLoading && <p className="loading-text">Data Is Loading</p>}
      <div className="options">
        <button
          onClick={() => {
            setIsLoading(true);
            FetchProducts(selectedCategory, lastSeenId)
              .then((data) => {
                console.log(data);
                setProducts([...products, ...data.products]);
                setLastSeenId(data.lastSeenId);
              })
              .finally(() => {
                setIsLoading(false);
              });
          }}
        >
          Load More
        </button>
      </div>
    </>
  );
}

export default Products;
