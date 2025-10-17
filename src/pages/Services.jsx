import React from "react";
import "../css/Services.css";

export default function Services() {
   const steps = [
    {
      id: "01",
      title: "Consultation",
      desc: "Tell us about your gaming needs, budget, and performance goals.",
      time: "15-30 mins",
    },
    {
      id: "02",
      title: "Custom Design",
      desc: "Our experts design a system tailored specifically for your requirements.",
      time: "1-2 days",
    },
    {
      id: "03",
      title: "Build & Test",
      desc: "Professional assembly with rigorous testing and optimization.",
      time: "3-5 days",
    },
    {
      id: "04",
      title: "Delivery & Setup",
      desc: "Safe delivery with optional setup service and performance verification.",
      time: "1-2 days",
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

  return (
    <div className="services-page">
      {/* Navbar */}
      

      {/* Hero Section */}
      <section className="services-hero">
        <h1 className="services-gradient-text">Gaming Services</h1>
        <p>
          From custom builds to expert repairs, we provide complete gaming
          solutions designed <br />
          to maximize your performance
        </p>
      </section>

      {/* Services Section */}
      <section className="services-content">
        <a href="#" className="services-link-btn">⚡ Our Services</a>
        <h2 className="services-title">Complete Gaming Solutions</h2>
        <p className="services-description">
          From custom builds to expert repairs, we provide everything you need
          to dominate the competition
        </p>
          <div className="services-container">
      <div className="service-card">
        <div className="icon-box purple">
          <span role="img" aria-label="PC">💻</span>
        </div>
        <h3>Custom PC Builds</h3>
        <p>
          Tailored gaming rigs designed to match your performance needs and
          budget. From entry-level to extreme enthusiast builds.
        </p>
        <ul>
          <li>Free Consultation</li>
          <li>3-Year Warranty</li>
          <li>Performance Testing</li>
          <li>Cable Management</li>
        </ul>
        <a href="#" className="learn-btn purple-btn">Learn More</a>
      </div>

      <div className="service-card">
        <div className="icon-box teal">
          <span role="img" aria-label="tools">🔧</span>
        </div>
        <h3>Repair & Upgrades</h3>
        <p>
          Expert diagnostics and repairs for all gaming hardware. Keep your
          setup running at peak performance.
        </p>
        <ul>
          <li>24–48hr Turnaround</li>
          <li>Genuine Parts Only</li>
          <li>Free Diagnostics</li>
          <li>Data Recovery</li>
        </ul>
        <a href="#" className="learn-btn teal-btn">Learn More</a>
      </div>

      <div className="service-card">
        <div className="icon-box pink">
          <span role="img" aria-label="gaming">🎮</span>
        </div>
        <h3>Gaming Accessories</h3>
        <p>
          Premium peripherals from top brands. Keyboards, mice, headsets, and
          more to complete your setup.
        </p>
        <ul>
          <li>Brand Partnerships</li>
          <li>Price Matching</li>
          <li>Extended Warranties</li>
          <li>Expert Recommendations</li>
        </ul>
        <a href="#" className="learn-btn pink-btn">Learn More</a>
      </div>
    </div>
      </section>
     
   



    
    <section className="specialist-section">
      <h2 className="specialist-title">
        Additional <span>Specialist Services</span>
      </h2>

      <div className="specialist-cards">
        <div className="specialist-card">
          <div className="icon-box blue">
            <span>🖥️</span>
          </div>
          <h3>Display Calibration</h3>
          <p>Professional monitor tuning for optimal color accuracy</p>
        </div>

        <div className="specialist-card">
          <div className="icon-box purple">
            <span>🎧</span>
          </div>
          <h3>Audio Setup</h3>
          <p>Premium sound system configuration and optimization</p>
        </div>

        <div className="specialist-card">
          <div className="icon-box cyan">
            <span>⚡</span>
          </div>
          <h3>Performance Tuning</h3>
          <p>Overclocking and system optimization for maximum FPS</p>
        </div>
      </div>

      <div className="cta-container">
        <a href="#" className="cta-btn">Get Custom Quote ⭢</a>
      </div>
    </section>

    <section className="process-section">
      <a href="#" className="process-btn">⚡ Our Process</a>
      <h2 className="process-title">How We Build Your Dream Setup</h2>

      <div className="process-cards">
        {steps.map((step) => (
          <div className="process-card" key={step.id}>
            <div className="step-icon">{step.id}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
            <span className="time-badge">⏱ {step.time}</span>
          </div>
        ))}
      </div>
    </section>


    <section className="faq-section">
  <h2 className="faq-title">❓ Frequently Asked Questions</h2>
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

 




    </div>
  );
}


