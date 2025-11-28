import React from "react";
import Image from "../assets/Ravi.jpg"
import { Button, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../App.css';

export default function Home() {
  return (
    <div className="container my-5">
      {/* Hero Section */}
      <Row className="align-items-center mb-5">
        <Col md={6} className="text-center text-md-start">
          <h1 className="display-4 fw-bold">Hi, I'm <span className="text-primary">Ravi Thakur</span></h1>
          <h3 className="text-muted">Web Developer & Data Analyst</h3>
          <p className="mt-3 text-secondary">
            I build modern web applications and analyze data to extract meaningful insights.  
            Currently pursuing <strong>BCA</strong>, I am passionate about coding, problem-solving, and learning new technologies.
          </p>
          <div className="mt-4">
            <Button variant="primary" size="lg" className="me-3" ><a  href="https://app.netlify.com/projects/cool-taffy-52fbde/overview">View Portfolio</a></Button>
            <Button variant="outline-success" size="lg" as={Link} to="/contact">
              Contact Me
            </Button>
          </div>
        </Col>

        <Col md={6} className="text-center">
          {/* Replace with your image */}
          <img
            src={Image}
            alt="Profile"
            className="img-fluid rounded-circle shadow"
            style={{ maxWidth: "300px" , maxHeight: "300px"}}
          />
        </Col>
      </Row>

      {/* Skills Summary */}
      <h2 className="text-center mb-4">What I Do</h2>
      <Row className="g-4">
        <Col md={4}>
          <Card className="shadow-sm border-0 h-100 text-center">
            <Card.Body>
              <Card.Title className="text-primary">Web Development</Card.Title>
              <Card.Text>
                Building responsive websites using React, Bootstrap, Node.js, and databases.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm border-0 h-100 text-center">
            <Card.Body>
              <Card.Title className="text-success">Data Analysis</Card.Title>
              <Card.Text>
                Analyzing data with Python, SQL, Excel, and Power BI to find insights and trends.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="shadow-sm border-0 h-100 text-center">
            <Card.Body>
              <Card.Title className="text-warning">Problem Solving</Card.Title>
              <Card.Text>
                Solving coding challenges and designing efficient solutions for real-world problems.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}