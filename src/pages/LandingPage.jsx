import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div style={{
      backgroundImage: 'url("/images/landing-bg.jpg")',
      backgroundSize: 'cover',
      height: 'calc(100vh - 60px)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h1>Green Haven Plants</h1>
        <p style={{ maxWidth: '600px', margin: '0 auto' }}>
          We bring nature to your doorstep. Quality houseplants for every space.
        </p>
        <Link to="/products">
          <button className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '1.2rem', marginTop: '1rem' }}>Get Started</button>
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;