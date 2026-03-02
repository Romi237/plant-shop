import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing">
      <div className="container">
        <h1 className="headline">Green Haven Plants</h1>
        <p className="sub">
          We bring nature to your doorstep. Quality houseplants for every space.
        </p>
        <div className="cta">
          <Link to="/products">
            <button className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '1.2rem' }}>Get Started</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;