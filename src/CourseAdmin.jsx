import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form
} from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate } from "react-router-dom";
import logo from "./Image/logo.png";
import "./App.css";

export default function CourseAdmin() {
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form fields
  const [title, setTitle] = useState("");
  const [shortInfo, setShortInfo] = useState("");
  const [details, setDetails] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(saved);
  }, []);

  const updateState = (updated) => {
    setCourses(updated);
    localStorage.setItem("courses", JSON.stringify(updated));
  };

  const resetForm = () => {
    setTitle(""); setShortInfo(""); setDetails(""); setImageFile(null); setImagePreview(null);
    setSelectedCourse(null); setShowAddModal(false); setShowEditModal(false); setIsSubmitting(false);
  };

  // ------------------ ADD COURSE ------------------
  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!title.trim()) return toast.warn("Please enter a title");
    setIsSubmitting(true);

    const readerFunc = () => {
      if (imageFile) {
        const reader = new FileReader();
        reader.onloadend = () => saveCourse(reader.result);
        reader.readAsDataURL(imageFile);
      } else saveCourse("");
    };

    const saveCourse = (imgData) => {
      const newCourse = {
        id: `course_${Date.now()}`,
        title: title.trim(),
        shortInfo: shortInfo.trim(),
        details: details.trim(),
        image: imgData
      };
      updateState([newCourse, ...courses]);
      toast.success("Course added successfully");
      resetForm();
    };

    readerFunc();
  };

  // ------------------ EDIT COURSE ------------------
  const openEdit = (course) => {
    setSelectedCourse(course);
    setTitle(course.title);
    setShortInfo(course.shortInfo || "");
    setDetails(course.details || "");
    setImagePreview(course.image || null);
    setShowEditModal(true);
  };

  const handleEditCourse = (e) => {
    e.preventDefault();
    if (!title.trim()) return toast.warn("Please enter a title");
    setIsSubmitting(true);

    const readerFunc = () => {
      if (imageFile) {
        const reader = new FileReader();
        reader.onloadend = () => saveEdit(reader.result);
        reader.readAsDataURL(imageFile);
      } else saveEdit(imagePreview || "");
    };

    const saveEdit = (imgData) => {
      const updatedCourse = {
        ...selectedCourse,
        title: title.trim(),
        shortInfo,
        details,
        image: imgData
      };
      updateState(courses.map(c => c.id === selectedCourse.id ? updatedCourse : c));
      toast.success("Course updated successfully");
      resetForm();
    };

    readerFunc();
  };

  // ------------------ DELETE COURSE ------------------
  const handleDelete = (courseId) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    updateState(courses.filter(c => c.id !== courseId));
    toast.success("Course deleted successfully");
  };

  // ------------------ SEARCH FILTER ------------------
  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />

      {/* HEADER */}
      <header className="d-flex justify-content-between align-items-center py-3 px-3 text-white shadow-sm w-100" style={{ backgroundColor: "#014d27" }}>
        <div className="d-flex align-items-center gap-2">
          <img src={logo} alt="logo" className="img-fluid" style={{ maxWidth: 80, borderRadius: 10 }} />
          <h3 className="fw-bold mb-0">
            <span style={{ color: "#f5ecdcff" }}>CPSU-DJVV</span> <span style={{ color: "white" }}>Course-Finder</span>
          </h3>
        </div>

        <div className="d-flex gap-3 align-items-center">
          <Button variant="outline-light" className="fw-semibold" onClick={() => navigate("/admin")}>Home</Button>
          <Button variant="light" className="fw-semibold" onClick={() => navigate("/courseadmin")}>Courses</Button>

          {/* SEARCH BAR */}
          <Form.Control
            type="text"
            placeholder="Search courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: "200px" }}
          />
        </div>
      </header>

      {/* BODY */}
      <div className="bg-light min-vh-100 p-3">
        <Container fluid className="px-3">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="mb-0 fw-bold" style={{ color: "#014d27" }}>Admin — Manage Courses</h2>
            <Button variant="success" onClick={() => setShowAddModal(true)}>Add Course</Button>
          </div>

          <Row className="g-4 justify-content-center">
            {filteredCourses.length === 0 ? (
              <p className="text-center text-muted">No courses available yet.</p>
            ) : (
              filteredCourses.map(course => (
                <Col key={course.id} xs={12} sm={6} md={6} lg={3}>
                  <Card className="shadow-sm border-0 p-3 h-100">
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
                      <div className="d-flex justify-content-between mt-3">
                        <Button variant="success" onClick={() => openEdit(course)}>Edit</Button>
                        <Button variant="outline-danger" onClick={() => handleDelete(course.id)}>Delete</Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            )}
          </Row>
        </Container>
      </div>

      {/* ADD COURSE MODAL */}
      <Modal show={showAddModal} onHide={resetForm} centered>
        <Form onSubmit={handleAddCourse}>
          <Modal.Header closeButton>
            <Modal.Title className="text-success">Add New Course</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Course Title</Form.Label>
              <Form.Control type="text" placeholder="Enter title" value={title} onChange={e => setTitle(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Short Info</Form.Label>
              <Form.Control type="text" placeholder="Short summary" value={shortInfo} onChange={e => setShortInfo(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Details</Form.Label>
              <Form.Control as="textarea" rows={4} placeholder="Full description" value={details} onChange={e => setDetails(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Course Image</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={e => {
                setImageFile(e.target.files[0]);
                setImagePreview(URL.createObjectURL(e.target.files[0]));
              }} />
              {imagePreview && <img src={imagePreview} alt="preview" className="mt-2" style={{ width: "100%", maxHeight: "200px", objectFit: "cover", borderRadius: "10px" }} />}
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={resetForm}>Cancel</Button>
            <Button variant="success" type="submit" disabled={isSubmitting}>{isSubmitting ? "Adding..." : "Add Course"}</Button>
          </Modal.Footer>
        </Form>
      </Modal>

      {/* EDIT COURSE MODAL */}
      <Modal show={showEditModal} onHide={resetForm} centered>
        <Form onSubmit={handleEditCourse}>
          <Modal.Header closeButton>
            <Modal.Title className="text-success">Edit Course</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Course Title</Form.Label>
              <Form.Control type="text" value={title} onChange={e => setTitle(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Short Info</Form.Label>
              <Form.Control type="text" value={shortInfo} onChange={e => setShortInfo(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Details</Form.Label>
              <Form.Control as="textarea" rows={4} value={details} onChange={e => setDetails(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Course Image</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={e => {
                setImageFile(e.target.files[0]);
                setImagePreview(URL.createObjectURL(e.target.files[0]));
              }} />
              {imagePreview && <img src={imagePreview} alt="preview" className="mt-2" style={{ width: "100%", maxHeight: "200px", objectFit: "cover", borderRadius: "10px" }} />}
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={resetForm}>Cancel</Button>
            <Button variant="success" type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save Changes"}</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}
