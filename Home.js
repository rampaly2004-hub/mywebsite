import React from "react";
import "./Home.css";

function Home() {
  return (
    <section className="home">
      <div className="hero">
        <h1>Welcome to Volatus Aerospace</h1>
        <p>Innovating drone services, aerospace solutions, and training for the future.</p>
        <a href="/about" className="btn-primary">Learn More</a>
      </div>

      <div className="services">
        <h2>Our Divisions</h2>
        <div className="service-box">Drone Services (Placeholder)</div>
        <div className="service-box">Training Academy (Placeholder)</div>
        <div className="service-box">Aerospace Solutions (Placeholder)</div>
      </div>
    </section>
  );
}

export default Home;