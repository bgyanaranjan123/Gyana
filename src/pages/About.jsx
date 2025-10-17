
import React from "react";
import "../css/about.css";
import { FaUsers, FaClock, FaAward, FaHeart, FaBolt, FaShieldAlt } from "react-icons/fa";


export default function About() {
    const teamMembers = [
        {
            name: "Alex Chen",
            role: "Founder & Lead Builder",
            image: "/photos/team1.jpg", // replace with your image path
            description:
                "Former esports pro turned hardware expert. 10+ years building championship-winning rigs.",
            specialties: ["Custom Builds", "Overclocking", "Performance Tuning"],
        },
        {
            name: "Sarah Rodriguez",
            role: "Hardware Specialist",
            image: "/photos/team2.jpg",
            description:
                "Expert in cutting-edge components and cooling solutions. Master of RGB ecosystems.",
            specialties: ["Component Selection", "Liquid Cooling", "RGB Design"],
        },
        {
            name: "Marcus Johnson",
            role: "Customer Experience Lead",
            image: "/photos/team3.jpg",
            description:
                "Dedicated to ensuring every customer gets their dream setup with exceptional service.",
            specialties: ["Customer Support", "Technical Training", "Quality Assurance"],
        },
    ];
    return (
        <div className="about-page">
            <section className="about-section">
                <h2 className="about-title">
                    About <span>Computer Zone</span>
                </h2>
                <p className="about-text">
                    We're more than just a computer store—we're gaming enthusiasts dedicated to
                    building the ultimate gaming experiences
                </p>
            </section>
            <section className="story-section">
                <div className="story-container">
                    {/* Left Content */}
                    <div className="story-left">
                        <span className="story-badge">⚡ Our Story</span>
                        <h2 className="story-title">Built by Gamers, For Gamers</h2>
                        <p>
                            Computer Zone started in 2016 when our founder, Alex Chen, was
                            frustrated with off-the-shelf gaming PCs that couldn't deliver the
                            performance needed for competitive esports. As a professional
                            gamer, Alex knew exactly what was needed to achieve peak
                            performance.
                        </p>
                        <p>
                            What began as building custom rigs for fellow esports athletes
                            quickly evolved into a full-service gaming hardware company. We've
                            since helped over 5,000 gamers achieve their dream setups, from
                            casual players to world championship teams.
                        </p>
                        <p>
                            Today, Computer Zone is recognized as the premier destination for
                            high-performance gaming systems, combining cutting-edge technology
                            with the deep gaming expertise that only comes from being gamers
                            ourselves.
                        </p>
                    </div>

                    {/* Right Stats */}
                    <div className="story-right">
                        <div className="stat-card">
                            <FaUsers className="stat-icon" />
                            <h3>5000+</h3>
                            <p>Happy Gamers</p>
                        </div>
                        <div className="stat-card">
                            <FaClock className="stat-icon" />
                            <h3>8+</h3>
                            <p>Years Experience</p>
                        </div>
                        <div className="stat-card">
                            <FaAward className="stat-icon" />
                            <h3>50+</h3>
                            <p>Awards Won</p>
                        </div>
                        <div className="stat-card">
                            <FaHeart className="stat-icon" />
                            <h3>99.9%</h3>
                            <p>Customer Satisfaction</p>
                        </div>
                    </div>
                </div>
                <div className="values-section">
                    <h2 className="values-title">Our Values</h2>
                    <p className="values-subtitle">
                        The principles that guide everything we do at Computer Zone
                    </p>

                    <div className="values-grid">
                        <div className="value-card">
                            <FaBolt className="value-icon" />
                            <h3>Performance First</h3>
                            <p>
                                Every component choice is made with maximum gaming performance in
                                mind. No compromises.
                            </p>
                        </div>
                        <div className="value-card">
                            <FaShieldAlt className="value-icon" />
                            <h3>Quality Guaranteed</h3>
                            <p>
                                We use only premium components and provide comprehensive
                                warranties on all our work.
                            </p>
                        </div>
                        <div className="value-card">
                            <FaUsers className="value-icon" />
                            <h3>Community Driven</h3>
                            <p>
                                Built by gamers, for gamers. We understand what matters most to
                                the gaming community.
                            </p>
                        </div>
                        <div className="value-card">
                            <FaHeart className="value-icon" />
                            <h3>Passion for Gaming</h3>
                            <p>
                                Gaming isn't just our business—it's our passion. We're as invested
                                in your success as you are.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="team-section">
                    <h2 className="team-title">Meet Our Team</h2>
                    <p className="team-subtitle">
                        The gaming experts behind every Computer Zone build
                    </p>

                    <div className="team-grid">
                        {teamMembers.map((member, index) => (
                            <div className="team-card" key={index}>
                                <img src={member.image} alt={member.name} className="team-image" />
                                <h3 className="team-name">{member.name}</h3>
                                <p className="team-role">{member.role}</p>
                                <p className="team-description">{member.description}</p>
                                <h4 className="team-specialties-title">Specialties:</h4>
                                <div className="specialties-list">
                                    {member.specialties.map((spec, i) => (
                                        <span className="specialty-badge" key={i}>
                                            {spec}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="mission-section">
                <h2 className="mission-title">Our Mission</h2>
                <p className="mission-text">
                    "To empower every gamer with the ultimate hardware experience. We believe that the right setup can unlock potential,
                    enhance performance, and transform gaming from a hobby into a way of life. At Computer Zone, we're not just building
                    computers—we're building dreams."
                </p>
                <p className="mission-author">— Alex Chen, Founder</p>
            </section>

        </div>



    );
}
