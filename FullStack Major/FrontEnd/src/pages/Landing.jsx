import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = () => {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-background">
                    <div className="cloud cloud-1"></div>
                    <div className="cloud cloud-2"></div>
                    <div className="cloud cloud-3"></div>
                </div>

                <div className="hero-content">
                    <div className="hero-icon">✈️</div>
                    <h1 className="hero-title">
                        Flight Manager
                        <span className="title-accent">.</span>
                    </h1>
                    <p className="hero-subtitle">
                        Your seamless journey to the skies starts here
                    </p>
                    <div className="hero-buttons">
                        <Link to="/login" className="btn btn-primary btn-lg">
                            Get Started
                        </Link>
                        <Link to="/signup" className="btn btn-outline btn-lg">
                            Sign Up Free
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="features-section container">
                <h2 className="section-title">Why Choose Flight Manager?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🎯</div>
                        <h3>Easy Booking</h3>
                        <p>Book your flights in just a few clicks with our intuitive interface</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">💼</div>
                        <h3>Admin Control</h3>
                        <p>Powerful dashboard for administrators to manage flights effortlessly</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🔒</div>
                        <h3>Secure & Safe</h3>
                        <p>Your data is protected with industry-standard encryption</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <h3>Real-time Updates</h3>
                        <p>Get instant notifications about your bookings and flight status</p>
                    </div>
                </div>
            </div>

            {/* How It Works Section */}
            <div className="how-it-works-section">
                <div className="container">
                    <h2 className="section-title">How It Works</h2>
                    <div className="steps-grid">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h3>Create Account</h3>
                            <p>Sign up in seconds with just your email</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <h3>Browse Flights</h3>
                            <p>Search and compare available flights</p>
                        </div>
                        <div className="step-arrow">→</div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <h3>Book & Fly</h3>
                            <p>Complete your booking and prepare for takeoff</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="cta-section">
                <div className="container">
                    <h2>Ready to Take Off?</h2>
                    <p>Join thousands of travelers managing their flights with ease</p>
                    <Link to="/signup" className="btn btn-primary btn-lg">
                        Start Your Journey
                    </Link>
                </div>
            </div>

            {/* Footer */}
            <footer className="landing-footer">
                <div className="container">
                    <p>&copy; 2026 Flight Manager. Built with ❤️ for travelers.</p>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
