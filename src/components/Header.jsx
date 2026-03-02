import { NavLink, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="app-header">
      <div className="logo-title">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h2 style={{ margin: 0 }}>Green Haven</h2>
        </Link>
      </div>

      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart</NavLink>
      </nav>

      <div className="cart-info">
        <Link to="/cart" style={{ textDecoration: 'none', color: 'inherit' }}>
          🛒<span className="cart-badge">{totalItems}</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;