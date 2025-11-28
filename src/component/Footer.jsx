import React, { useState } from "react";
import { Container, Row, Col, Button, Alert } from "react-bootstrap";
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiInstagram, FiYoutube } from "react-icons/fi";
import { RiHeartFill } from "react-icons/ri";
// import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, variant: "success", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic email validation
    if (!email.includes("@") || !email.includes(".")) {
      setAlert({
        show: true,
        variant: "danger",
        message: "Please enter a valid email address"
      });
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch("https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: {
          "Content-Type": "application/json"
        }
      });
      
      const result = await response.json();
      
      if (result.result === "success") {
        setAlert({
          show: true,
          variant: "success",
          message: "Thank you for subscribing!"
        });
        setEmail("");
      } else {
        throw new Error("Failed to submit");
      }
    } catch (error) {
      setAlert({
        show: true,
        variant: "danger",
        message: "Something went wrong. Please try again later."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="footer-container">
      {/* Main Footer Area */}
      <Container className="py-5">
        <Row className="g-4">
          {/* Brand Column */}
          <Col lg={4} className="pe-lg-5">
            <div className="footer-brand">
              <h2 className="text-gradient">Ravi Thakur</h2>
              <p className="mt-3">
                Creating digital experiences that matter. Let's build something amazing together.
              </p>
              <Button 
                variant="outline-light" 
                size="sm" 
                className="mt-2 d-inline-flex align-items-center"
                href="mailto:your.email@example.com"
              >
                <FiMail className="me-2" /> Say Hello
              </Button>
            </div>
          </Col>

          {/* Links Column */}
          <Col md={6} lg={4}>
            <Row>
              <Col sm={6}>
                <h5 className="footer-heading">Explore</h5>
                <ul className="footer-links">
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#projects">Projects</a></li>
                  <li><a href="#skills">Skills</a></li>
                </ul>
              </Col>
              <Col sm={6}>
                <h5 className="footer-heading">Resources</h5>
                <ul className="footer-links">
                  <li><a href="#blog">Blog</a></li>
                  <li><a href="#tutorials">Tutorials</a></li>
                  <li><a href="#designs">Designs</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </Col>
            </Row>
          </Col>

          {/* Newsletter Column */}
          <Col md={6} lg={4}>
            <h5 className="footer-heading">Stay Updated</h5>
            <p>Get my latest projects and articles directly to your inbox</p>
            
            {alert.show && (
              <Alert variant={alert.variant} onClose={() => setAlert({ ...alert, show: false })} dismissible>
                {alert.message}
              </Alert>
            )}
            
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address" 
                className="form-control mb-2" 
                required
              />
              <Button 
                variant="primary" 
                className="w-100" 
                type="submit"
                disabled={loading}
              >
                {loading ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </Col>
        </Row>

        {/* Social Links */}
        <Row className="mt-5">
          <Col>
            <div className="social-links">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
                <FiGithub />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer">
                <FiLinkedin />
              </a>
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer">
                <FiTwitter />
              </a>
              <a href="https://instagram.com/yourusername" target="_blank" rel="noopener noreferrer">
                <FiInstagram />
              </a>
              <a href="https://youtube.com/yourchannel" target="_blank" rel="noopener noreferrer">
                <FiYoutube />
              </a>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Copyright Section */}
      <div className="copyright-area">
        <Container>
          <Row>
            <Col>
              <p className="mb-0">
                © {currentYear} Made with <RiHeartFill className="text-danger" /> by Ravi Thakur
              </p>
            </Col>
            <Col className="text-end">
              <p className="mb-0">
                <a href="#privacy" className="text-muted me-3">Privacy Policy</a>
                <a href="#terms" className="text-muted">Terms of Service</a>
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    </footer>
  );
};

export default Footer;