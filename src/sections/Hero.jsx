import { Container, Row, Col, Button } from "react-bootstrap";
import profileImage from "../assets/PHOTO.jpg";

function Hero() {
  return (
    <section id="home" className="d-flex align-items-center min-vh-100">
      <Container>
        <Row className="align-items-center">

          {/* LEFT SIDE */}
          <Col xs={12} md={6} className="text-center text-md-start">

            <h1 className="fw-bold display-4 mb-4">
              Crafting <span className="green-text">Dark Magic</span>
              <br /> Web Experiences
            </h1>

            <p className="fs-5 text-secondary mb-4">
              I design and develop high-performance full stack
              applications with modern UI, smooth UX,
              and scalable backend systems.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-md-start">

              <Button className="green-btn" href="#projects">
                View Projects
              </Button>

              <Button variant="outline-light" href="#contact">
                Contact Me
              </Button>

            </div>

          </Col>


          {/* RIGHT SIDE IMAGE */}
          <Col xs={12} md={6} className="text-center mt-5 mt-md-0">

            <img
              src={profileImage}
              alt="Mansi Raju Shinde"
              className="img-fluid hero-image"
            />

          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Hero;