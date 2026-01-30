import React from 'react';
import '../styles/hero.css';

function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <h1>Welcome to My Website</h1>
                <p>Build amazing things with React</p>
                <button className="cta-button">Get Started</button>
            </div>
        </section>
    );
}

export default Hero;
