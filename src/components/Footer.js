import React from 'react';
import '../styles/footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <p>&copy; 2026 My Website. All rights reserved.</p>
                <div className="social-links">
                    <a href="#facebook">Facebook</a>
                    <a href="#twitter">Twitter</a>
                    <a href="#linkedin">LinkedIn</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
