
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <header className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">T</span>
          <span>TokenWise</span>
        </a>

        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </nav>

        <a href="#features" className="nav-button">
          Get Started
        </a>
      </header>

      {/* Hero Section */}
      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">
              ✨ Make Every AI Token Count
            </span>

            <h1>
              Stop Overpaying
              <br />
              for <span>AI APIs.</span>
            </h1>

            <p>
              Analyze your AI workload, discover smarter model choices,
              and reduce your API costs without compromising quality.
            </p>

            <div className="hero-buttons">
              <a href="#features" className="primary-button">
                Explore TokenWise <span>→</span>
              </a>

              <a href="#how-it-works" className="secondary-button">
                How It Works
              </a>
            </div>

            <div className="hero-note">
              <span>✓</span> Free to use
              <span>✓</span> Smart cost analysis
              <span>✓</span> Quality focused
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <div>
                  <span className="visual-caption">MONTHLY AI SPEND</span>
                  <h2>$2,450</h2>
                </div>
                <span className="trend-badge">↓ 38%</span>
              </div>

              <div className="chart">
                <div className="chart-bar bar-one">
                  <span></span>
                </div>
                <div className="chart-bar bar-two">
                  <span></span>
                </div>
                <div className="chart-bar bar-three">
                  <span></span>
                </div>
                <div className="chart-bar bar-four">
                  <span></span>
                </div>
                <div className="chart-bar bar-five">
                  <span></span>
                </div>
                <div className="chart-bar bar-six">
                  <span></span>
                </div>
              </div>

              <div className="chart-labels">
                <span>Jan</span>
                <span>Feb</span>
                <span>Mar</span>
                <span>Apr</span>
                <span>May</span>
                <span>Jun</span>
              </div>

              <div className="saving-card">
                <div className="saving-icon">↗</div>
                <div>
                  <span>Potential monthly savings</span>
                  <h3>$931.00</h3>
                </div>
                <span className="saving-percent">38%</span>
              </div>

              <p className="demo-note">
                Illustrative preview — not a real analysis
              </p>
            </div>
            <div className="floating-badge">⚡ Smarter AI spending</div>
          </div>
        </section>

        {/* Features */}
        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">WHAT TOKENWISE DOES</span>
            <h2>Make AI costs easier to understand.</h2>
            <p>
              Everything you need to identify unnecessary AI spending
              and make smarter model choices.
            </p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon purple">⌕</div>
              <h3>Cost Analysis</h3>
              <p>
                Understand your current AI API spending using your
                workload and token usage.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon pink">⇄</div>
              <h3>Smart Model Selection</h3>
              <p>
                Discover suitable lower-cost models based on your
                task and quality requirements.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-icon blue">↗</div>
              <h3>Optimization Insights</h3>
              <p>
                Explore potential savings through model routing,
                prompt caching, and batch processing.
              </p>
            </article>
          </div>
        </section>

        {/* How it works */}
        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-label">SIMPLE PROCESS</span>
            <h2>Three steps to smarter AI spending.</h2>
          </div>

          <div className="steps-grid">
            <div className="step">
              <span className="step-number">01</span>
              <h3>Describe your workload</h3>
              <p>
                Enter your AI providers, models, token usage, and
                monthly request volume.
              </p>
            </div>

            <div className="step">
              <span className="step-number">02</span>
              <h3>Analyze your costs</h3>
              <p>
                TokenWise calculates your estimated current spending
                and identifies optimization opportunities.
              </p>
            </div>

            <div className="step">
              <span className="step-number">03</span>
              <h3>Discover savings</h3>
              <p>
                Compare alternatives and understand how much you
                could potentially save.
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="cta-section" id="about">
          <span className="section-label">SPEND SMARTER</span>
          <h2>Your AI budget deserves a better strategy.</h2>
          <p>
            Make informed decisions about your AI infrastructure
            with clear, practical cost insights.
          </p>
          <a href="#features" className="primary-button">
            Discover TokenWise →
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#" className="logo">
          <span className="logo-icon">T</span>
          <span>TokenWise</span>
        </a>
        <p>Understand your AI costs. Optimize your AI future.</p>
        <span>© 2026 TokenWise. Built with purpose.</span>
      </footer>
    </div>
  );
}

export default App;
