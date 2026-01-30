import React from 'react';
import '../styles/about.css';

function About() {
    return (
        <section id="about" className="about">
            <div className="container">
                <h2>About Us</h2>
                <p>We create beautiful and functional websites using modern technologies like React.</p>
                <div className="features">
                    <div className="feature-card">
                        <h3>Fast</h3>
                        <p>Lightning quick performance</p>
                    </div>
                    <div className="feature-card">
                        <h3>Responsive</h3>
                        <p>Works on all devices</p>
                    </div>
                    <div className="feature-card">
                        <h3>Modern</h3>
                        <p>Latest web technologies</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
