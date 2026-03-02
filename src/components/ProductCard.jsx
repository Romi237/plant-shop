import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const isInCart = cartItems.some(item => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  return (
    <div className="product-card">
      <img className="product-img" src={product.thumbnail} alt={product.name} />
      <div style={{ flex: 1 }}>
        <h3 style={{ margin: '0.25rem 0' }}>{product.name}</h3>
        <p style={{ margin: 0, color: '#2d3748', fontWeight: 600 }}>${product.price}</p>
      </div>
      <div>
        <button className={`btn ${isInCart ? '' : 'btn-primary'}`} onClick={handleAddToCart} disabled={isInCart}>
          {isInCart ? 'Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;