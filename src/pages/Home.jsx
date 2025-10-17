import React from "react";
import "../css/Home.css";

const products = [
  {
    id: 1,
    title: "Gaming Monitor Setup",
    category: "Displays",
    price: 72499,
    oldPrice: 80999,
    rating: 4.9,
    reviews: 144,
    features: ["4K Resolution", "144Hz Refresh", "HDR Support"],
    badge: "Best Seller",
    badgeColor: "orange",
    img: "https://tse4.mm.bing.net/th/id/OIP.oqLEOdAN1oLuuhaCIoECDgHaFj?pid=Api&P=0&h=220",
  },
  {
    id: 2,
    title: "RGB Gaming Headset",
    category: "Audio",
    price: 4499,
    oldPrice: 6499,
    rating: 4.8,
    reviews: 122,
    features: ["7.1 Surround", "Noise Cancelling", "RGB Lighting"],
    badge: "New",
    badgeColor: "teal",
    img: "https://tse1.mm.bing.net/th/id/OIP.yDrjyNBRTTgBD5cK8Lu1iwHaHa?pid=Api&P=0&h=220",
  },
  {
    id: 3,
    title: "RTX 4090 Graphics Card",
    category: "Components",
    price: 12599,
    oldPrice: 17599,
    rating: 5,
    reviews: 95,
    features: ["24GB VRAM", "Ada Lovelace", "DLSS 3.0"],
    badge: "Premium",
    badgeColor: "purple",
    img: "https://tse2.mm.bing.net/th/id/OIP.H5MqYyxo7MsvD4ih-_sRrwHaEK?pid=Api&P=0&h=220",
  },
];

 const faqs = [
  {
    question: "How long does a custom build take?",
    answer: "Typically 3-7 business days depending on component availability and complexity. Rush orders available for an additional fee."
  },
  {
    question: "Do you offer warranties on custom builds?",
    answer: "Yes! All our builds come with comprehensive warranties ranging from 2–5 years depending on the package. We also provide lifetime technical support."
  },
  {
    question: "Can I upgrade my system later?",
    answer: "Absolutely! We design all our builds with future upgrades in mind. We'll even help you plan your upgrade path and handle the installation."
  },
  {
    question: "Do you build systems for content creation?",
    answer: "Yes! We build both gaming and content creation workstations. Our team can optimize your build for streaming, video editing, 3D rendering, and more."
  }
];



export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="tag">Next-Gen Gaming Solutions</span>
          <h1>
            Level Up <span>Your Setup</span>
          </h1>
          <p>
            Experience the ultimate gaming performance with our cutting-edge
            computers, premium accessories, and expert custom builds designed for
            champions.
          </p>

          <div className="hero-buttons">
            <a href="#" className="btn-primary">
              Shop Now →
            </a>
            <a href="#" className="btn-secondary">
              ▶ Watch Demo
            </a>
          </div>

          <div className="stats">
            <div>
              <h3>5000+</h3>
              <p>Happy Gamers</p>
            </div>
            <div>
              <h3>99.9%</h3>
              <p>Uptime</p>
            </div>
            <div>
              <h3>24/7</h3>
              <p>Support</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.-jRGd1V6oIogXtAtE15RnQHaEO?pid=Api&P=0&h=220"
            alt="Gaming PC"
          />
          <span className="badg">4K Ready</span>
          <span className="spec">RTX 4090 • 32GB RAM</span>
        </div>
      </section>

      {/* Choose Us Section */}
      <section className="choose-us">
        <h2 className="choose-title">Why Choose Computer Zone?</h2>

        <div className="choose-cards">
          <div className="choose-card">
            <div className="icon"></div>
            <h3>Custom Builds</h3>
            <p>Tailored gaming rigs designed for your specific needs and budget.</p>
          </div>

          <div className="choose-card">
            <div className="icon"></div>
            <h3>Expert Support</h3>
            <p>24/7 technical support from gaming hardware specialists.</p>
          </div>

          <div className="choose-card">
            <div className="icon"></div>
            <h3>Premium Quality</h3>
            <p>Only the highest quality components and accessories.</p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <div className="products-container">
        <h1 className="products-title">Game-Changing Gear</h1>
        <p className="products-subtitle">
          Discover our handpicked selection of premium gaming hardware designed
          to give you the competitive edge
        </p>

        <div className="products-grid">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <div className="product-image">
                {/* <span className={`badge ${item.badgeColor}`}>{item.badge}</span> */}
                <img src={item.img} alt={item.title} />
              </div>
              <div className="product-info">
                <span className="category">{item.category}</span>
                <h3>{item.title}</h3>

                <div className="features">
                  {item.features.map((f, i) => (
                    <span key={i} className="feature">
                      {f}
                    </span>
                  ))}
                </div>

                <div className="rating">
                  {"★".repeat(Math.floor(item.rating))}
                  {"☆".repeat(5 - Math.floor(item.rating))}
                  <span> ({item.rating})</span>
                </div>

                <div className="price">
                  <span className="current">${item.price}</span>
                  <span className="old">${item.oldPrice}</span>
                </div>

                <button className="cart-btn">🛒</button>
              </div>
            </div>
          ))}
        </div>
      </div>

            {/* Testimonials Section */}
      <section className="testimonials-container" id="testimonials">
        <div className="testimonials-header-tag">💬 Testimonials</div>
        <h2 className="testimonials-heading">Trusted by Champions</h2>
        <p className="testimonials-subheading">
          See what our community of gamers, streamers, and esports professionals have to say about their experience.
        </p>
        <div className="testimonials-grid">
          {[
            {
              name: "Alex Chen",
              role: "Pro Esports Player",
              quote:
                "Computer Zone built me the ultimate gaming rig. The performance is incredible – consistent 240+ FPS in all my competitive games. Their attention to detail and cable management is top-notch.",
              rating: 5,
              tag: "Valorant Pro",
              spec: "240+ FPS Performance",
              verified: true,
              avatar: "https://tse2.mm.bing.net/th/id/OIP.Zv6Gj8Lnhq4jy3rktcst1gHaKh?pid=Api&P=0&h=220",
            },
            {
              name: "Sarah Rodriguez",
              role: "Content Creator",
              quote:
                "Not only did they build an amazing streaming setup, but their support has been phenomenal. When I needed upgrades for 4K streaming, they handled everything seamlessly.",
              rating: 5,
              tag: "Twitch Streamer",
              spec: "4K Streaming Ready",
              verified: true,
              avatar: "https://tse1.mm.bing.net/th/id/OIP.ZEqz5hC-_oPIR137VDEEBAHaHa?pid=Api&P=0&h=220",
            }, {
              name: "Sarah Rodriguez",
              role: "Content Creator",
              quote:
                "Not only did they build an amazing streaming setup, but their support has been phenomenal. When I needed upgrades for 4K streaming, they handled everything seamlessly.",
              rating: 5,
              tag: "Twitch Streamer",
              spec: "4K Streaming Ready",
              verified: true,
              avatar: "https://tse4.mm.bing.net/th/id/OIP.Pe6h3XrAtasOfoWTbGEi8wHaIC?pid=Api&P=0&h=220",
            }, {
              name: "Sarah Rodriguez",
              role: "Content Creator",
              quote:
                "Not only did they build an amazing streaming setup, but their support has been phenomenal. When I needed upgrades for 4K streaming, they handled everything seamlessly.",
              rating: 5,
              tag: "Twitch Streamer",
              spec: "4K Streaming Ready",
              verified: true,
              avatar: "https://tse1.mm.bing.net/th/id/OIP.GkN02sR37nU4r0UemtPgKAHaHa?pid=Api&P=0&h=220",
            }, {
              name: "Sarah Rodriguez",
              role: "Content Creator",
              quote:
                "Not only did they build an amazing streaming setup, but their support has been phenomenal. When I needed upgrades for 4K streaming, they handled everything seamlessly.",
              rating: 5,
              tag: "Twitch Streamer",
              spec: "4K Streaming Ready",
              verified: true,
              avatar: "https://via.placeholder.com/50",
            },
            {
              name: "Alex Chen",
              role: "Pro Esports Player",
              quote:
                "Computer Zone built me the ultimate gaming rig. The performance is incredible – consistent 240+ FPS in all my competitive games. Their attention to detail and cable management is top-notch.",
              rating: 5,
              tag: "Valorant Pro",
              spec: "240+ FPS Performance",
              verified: true,
              avatar: "https://tse2.mm.bing.net/th/id/OIP.Zv6Gj8Lnhq4jy3rktcst1gHaKh?pid=Api&P=0&h=220",
            },
          ].map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-stars">{'★'.repeat(t.rating)}</div>
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-profile">
                <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
                <div> 
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                  {t.verified && <div className="testimonial-verified">✔ Verified Purchase</div>}
                </div>
              </div>
              <div className="testimonial-tags">
                <div className="testimonial-tag">{t.tag}</div>
                <div className="testimonial-spec">{t.spec}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="faq-section">
  <h2 className="faq-title"> Frequently Asked Questions</h2>
  <div className="faq-list">
    {faqs.map((faq, index) => (
      <details key={index} className="faq-item">
        <summary>
          <span className="faq-q-icon">🟣</span> {faq.question}
          <span className="faq-toggle-icon">+</span>
        </summary>
        <p>{faq.answer}</p>
      </details>
    ))}
  </div>
</section>




      <div className="section-community">
      {/* Stats */}
      <div className="community-stats">
        <div className="community-stat-box">
          <h3>5000+</h3>
          <p>Happy Gamers</p>
        </div>
        <div className="community-stat-box">
          <h3 style={{ color: "#e066ff" }}>4.9/5</h3>
          <p>Average Rating</p>
        </div>
        <div className="community-stat-box">
          <h3>99.9%</h3>
          <p>Satisfaction Rate</p>
        </div>
        <div className="community-stat-box">
          <h3 style={{ color: "#00bfff" }}>24/7</h3>
          <p>Expert Support</p>
        </div>
      </div>

      {/* Join Button */}
      <div className="community-join-btn-wrap">
        <button className="btn-gradient">Join Our Gaming Community</button>
      </div>

      {/* CTA Section */}
      <div className="section-level-up">
        <h2>
          Ready to <span>Level Up?</span>
        </h2>
        <p>
          Join thousands of satisfied gamers who’ve upgraded their setup with
          Computer Zone. Get your custom build quote today.
        </p>

        <div className="level-up-buttons">
          <button className="btn-gradient">Get Custom Quote →</button>
          <button className="btn-secondary">Browse Products →</button>
        </div>
      </div>
    </div>


      
    
    </div>
  );
}
