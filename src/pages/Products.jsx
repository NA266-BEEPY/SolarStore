
import Product from '../components/Product';
import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import './Products.css';

function Products() {
    const { addToCart } = useOutletContext();

    const [products, setProducts] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch(
                    'https://solarstore.onrender.com/api/products'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch products');
                }

                const data = await response.json();

                console.log('Products received:', data);
                console.log(
                    'Product categories:',
                    data.map(product => product.category)
                );

                setProducts(data);
            } catch (err) {
                console.error('Fetch error:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    const filteredProducts = products.filter(product => {
        if (selectedCategory === 'All') {
            return true;
        }

        return (
            product.category?.trim().toLowerCase() ===
            selectedCategory.toLowerCase()
        );
    });

    function handleCategoryChange(category) {
        console.log('Button clicked:', category);
        setSelectedCategory(category);
    }

    if (loading) {
        return <p>Loading products...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="products-page">
            <h1>Our Solar Products</h1>

            <p>Explore our range of solar energy products.</p>

            <div className="category-buttons">
                {['All', 'Panels', 'Batteries', 'Inverters'].map(category => (
                    <button
                        key={category}
                        type="button"
                        onClick={() => handleCategoryChange(category)}
                        className={
                            selectedCategory === category ? 'active' : ''
                        }
                    >
                        {category === 'All' ? 'All Products' : category}
                    </button>
                ))}
            </div>

            <p>
                Selected category: {selectedCategory} |
                Products displayed: {filteredProducts.length}
            </p>

            <div className="products-container">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <Product
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            image={product.image}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))
                ) : (
                    <p>No products found in this category.</p>
                )}
            </div>
        </div>
    );
}

export default Products;
