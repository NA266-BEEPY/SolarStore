
import { useOutletContext, Link, useNavigate } from 'react-router-dom';

function Cart() {
    const {
        cart,
        removeFromCart,
        updateQuantity,
        cartTotal
    } = useOutletContext();

    const navigate = useNavigate();

    function increaseQuantity(id, quantity) {
        updateQuantity(id, quantity + 1);
    }

    function decreaseQuantity(id, quantity) {
        if (quantity > 1) {
            updateQuantity(id, quantity - 1);
        }
    }

    return (
        <div className="cart-page">
            <h1>Your Shopping Cart</h1>

            {cart.length === 0 ? (
                <div>
                    <p>Your cart is empty.</p>
                    <Link to="/products">Continue Shopping</Link>
                </div>
            ) : (
                <>
                    {cart.map(item => (
                        <div className="cart-item" key={item.id}>
                            <img
                                src={item.image}
                                alt={item.name}
                                width="100"
                            />

                            <h2>{item.name}</h2>

                            <p>
                                Price: Ksh {item.price.toLocaleString()}
                            </p>

                            <p>Quantity: {item.quantity}</p>

                            <button
                                onClick={() =>
                                    decreaseQuantity(item.id, item.quantity)
                                }
                            >
                                -
                            </button>

                            <button
                                onClick={() =>
                                    increaseQuantity(item.id, item.quantity)
                                }
                            >
                                +
                            </button>

                            <button
                                onClick={() => removeFromCart(item.id)}
                            >
                                Remove
                            </button>

                            <p>
                                Subtotal: Ksh {
                                    (item.price * item.quantity).toLocaleString()
                                }
                            </p>
                        </div>
                    ))}

                    <h2>
                        Total: Ksh {cartTotal.toLocaleString()}
                    </h2>

                    <button onClick={() => navigate('/checkout')}>
                        Proceed to Checkout
                    </button>
                </>
            )}
        </div>
    );
}

export default Cart;
