import React from 'react'
import './Footer.css'

const Portfolio = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>Ankit Adhikari</h2>
            <p>Frontend developer from Itahari, Nepal. I build clean, modern user interfaces with React, HTML, CSS and JavaScript.</p>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Services</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li>Web Design</li>
              <li>UI Development</li>
              <li>Responsive Layouts</li>
              <li>Performance</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact</h3>
            <ul>
              <li>email@example.com</li>
              <li>+977 98XXXXXXXX</li>
              <li>Itahari, Nepal</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Ankit Adhikari. Crafted with React and a passion for great UI.</p>
        </div>
      </div>
    </footer>
  )
}

export default Portfolio