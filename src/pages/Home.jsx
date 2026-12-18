
import Product from '../components/Product';
import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';

function Home() {
    const { products, addToCart, loading, error } =
        useOutletContext();

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategory === 'All' ||
            product.category?.toLowerCase() === selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return <p>Loading products...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="home-page">
            <main>
                <h1>Power Your Home With Solar Energy</h1>

                <p>
                    Affordable and reliable solar solutions for everyone.
                </p>

                <input
                    type="text"
                    placeholder="Search solar products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <div className="category-buttons">
                    <button onClick={() => setSelectedCategory('All')}>
                        All Products
                    </button>

                    <button onClick={() => setSelectedCategory('panels')}>
                        Panels
                    </button>

                    <button onClick={() => setSelectedCategory('batteries')}>
                        Batteries
                    </button>

                    <button onClick={() => setSelectedCategory('inverters')}>
                        Inverters
                    </button>
                </div>

                <h2>Our Solar Products</h2>

                <div className="products-container">
                    {filteredProducts.map(product => (
                        <Product
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            image={product.image}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <p>No products found. Try another search.</p>
                )}
            </main>
        </div>
    );
}

export default Home;
