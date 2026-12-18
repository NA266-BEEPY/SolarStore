
import { useState } from 'react';
import { useOutletContext, useNavigate } from 'react-router-dom';

function Checkout() {
    const { cart, cartTotal, clearCart } = useOutletContext();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setCustomer(previous => ({
            ...previous,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (cart.length === 0) {
            alert('Your cart is empty.');
            return;
        }

        console.log('Order details:', {
            customer,
            items: cart,
            total: cartTotal
        });

        clearCart();

        alert('Your order has been placed successfully!');
        navigate('/');
    }

    return (
        <div className="checkout-page">
            <h1>Checkout</h1>

            <h2>Order Summary</h2>

            {cart.map(item => (
                <div key={item.id}>
                    <h3>{item.name}</h3>
                    <p>Quantity: {item.quantity}</p>
                    <p>Price: Ksh {item.price.toLocaleString()}</p>
                    <p>
                        Subtotal: Ksh {(item.price * item.quantity).toLocaleString()}
                    </p>
                </div>
            ))}

            <h2>Total: Ksh {cartTotal.toLocaleString()}</h2>

            <h2>Customer Details</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={customer.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={customer.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={customer.phone}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="address"
                    placeholder="Delivery Address"
                    value={customer.address}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Place Order
                </button>
            </form>
        </div>
    );
}

export default Checkout;
