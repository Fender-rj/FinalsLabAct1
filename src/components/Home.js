import React from "react";
import { Container, Button } from "react-bootstrap";

function Home() {
  return (
    <section id="home" className="text-center py-5 bg-light">
      <Container>
        <h1 className="display-4 fw-bold">Hi, I'm Renz Jasper D. Espedida</h1>
        <p className="lead">
          An aspiring CS professional specializing in web development.
        </p>
        <Button variant="primary" href="#projects">
          View My Work
        </Button>
      </Container>
    </section>
  );
}

export default Home;
