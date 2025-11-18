import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  InputGroup,
  Form
} from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "./Image/logo.png";
import "./App.css";

export default function Course() {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [courses, setCourses] = useState([]);

  // Load courses from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(saved);
  }, []);

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* HEADER */}
      <header
        className="d-flex justify-content-between align-items-center py-3 px-3 text-white shadow-sm w-100"
        style={{ backgroundColor: "#024e28" }}
      >
        <div className="d-flex align-items-center gap-2">
          <img src={logo} alt="logo" className="img-fluid" style={{ maxWidth: 80, borderRadius: 10 }} />
          <h3 className="fw-bold mb-0">
            <span style={{ color: "#f5ecdcff" }}>CPSU-DJVV</span>{" "}
            <span style={{ color: "white" }}>Course-Finder</span>
          </h3>
        </div>

        <div className="d-flex gap-3">
          <Link to="/">
            <Button variant="outline-light" className="fw-semibold">Home</Button>
          </Link>
          <Button variant="light" className="fw-semibold">Courses</Button>
        </div>

        <div className="d-flex align-items-center gap-2">
          <div className="search-bar d-none d-md-block" style={{ maxWidth: 300 }}>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Button variant="light">
                <i className="bi bi-search"></i>
              </Button>
            </InputGroup>
          </div>
        </div>
      </header>

      {/* BODY */}
      <div
        className="bg-light"
        style={{ backgroundColor: "#def7d5ff", minHeight: "100vh", paddingTop: 40, paddingBottom: 60 }}
      >
        <Container fluid className="px-3">
          <h2 className="text-center mb-4 fw-bold" style={{ color: "#014d27" }}>
            Explore Courses
          </h2>

          {filteredCourses.length === 0 ? (
            <p className="text-center text-muted">No courses available yet.</p>
          ) : (
            <Row className="g-4 justify-content-center">
              {filteredCourses.map((course) => (
                <Col key={course.id} xs={12} sm={6} md={6} lg={3}>
                  <Card className="shadow-sm border-0 p-3 h-100 d-flex flex-column justify-content-between">
                    {course.image && (
                      <Card.Img
                        variant="top"
                        src={course.image}
                        alt={course.title}
                        style={{ maxHeight: "200px", objectFit: "cover", borderRadius: "10px", marginBottom: "10px" }}
                      />
                    )}
                    <Card.Body className="d-flex flex-column justify-content-between">
                      <div>
                        <Card.Title className="fw-bold mb-2 text-success">{course.title}</Card.Title>
                        <Card.Text className="text-muted small">{course.shortInfo}</Card.Text>
                      </div>
                      <div className="text-end mt-3">
                        <Button variant="success" onClick={() => setSelectedCourse(course)}>
                          More Info
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </div>

      {/* COURSE INFO MODAL */}
      {selectedCourse && (
        <Modal
          show={true}
          onHide={() => setSelectedCourse(null)}
          centered
        >
          <Modal.Header closeButton>
          </Modal.Header>
          <Modal.Body>
            {selectedCourse.image && (
              <img
                src={selectedCourse.image}
                alt={selectedCourse.title}
                style={{
                  width: "100%",
                  maxHeight: "250px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "10px",
                }}
              />
              
            )}
                        <Modal.Title className=" fw-bold text-success center">{selectedCourse.title}</Modal.Title>

            <p className="text-muted small">{selectedCourse.shortInfo}</p>
            <hr />
            <p>{selectedCourse.details}</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setSelectedCourse(null)}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );
}
