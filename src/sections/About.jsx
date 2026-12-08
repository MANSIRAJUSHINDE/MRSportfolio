import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <section id="about">
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="card-magic text-center">
              <Card.Body>
                <h2 className="mb-4 green-text">About Me</h2>
               <p className="text-secondary text-justify"  style={{ textAlign: "justify" }}>
  I am <b className="green-text">Mansi Raju Shinde</b>, a passionate developer
  with a strong interest in Full-Stack Web Development and building innovative
  web applications. I enjoy creating modern, responsive, and user-focused
  solutions while continuously exploring new technologies, expanding my
  technical knowledge, and improving my problem-solving skills.

  <br /><br />

  My technical expertise includes React.js, Node.js, Express.js, MongoDB,
  MySQL, JavaScript, Python, and REST APIs. I have worked on projects such as
  SRMEO AI, a Store Rating Web Application with role-based authentication,
  a MERN-based Expense Tracker, and a Personal Portfolio Website. These
  projects have strengthened my understanding of frontend and backend
  development, responsive UI design, API integration, database management,
  authentication, and software development practices.

  <br /><br />

  I am always eager to take on new challenges, explore emerging technologies,
  and transform creative ideas into practical solutions. I enjoy working
  independently as well as collaborating with teams, sharing ideas, and
  learning through real-world experiences. I look forward to contributing
  to meaningful projects, growing professionally, and building impactful
  digital experiences. If you have any opportunities, collaborations, or
  projects that align with my skills and interests, feel free to reach out.
  I would love to connect and discuss how I can contribute.
</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;