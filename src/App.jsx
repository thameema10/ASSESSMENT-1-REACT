import React, { useState, useEffect } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  const viewProduct = async (id) => {
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await response.json();
      setSelectedProduct(data);
    } catch (err) {
      console.error("Error fetching product details:", err);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Product Catalog</h1>

      {selectedProduct ? (
        <div>
          <h2>{selectedProduct.title}</h2>
          <img
            src={selectedProduct.thumbnail}
            alt={selectedProduct.title}
            style={{ width: "300px", height: "300px", objectFit: "cover" }}
          />
          <p><strong>Brand:</strong> {selectedProduct.brand}</p>
          <p><strong>Price:</strong> ${selectedProduct.price}</p>
          <p>{selectedProduct.description}</p>
          <button onClick={() => setSelectedProduct(null)}>Back to Products</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {products.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                width: "200px",
                textAlign: "center",
              }}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />
              <h3>{item.title}</h3>
              <p><strong>Brand:</strong> {item.brand}</p>
              <p><strong>Price:</strong> ${item.price}</p>
              <button onClick={() => viewProduct(item.id)}>View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
