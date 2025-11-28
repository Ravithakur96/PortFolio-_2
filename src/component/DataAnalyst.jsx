import React from "react";
import { Card, Row, Col } from "react-bootstrap";

export default function DataAnalyst() {
  return (
    <div className="container my-5">
      <h1 className="text-center mb-4 text-success">Data Analyst</h1>
      <p className="text-muted text-center mb-5">
        I analyze, visualize, and interpret data to extract meaningful insights and help in decision making.
      </p>

      <Row className="g-4">
        {/* Data Analysis */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title className="text-success">Data Analysis</Card.Title>
              <Card.Text>
                <ul className="list-unstyled">
                  <li>Exploratory Data Analysis (EDA)</li>
                  <li>Data Cleaning & Transformation</li>
                  <li>Statistical Analysis</li>
                  <li>Business Intelligence</li>
                </ul>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Tools & Libraries */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title className="text-primary">Tools & Libraries</Card.Title>
              <Card.Text>
                <ul className="list-unstyled">
                  <li>Python (Pandas, NumPy)</li>
                  <li>Matplotlib, Seaborn</li>
                  <li>SQL (MySQL, PostgreSQL)</li>
                  <li>Excel, Power BI</li>
                </ul>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Data Visualization */}
        <Col md={6} lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title className="text-warning">Data Visualization</Card.Title>
              <Card.Text>
                <ul className="list-unstyled">
                  <li>Interactive Dashboards</li>
                  <li>Charts & Graphs</li>
                  <li>Trend Analysis</li>
                  <li>Reports & Presentations</li>
                </ul>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
