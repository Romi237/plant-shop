import { useDispatch } from 'react-redux';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../store/cartSlice';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.name} />
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: 0 }}>{item.name}</h4>
        <p style={{ margin: 0, color: '#4a5568' }}>Unit: ${item.price}</p>
      </div>

      <div className="qty-controls" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button className="btn btn-secondary" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
        <span>{item.quantity}</span>
        <button className="btn btn-secondary" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
      </div>

      <div style={{ width: 110, textAlign: 'right' }}>
        <p style={{ margin: 0 }}>Subtotal</p>
        <strong>${(item.price * item.quantity).toFixed(2)}</strong>
      </div>

      <div>
        <button className="btn" onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
      </div>
    </div>
  );
};

export default CartItem;