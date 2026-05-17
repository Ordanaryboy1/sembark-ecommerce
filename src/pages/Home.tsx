
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { Product } from "../types/product";

interface Category {
  id: number;
  name: string;
}

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);

  const fetchProducts = (categoryId?: number) => {
    setLoading(true);

    let url = "https://api.escuelajs.co/api/v1/products";

    if (categoryId) {
      url = `${url}/?categoryId=${categoryId}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProducts();

    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((res) => res.json())
      .then((data: Category[]) => {
        setCategories(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const handleCategoryClick = (categoryId: number | null) => {
    setActiveCategory(categoryId);

    if (categoryId === null) {
      fetchProducts();
    } else {
      fetchProducts(categoryId);
    }
  };

  return (
    <main style={{ padding: "20px" }}>
      <h1>Products</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <button onClick={() => handleCategoryClick(null)}>
          All
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            style={{
              fontWeight: activeCategory === category.id ? "bold" : "normal",
              padding: "8px 14px",
              border: "1px solid #ddd",
              borderRadius: "6px",
              cursor: "pointer",
              background:
                activeCategory === category.id ? "#111" : "#fff",
              color:
                activeCategory === category.id ? "#fff" : "#000",
            }}
          >
            {category.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "300px",
            flexDirection: "column",
            gap: "15px",
          }}
        >
          <div
            style={{
              width: "50px",
              height: "50px",
              border: "5px solid #ddd",
              borderTop: "5px solid #111",
              borderRadius: "50%",
              animation: "spin 1s linear infinite",
            }}
          />

          <h3
            style={{
              fontWeight: "500",
              color: "#444",
            }}
          >
            Loading products...
          </h3>

          <style>
            {`
              @keyframes spin {
                0% {
                  transform: rotate(0deg);
                }

                100% {
                  transform: rotate(360deg);
                }
              }
            `}
          </style>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};

export default Home;