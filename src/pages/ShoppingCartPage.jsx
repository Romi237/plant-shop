import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import CartItem from '../components/CardItem';

const ShoppingCartPage = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

  const handleCheckout = () => {
    alert('Coming Soon!');
  };

  return (
    <div className="container">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Continue shopping</Link></p>
      ) : (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1rem 0' }}>
            <div>
              <p style={{ margin: 0 }}>Total items: <strong>{totalItems}</strong></p>
              <p style={{ margin: 0 }}>Total cost: <strong>${totalCost}</strong></p>
            </div>
            <div>
              <button className="btn btn-primary" onClick={handleCheckout} style={{ marginRight: '0.5rem' }}>Checkout</button>
              <Link to="/products"><button className="btn">Continue Shopping</button></Link>
            </div>
          </div>

          <div>
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ShoppingCartPage;