import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Projects() {

 
const projects = [
  {
    title: "SRMEO AI – AI-Powered Image Generation Platform",
    desc: "Developed a full-stack AI-powered image generation platform using React.js, TypeScript, Node.js, Express.js, and MySQL. Integrated Google Gemini for prompt generation, Cloudflare Workers AI for image generation, and Cloudinary for image storage. Implemented visual brief creation, JWT authentication, personalized galleries, and profile management.",
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    github: "https://github.com/MANSIRAJUSHINDE/SRMEO-AI",
    live: "#"
  },
  {
    title: "Personal Portfolio Website",
    desc: "Designed and developed a fully responsive personal portfolio using React.js, Bootstrap, and custom CSS. Implemented reusable components, smooth navigation, responsive layouts, and modern UI design principles. Created dedicated sections to showcase professional skills, technical projects, educational background, and experience across different devices.",
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80",
    github: "https://github.com/MANSIRAJUSHINDE/MRSportfolio",
    live: "#"
  },
  {
    title: "Expense Tracker Application",
    desc: "Developed a React.js-based expense tracking application to simplify personal financial management. Implemented income and expense tracking, transaction management, and real-time balance updates. Designed an interactive and user-friendly interface to monitor spending activities, organize financial records, and provide a clear overview of transactions.",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80",
    github: "https://github.com/MANSIRAJUSHINDE/Expanse-Tracker-Final-Zoblik",
    live: "#"
  },
  {
    title: "Osteoporosis Prediction System",
    desc: "Developed a machine learning-based web application to predict osteoporosis risk using patient health data. Utilized Python, XGBoost, Pandas, and Flask for data preprocessing, feature engineering, and classification. Integrated the trained prediction model with a web interface to process patient inputs and display prediction results.",
    img: "https://images.unsplash.com/photo-1508387027939-27cccde53673?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Ym9uZSUyMHN0eWxlZHxlbnwwfHwwfHx8MA%3D%3D",
    github: "https://github.com/renukason9456/Osteoporosis_Prediction_ml",
    live: "#"
  },
  {
    title: "Store Rating Application",
    desc: "Developed a full-stack, role-based Store Rating Application using React.js, Node.js, Express.js, and MySQL. Implemented JWT-based authentication and dedicated dashboards for administrators, store owners, and users. Features include store management, rating submission, review management, RESTful APIs, CRUD operations, and administrative analytics.",
    img: "https://images.pexels.com/photos/6250884/pexels-photo-6250884.jpeg",
    github: "https://github.com/MANSIRAJUSHINDE/store-rating-application-Roxiler-Systems",
    live: "#"
  }
];


  return (
    <section id="projects" className="py-5">
      <Container fluid="lg">

        <h2 className="text-center mb-5 green-text fw-bold display-6">
          Projects
        </h2>

        <Row className="g-4">
          {projects.map((project, index) => (
            <Col xs={12} md={6} lg={4} key={index}>
              <Card className="project-card h-100">

                <Card.Img
                  variant="top"
                  src={project.img}
                  className="project-img"
                />

                <Card.Body className="d-flex flex-column">

                  <Card.Title className="fw-bold project-title">
                    {project.title}
                  </Card.Title>

                  <Card.Text className="text-secondary flex-grow-1">
                    {project.desc}
                  </Card.Text>

                  <div className="mt-3">

                    {project.live !== "#" && (
                      <Button
                        className="green-btn me-2"
                        href={project.live}
                        target="_blank"
                      >
                        Live Demo
                      </Button>
                    )}

                    {project.github !== "#" && (
                      <Button
                        variant="outline-light"
                        href={project.github}
                        target="_blank"
                      >
                        GitHub
                      </Button>
                    )}

                  </div>

                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
}

export default Projects;