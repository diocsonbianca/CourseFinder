import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import { Button, Container, Row, Col, Modal, Form } from "react-bootstrap";
import cpsu from "./Image/cpsu.png";
import studentImage from "./Image/background-image.jpg";
import "./App.css";

// Components
import Course from "./Course";
import AdminPage from "./Admin";
import CourseAdmin from "./CourseAdmin";

// ---------------------------
// HOME PAGE COMPONENT
// ---------------------------
function HomePage() {
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminForm, setAdminForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleAdminLogin = (e) => {
    e.preventDefault();
    const { username, password } = adminForm;

    if (username === "admin" && password === "password123") {
      localStorage.setItem("adminLoggedIn", "true");
      alert("Login successful!");
      setShowAdminLogin(false);
      navigate("/admin");
    } else {
      alert("Invalid credentials. Try again.");
    }
  };

  return (
    <>
      {/* HEADER */}
      <header
  className="d-flex justify-content-between align-items-center p-3 text-white shadow-sm"
  style={{ backgroundColor: "#024e28" }}   // very dark green
>

        <div className="d-flex align-items-center gap-2">
          <img src={cpsu} alt="logo" width="100" height="100" className="rounded" />
          <h3 className="fw-bold mb-0">
            <span style={{ color: "#f5ecdcff" }}>CPSU-DJVV</span>{" "}
            <span style={{ color: "white" }}>Course-Finder</span>
          </h3>
        </div>

        <div className="d-flex gap-3">
          <Button variant="light" className="fw-semibold">Home</Button>
          <Link to="/courses">
            <Button variant="outline-light" className="fw-semibold">Courses</Button>
          </Link>
          <Button variant="outline-light" className="fw-semibold" onClick={() => setShowAdminLogin(true)}>Admin</Button>
        </div>
      </header>

      {/* BODY */}
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <Container fluid>
          <Row className="align-items-center">
            {/* LEFT TEXT */}
            <Col md={6} className="text-start px-4 mb-4 mb-md-0">
              <h1 className="fw-bold display-4 mb-3 text-success">Welcome Students!</h1>
              <p className="fs-5 text-muted">
                Discover your future career path through our suggested courses.
              </p>
            </Col>

            {/* RIGHT IMAGE */}
          {/* RIGHT IMAGE */}
<Col md={6} className="d-flex flex-column align-items-center">
  <img
    src={studentImage}
    alt="Student"
    className="img-fluid shadow"
    style={{
      width: "auto",           // width adjusts automatically
      height: "400px",         // increased height for desktop
      maxHeight: "500px",      // optional max height
      borderRadius: "50%",     // still circular
      objectFit: "cover",      // keeps image aspect ratio
      marginBottom: "1rem",
      border: "5px solid #28a745"
    }}
  />
  <Link to="/courses">
    <Button
      variant="light"
      size="lg"
      className="fw-semibold text-success border-success"
    >
      Explore Courses
    </Button>
  </Link>
</Col>

          </Row>
        </Container>
      </div>

      {/* ADMIN LOGIN MODAL */}
      <Modal show={showAdminLogin} onHide={() => setShowAdminLogin(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="text-success">Admin Login</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAdminLogin}>
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter username"
                value={adminForm.username}
                onChange={(e) => setAdminForm({ ...adminForm, username: e.target.value })}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={adminForm.password}
                onChange={(e) => setAdminForm({ ...adminForm, password: e.target.value })}
                required
              />
            </Form.Group>

            <div className="text-end">
              <Button variant="success" type="submit">Login</Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </>
  );
}

// ---------------------------
// APP ROUTER
// ---------------------------
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/courseadmin" element={<CourseAdmin />} />
      </Routes>
    </Router>
  );
}
