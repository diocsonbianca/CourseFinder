import React, { useEffect } from "react";
import { Link, useNavigate, NavLink } from "react-router-dom";
import { Button, Container, Row, Col } from "react-bootstrap";
import logo from "./Image/logo.png";
import studentImage from "./Image/background-image.jpg";

export default function AdminPage() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("adminLoggedIn") !== "true") navigate("/");
  }, [navigate]);

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to log out?")) return;
    localStorage.removeItem("adminLoggedIn");
    navigate("/");
  };

  return (
    <>
      {/* HEADER */}
<header
  className="d-flex justify-content-between align-items-center p-3 text-white shadow-sm"
  style={{ backgroundColor: "#024e28" }}   // very dark green
>
        <div className="d-flex align-items-center gap-2">
          <img src={logo} alt="logo" className="img-fluid rounded" style={{ maxWidth: 70 }} />
          <h4 className="fw-bold mb-0 text-light">CPSU-DJVV Course-Finder</h4>
        </div>

        <div className="d-flex gap-3">
          <NavLink to="/admin" className="nav-link">
            {({ isActive }) => (
              <Button variant={isActive ? "light" : "outline-light"} className="fw-semibold">Home</Button>
            )}
          </NavLink>
          <NavLink to="/courseadmin" className="nav-link">
            {({ isActive }) => (
              <Button variant={isActive ? "light" : "outline-light"} className="fw-semibold">Course</Button>
            )}
          </NavLink>
          <Button variant="outline-light" className="fw-semibold" onClick={handleLogout}>Log out</Button>
        </div>
      </header>

      {/* BODY */}
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <Container className="py-5">
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <h1 className="fw-bold display-4 mb-3 text-success">Hello Admin!</h1>
              <p className="fs-5 text-muted">Manage and curate suggested courses for students.
              </p>
           
            </Col>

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
             <Link to="/courseadmin">
               <Button
                 variant="light"
                 size="lg"
                 className="fw-semibold text-success border-success"
               >
                Manage Courses
               </Button>
             </Link>
           </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}
