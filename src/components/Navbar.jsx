
import { Link, NavLink } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Solar<span>Store</span>
      </Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        <NavLink to="/cart" className="cart-link">
          Cart ({cartCount})
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
