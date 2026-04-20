import { ArrowRight, Zap, Shield, Smartphone } from 'lucide-react';
import './Homepage.css';

const Homepage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-content">
          <div className="badge">New v2.0 is out</div>
          <h1>Build your next idea <span className="text-gradient">faster than ever</span></h1>
          <p>
            The all-in-one platform to manage your projects, collaborate with your 
            team, and ship products in record time.
          </p>
          <div className="hero-btns">
            <button className="btn-primary">
              Get Started Free <ArrowRight size={18} />
            </button>
            <button className="btn-secondary">View Demo</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            {/* You can replace this div with an actual <img> tag */}
            <div className="floating-card">
              <Zap color="#6366f1" fill="#6366f1" size={32} />
              <span>Performance Optimized</span>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon"><Zap size={24} /></div>
          <h3>Lightning Fast</h3>
          <p>Built with the latest technologies to ensure sub-second load times.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><Shield size={24} /></div>
          <h3>Secure by Default</h3>
          <p>Enterprise-grade security to keep your sensitive data protected.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon"><Smartphone size={24} /></div>
          <h3>Fully Responsive</h3>
          <p>Looks great on any device, from mobile phones to 4K monitors.</p>
        </div>
      </section>
    </div>
  );
};

export default Homepage;