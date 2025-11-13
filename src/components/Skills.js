import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "PHP"];

  return (
    <section id="skills" className="bg-light py-5">
      <Container>
        <h2 className="text-center mb-4">Skills</h2>
        <Row>
          {skills.map((skill) => (
            <Col md={4} className="text-center mb-3" key={skill}>
              <Card className="shadow-sm">
                <Card.Body>
                  <Card.Title>{skill}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Skills;
