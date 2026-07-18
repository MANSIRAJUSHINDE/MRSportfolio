import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub
} from "react-icons/fa";

function Contact() {
  const contactInfo = [
    {
      title: "Email",
      value: "mansishinde087@gmail.com",
      link: "mailto:mansishinde087@gmail.com",
      icon: <FaEnvelope />
    },
    {
      title: "Phone",
      value: "+91 7774097542",
      link: "tel:+917774097542",
      icon: <FaPhone />
    },
    {
      title: "Location",
      value: "Pune, Maharashtra, India",
      link: "#",
      icon: <FaMapMarkerAlt />
    },
    {
      title: "LinkedIn",
      value: "Mansi Shinde",
      link: "https://linkedin.com/in/mansi-shinde-1a8b382b5",
      icon: <FaLinkedin />
    },
    {
      title: "GitHub",
      value: "MANSIRAJUSHINDE",
      link: "https://github.com/MANSIRAJUSHINDE",
      icon: <FaGithub />
    }
  ];

  return (
    <section id="contact" className="py-5">

      <Container>

        <h2 className="text-center mb-5 green-text fw-bold display-6">
          Let's Connect
        </h2>

        <Row className="align-items-center g-5">

          {/* LEFT CONTENT */}
          <Col xs={12} md={5}>

            <Card className="card-magic">
              <Card.Body className="p-4">

                <h3 className="green-text mb-4">
                  Open For Opportunities & Collaboration
                </h3>

                <p className="text-secondary fs-5">
                  I am always open to discussing new opportunities,
                  collaborations, and interesting projects. Feel free to
                  reach out and let's create something amazing together.
                </p>

                <Button
                  className="green-btn mt-3"
                  href="https://drive.google.com/file/d/11AfBzek57SG2dOkm9tsYQO2z7hDGsJ7d/view?usp=drive_link"
                  target="_blank"
                >
                  Download Resume
                </Button>

              </Card.Body>
            </Card>

          </Col>


          {/* RIGHT CONTACT CARDS */}
          <Col xs={12} md={7}>

            <Row className="g-3">

              {contactInfo.map((item, index) => (
                <Col xs={12} sm={6} key={index}>

                  <Card className="contact-card h-100">
                    <Card.Body className="d-flex align-items-center">

                      <div className="contact-icon me-3">
                        {item.icon}
                      </div>

                      <div>
                        <h6 className="green-text mb-1">
                          {item.title}
                        </h6>

                        {item.link !== "#" ? (
                          <a
                            href={item.link}
                            target={
                              item.title === "LinkedIn" ||
                              item.title === "GitHub"
                                ? "_blank"
                                : undefined
                            }
                            rel="noreferrer"
                            className="text-secondary text-decoration-none"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-secondary mb-0">
                            {item.value}
                          </p>
                        )}

                      </div>

                    </Card.Body>
                  </Card>

                </Col>
              ))}

            </Row>

          </Col>

        </Row>

      </Container>

    </section>
  );
}

export default Contact;