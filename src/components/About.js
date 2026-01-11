import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="section-badge">✨ Our Story</div>
          <h2 className="section-title">
            Welcome to <span>Cafe Youth</span>
          </h2>
          <p className="about-text">
            At Cafe Youth, we believe food is more than just sustenance—it's an
            experience, a celebration, and a way to connect with friends and
            family. Our menu is carefully crafted to bring you the perfect
            fusion of flavors, from authentic Asian cuisine to classic comfort
            food.
          </p>
          <p className="about-text">
            Whether you're craving spicy momos, aromatic noodles, refreshing
            cold coffee, or indulgent shakes, we've got something for every mood
            and every palate. Come hungry, leave happy!
          </p>
          <div className="about-features">
            <div className="feature">
              <div className="feature-icon">🍽️</div>
              <h3>Fresh Ingredients</h3>
              <p>Quality you can taste in every bite</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h3>Quick Service</h3>
              <p>Fast preparation without compromising quality</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💰</div>
              <h3>Great Value</h3>
              <p>Delicious food at affordable prices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
