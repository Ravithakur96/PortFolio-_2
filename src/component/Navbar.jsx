import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom"; // 👈 import Link

function NavScrollExample() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand as={Link} to="">Ravi Kumar</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" style={{ maxHeight: "100px" }} navbarScroll>
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link> {/* 👈 Correct */}
            <NavDropdown title="Services" id="navbarScrollingDropdown">
              <NavDropdown.Item as={Link} to="/services/web">Web Developer</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/services/data">Data Analyst</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="https://github.com/">Github</NavDropdown.Item>
            </NavDropdown>
              <Nav.Link as={Link} to="https://app.netlify.com/projects/cool-taffy-52fbde/overview">PortFolio</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;
