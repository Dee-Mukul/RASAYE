import React from "react";
import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="footer-brand">
            RASAYE
          </Link>
          <p>
            The art of fragrance.
            <br />
            The essence of memories.
          </p>
        </div>
        <div>
          <h4>EXPLORE</h4>
          <Link to="/products">All fragrances</Link>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Get in touch</Link>
        </div>
        <div>
          <h4>THE DETAILS</h4>
          <a href="mailto:hello@rasaye.com">hello@rasaye.com</a>
          <span>Made with feeling, in India.</span>
        </div>
        <div className="footer-note">
          “A fragrance is a memory
          <br />
          you can wear.”
          <div className="footer-social">
              <h4>FOLLOW RASAYE</h4>
              <SocialLinks className="social-icons" />
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} RASAYE. All rights reserved.</span>
        <span>NOT JUST A FRAGRANCE, IT'S A FEELING.</span>
      </div>
    </footer>
  );
}
