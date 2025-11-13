import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Projects() {
  const projects = [
    {
      title: "Automated Toll Booth Simulator",
      desc: "A Java project that simulates toll booth operations using control flow and loops.",
    },
    {
      title: "Library Management System",
      desc: "A command-line Java app for managing books and borrowing records using arrays.",
    },
    {
      title: "Task Management System",
      desc: "A system that manage task and other things in daily life.",
    },
  ];

  return (
    <section id="projects" className="py-5">
      <Container>
        <h2 className="text-center mb-4">Projects</h2>
        <Row>
          {projects.map((proj, index) => (
            <Col md={4} key={index}>
              <Card className="shadow-sm mb-3">
                <Card.Body>
                  <Card.Title>{proj.title}</Card.Title>
                  <Card.Text>{proj.desc}</Card.Text>
                  <Button variant="primary" href="#">
                    View
                  </Button>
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
