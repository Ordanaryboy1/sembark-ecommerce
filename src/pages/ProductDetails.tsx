import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Product } from "../types/product";

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!id) return;

        fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
            .then((res) => res.json())
            .then((data: Product) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [id]);

    if (loading) {
        return <h3 style={{ padding: "20px" }}>Loading product...</h3>;
    }

    if (!product) {
        return <h3 style={{ padding: "20px" }}>Product not found</h3>;
    }

    return (
        <main style={{ padding: "20px" }}>
            <Link to="/">Back to Home</Link>

            <div style={{ marginTop: "20px" }}>
                <img
                    src={product.images?.[0]}
                    alt={product.title}
                    style={{
                        width: "320px",
                        maxWidth: "100%",
                        borderRadius: "8px",
                    }}
                />

                <h1>{product.title}</h1>

                <p>{product.description}</p>

                <h2>₹ {product.price}</h2>

                <button
                    onClick={() => addToCart(product)}
                    style={{
                        padding: "10px 16px",
                        cursor: "pointer",
                    }}
                >
                    Add to My Cart
                </button>
            </div>
        </main>
    );
};

export default ProductDetails;