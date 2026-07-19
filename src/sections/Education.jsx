import { Container, Row, Col, Card } from "react-bootstrap";
import {
  FaGraduationCap,
  FaUniversity,
  FaCalendarAlt,
  FaAward,
} from "react-icons/fa";

function Education() {
  const education = [
    {
      degree: "Bachelor of Engineering (Computer Engineering)",
      institute: "Dhole Patil College of Engineering (DPCOE), Kharadi",
      score: "9.70 SGPA",
      duration: "2023 - 2026",
    },
    {
      degree: "Diploma in Computer Engineering",
      institute: "RMD Institute of Technology (MSBTE), Chinchwad",
      score: "80.69%",
      duration: "2020 - 2023",
    },
    {
      degree: "Secondary School  (SSC)",
      institute: "Shree Wagheshwar Vidyalaya, Charholi Budruk",
      score: "76.20%",
      duration: "2020",
    },
  ];

  return (
    <section id="education" className="py-5">
      <Container fluid="lg">
        <h2 className="text-center mb-5 green-text fw-bold display-6">
          Education
        </h2>

        <Row className="justify-content-center">
          <Col xs={12} lg={10}>
            {education.map((item, index) => (
              <Card className="internship-card-horizontal mb-4" key={index}>
                <Card.Body>
                  <Row className="align-items-center">

                    <Col xs={12} md={2} className="text-center mb-3 mb-md-0">
                      <div className="intern-icon">
                        <FaGraduationCap />
                      </div>
                    </Col>

                    <Col xs={12} md={10}>
                      <h5 className="intern-role">
                        {item.degree}
                      </h5>

                      <p className="intern-company mb-1">
                        <FaUniversity className="me-2 icon-green" />
                        {item.institute}
                      </p>

                      <p className="intern-duration mb-1">
                        <FaCalendarAlt className="me-2 icon-green" />
                        {item.duration}
                      </p>

                      <p className="intern-duration mb-0">
                        <FaAward className="me-2 icon-green" />
                        {item.score}
                      </p>

                    </Col>

                  </Row>
                </Card.Body>
              </Card>
            ))}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Education;