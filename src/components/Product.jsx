
import { Link } from 'react-router-dom';
import './Product.css';

function Product({ id, name, price, image, onAddToCart }) {
    return (
        <div className="product">
           <img
    src={image}
    alt={name}
    style={{
        width: "100%",
        height: "170px",
        objectFit: "contain",
        display: "block"
    }}
/>
            <h2>
                <Link to={`/product/${id}`}>
                    {name}
                </Link>
            </h2>

            <p>Price: Ksh {price}</p>

            <button onClick={onAddToCart}>
                Add to Cart
            </button>
        </div>
    );
}

export default Product;
