import React from "react";
import { Card, Row, Col } from "react-bootstrap";

export default function WebDeveloper() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4 text-primary">Web Developer</h1>
      <p className="text-muted text-center mb-5">
        I specialize in creating modern, responsive, and user-friendly websites using the latest web technologies.
      </p>

      <Row className="g-4">
        {/* Frontend */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title className="text-primary">Frontend</Card.Title>
              <Card.Text>
                <ul className="list-unstyled">
                  <li>HTML5, CSS3, JavaScript</li>
                  <li>React.js</li>
                  <li>Bootstrap</li>
                  <li>Responsive Design</li>
                </ul>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Backend */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title className="text-success">Backend</Card.Title>
              <Card.Text>
                <ul className="list-unstyled">
                  <li>Node.js, Express.js</li>
                  <li>RESTful APIs</li>
                  <li>Authentication & Security</li>
                  <li>Performance Optimization</li>
                </ul>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Databases */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title className="text-warning">Databases</Card.Title>
              <Card.Text>
                <ul className="list-unstyled">
                  <li>MySQL, PostgreSQL</li>
                  <li>MongoDB</li>
                  <li>SQL Queries & Optimization</li>
                  <li>Data Modeling</li>
                </ul>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
