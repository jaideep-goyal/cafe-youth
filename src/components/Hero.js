import React from "react";
import "./Hero.css";

const Hero = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge">✨ Welcome to</div>
        <h1 className="hero-title">
          CAFE <span className="highlight">YOUTH</span>
        </h1>
        <p className="hero-subtitle">Where Every Bite Tells a Story</p>
        <p className="hero-description">
          Experience the perfect blend of taste, ambiance, and youthful energy.
          From sizzling starters to refreshing beverages, we've got it all!
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={scrollToMenu}>
            Explore Menu
          </button>
          <button
            className="btn btn-secondary"
            onClick={() =>
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Find Us
          </button>
        </div>
      </div>
      <div className="hero-decoration">
        <div className="float-icon" style={{ top: "20%", left: "10%" }}>
          🍔
        </div>
        <div className="float-icon" style={{ top: "60%", left: "15%" }}>
          ☕
        </div>
        <div className="float-icon" style={{ top: "30%", right: "15%" }}>
          🍕
        </div>
        <div className="float-icon" style={{ top: "70%", right: "10%" }}>
          🍰
        </div>
      </div>
    </section>
  );
};

export default Hero;
