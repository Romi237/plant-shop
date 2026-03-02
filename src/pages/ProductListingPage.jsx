import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

const ProductListingPage = () => {
  const products = useSelector(state => state.products.items);

  // Get unique categories
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div className="container">
      <h2>Our Plants</h2>
      {categories.map(category => (
        <div key={category} style={{ marginBottom: '2rem' }}>
          <h3>{category}</h3>
          <div className="product-grid">
            {products.filter(p => p.category === category).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductListingPage;