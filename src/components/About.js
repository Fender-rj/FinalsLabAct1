import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function About() {
  return (
    <section id="about" className="py-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h2>About Me</h2>
            <p>
              I am a student who is enrolled in Computer Science from the University of Cabuyao.
              I enjoy building interactive websites and continuously improving my programming skills.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
