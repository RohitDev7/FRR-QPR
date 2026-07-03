import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from 'react-router-dom';
import { MdEmail, MdPerson, MdPhone, MdLock, MdBusiness, MdWork } from 'react-icons/md';
import { FaKey } from 'react-icons/fa';
import "./login.css";
import banner_images from "../asesst/banner.png";

export default function Register() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        mobile: "",
        ministry: "",
        designation: "",
        password: "",
        confirmPassword: ""
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First name is required";
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.mobile.trim()) {
            newErrors.mobile = "Mobile number is required";
        } else if (!/^\d{10}$/.test(formData.mobile)) {
            newErrors.mobile = "Please enter a valid 10-digit mobile number";
        }

        if (!formData.ministry) {
            newErrors.ministry = "Please select a ministry/department";
        }

        if (!formData.designation.trim()) {
            newErrors.designation = "Designation is required";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!formData.confirmPassword.trim()) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        if (errors[name]) {
            setErrors({ ...errors, [name]: "" });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            console.log(formData);
            alert("Registration successful!");
        }
    };

    return (
        <div className="qpr-page">
            <Container fluid className="qpr-body">
                <Row className="qpr-row">
                    {/* Left col-6 */}
                    <Col md={6} className="qpr-left-col">
                        <img src={banner_images} alt="Banner" className="qpr-banner-image qpr-waves" />
                        <div className="qpr-left-content">
                            <h1>
                                Quarterly Progress Report
                                <br />
                                (QPR) System
                            </h1>
                            <p>
                                A centralized web-based platform to digitize the collection,
                                monitoring, and reporting of quarterly statistical datasets
                                submitted by Ministries and Departments across India —
                                enabling evidence-based decision-making through real-time
                                dashboards and analytical reports.
                            </p>
                        </div>
                    </Col>

                    {/* Right col-6 */}
                    <Col md={6} className="qpr-right-col">
                        <Form onSubmit={handleSubmit} className="qpr-form">
<Row>
                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>First Name</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><MdPerson /></span>
                                        <Form.Control
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder="Enter your first name"
                                            isInvalid={!!errors.firstName}
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.firstName}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>

                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>Last Name</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><MdPerson /></span>
                                        <Form.Control
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder="Enter your last name"
                                            isInvalid={!!errors.lastName}
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.lastName}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>


                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>User ID (Email)</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><MdEmail /></span>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email id"
                                            isInvalid={!!errors.email}
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.email}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>

                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>Mobile Number</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><MdPhone /></span>
                                        <Form.Control
                                            type="tel"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                            placeholder="Enter your mobile number"
                                            isInvalid={!!errors.mobile}
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.mobile}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>

                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>Ministry / Department</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><MdBusiness /></span>
                                        <Form.Control
                                            as="select"
                                            name="ministry"
                                            value={formData.ministry}
                                            onChange={handleChange}
                                            isInvalid={!!errors.ministry}
                                        >
                                            <option value="">Select Ministry/Department</option>
                                            <option value="agriculture">Ministry of Agriculture</option>
                                            <option value="defence">Ministry of Defence</option>
                                            <option value="education">Ministry of Education</option>
                                            <option value="finance">Ministry of Finance</option>
                                            <option value="health">Ministry of Health</option>
                                            <option value="home">Ministry of Home Affairs</option>
                                            <option value="it">Ministry of Electronics & IT</option>
                                            <option value="labor">Ministry of Labor</option>
                                            <option value="rural">Ministry of Rural Development</option>
                                            <option value="urban">Ministry of Urban Development</option>
                                            <option value="water">Ministry of Water Resources</option>
                                            <option value="other">Other</option>
                                        </Form.Control>
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.ministry}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>

                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>Designation</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><MdWork /></span>
                                        <Form.Control
                                            type="text"
                                            name="designation"
                                            value={formData.designation}
                                            onChange={handleChange}
                                            placeholder="Enter your designation"
                                            isInvalid={!!errors.designation}
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.designation}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>

                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>Password</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><FaKey /></span>
                                        <Form.Control
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Create password"
                                            isInvalid={!!errors.password}
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.password}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>

                            <Col lg={6}>
                                <Form.Group className="qpr-form-group">
                                    <Form.Label>Confirm Password</Form.Label>
                                    <div className="qpr-input-wrap">
                                        <span className="qpr-icon"><MdLock /></span>
                                        <Form.Control
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Confirm password"
                                            isInvalid={!!errors.confirmPassword}
                                        />
                                    </div>
                                    <Form.Control.Feedback type="invalid">
                                        {errors.confirmPassword}
                                    </Form.Control.Feedback>
                                </Form.Group>
                            </Col>

<Col lg={4} className="qpr-btn-col">
                            <Button type="submit" className="qpr-login-btn">
                                Register
                            </Button>
                            </Col>

                            <p className="qpr-signup-text">
                                Already have an account? <Link to="/login">Login</Link>
                            </p>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}