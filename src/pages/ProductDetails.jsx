
import { useParams, useOutletContext } from 'react-router-dom';
import { useState, useEffect } from 'react';

function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useOutletContext();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProduct() {
            try {
                const response = await fetch("https://solarstore.onrender.com/api/products");

                if (!response.ok) {
                    throw new Error("Failed to fetch product");
                }

                const data = await response.json();

                const selectedProduct = data.find(
                    item => item.id === Number(id)
                );

                setProduct(selectedProduct);

            } catch (error) {
                console.error("Error fetching product:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    if (loading) {
        return <p>Loading product...</p>;
    }

    if (!product) {
        return <h2>Product not found</h2>;
    }

    return (
        <div>
            <h1>{product.name}</h1>

            <img
                src={product.image}
                alt={product.name}
                width="250"
            />

            <h2>Ksh {product.price.toLocaleString()}</h2>

            <p>{product.description}</p>

            <button onClick={() => addToCart(product)}>
                Add to Cart
            </button>
        </div>
    );
}

export default ProductDetails;
