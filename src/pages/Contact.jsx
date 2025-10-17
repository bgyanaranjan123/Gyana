import React from "react";
import "../css/contact.css";
import { FaPhoneAlt, FaMailBulk, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="contact-container">
      <div className="contact-header">
        <div>
          <h1>Contact Us</h1>
          <p>Your Satisfaction is our priority. Reach out for quick assistance.</p>
        </div>
      </div>

      <div className="contact-content">
        {/* Contact Info */}
        <section className="contact-info">
          <div className="info-grid">
            <div className="info-card">
              <FaPhoneAlt className="icon" />
              <p className="info-title">+82 543 6544</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>

            <div className="info-card">
              <FaMailBulk className="icon" />
              <p className="info-title">mail@grance.co</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>

            <div className="info-card">
              <FaMapMarkerAlt className="icon" />
              <p className="info-title">London Eye, UK</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section className="form-container-section">
          <div className="form-container">
            <h2>Form</h2>
            <h3>Get In Touch !!</h3>
            <p>
              At Computer Zone, we value your questions, feedback, and suggestions.
              Whether you’re looking for expert advice on the latest tech, need support
              for your devices, or want to explore our wide range of products and
              services, we’re here to help. Reach out to us anytime through the
              contact form below.
            </p>
          </div>
          <div className="contact-form">
            <form className="contact-form-section">
              <input type="email" placeholder="Email" required />
              <input type="text" placeholder="Phone" required />
              <input type="text" placeholder="Name" required />
              <textarea placeholder="Message" rows="5" required></textarea>
              <button type="submit">Submit Button</button>
            </form>
          </div>
        </section>

        {/* Map Section */}
        <section className="map">
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19834.281408254077!2d-0.12574!3d51.5033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900000001%3A0xf6ff2b3f4f1d7d54!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1694604600000!5m2!1sen!2suk"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </section>
      </div>
    </div>
  );
}
