import React from 'react';
import './Footer.css'; // optional external styles

const Footer = () => {
  return (
    <footer className="footer">
      {/* Newsletter Section */}
      <div className="newsletter">
        <div className="newsletter-content">
          <h2>Level Up Your <span className="highlight">Inbox</span></h2>
          <p>
            Get exclusive deals, gaming tips, and be the first to know about new arrivals and sales.
          </p>
        </div>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe →</button>
        </div>
      </div>

      {/* <hr /> */}

      {/* Footer Content */}
      <div className="footer-main">
        {/* Company Info */}
        <div className="footer-section company">
          <h3><span className="logo-icon">⚡</span> Computer Zone</h3>
          <p>
            Your ultimate destination for premium gaming hardware and custom PC builds.
            Elevate your gaming experience with cutting-edge technology.
          </p>
          <p>📞 +1 (555) 123-GAME</p>
          <p>📧 support@computerzone.com</p>
          <p>📍 123 Gaming St, Tech City, TC 12345</p>
        </div>

        {/* Products */}
        <div className="footer-section">
          <h4>Products</h4>
          <ul>
            <li>Gaming PCs</li>
            <li>Custom Builds</li>
            <li>Peripherals</li>
            <li>Components</li>
            <li>Accessories</li>
            <li>Support</li>
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li>Contact Us</li>
            <li>Warranty</li>
            <li>Returns</li>
            <li>Shipping</li>
            {/* <li>FAQ</li> */}
            <li>Live Chat</li>
            
          </ul>
        </div>

        {/* Community */}
        <div className="footer-section community">
          <h3>Join Our Community</h3>
          <p>Connect with fellow gamers and stay updated on the latest gaming trends.</p>
          <div className="social-icons">
            <button>💬</button>
            <button>🎮</button>
            <button>📺</button>
            <button>📷</button>
            <button>🐦</button>
            <button>📘</button>
          </div>
          {/* <div className="support-status">
            <span className="online-dot">●</span> Support Online<br />
            <small>Average response time: 2 minutes</small>
          </div> */}
        </div>
      </div>
        <div className='bottom-footer'>
            <p>Copy rights by @PixiZip Solution </p>
        </div>
    </footer>
  );
};

export default Footer;
