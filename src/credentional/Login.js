import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link, useNavigate } from 'react-router-dom';
import { MdEmail, MdLock, MdSecurity } from 'react-icons/md';
import "./login.css";
import banner_images from "../asesst/banner.png";

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        otp: ""
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password.trim()) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        if (!formData.otp.trim()) {
            newErrors.otp = "OTP is required";
        } else if (!/^\d{6}$/.test(formData.otp)) {
            newErrors.otp = "Please enter a valid 6-digit OTP";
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
            console.log("Login Data:", formData);
            navigate("/dashboard");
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
                                {/* User ID (Email) */}
                                <Col lg={12}>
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

                                {/* Password */}
                                <Col lg={12}>
                                    <Form.Group className="qpr-form-group">
                                        <Form.Label>Password</Form.Label>
                                        <div className="qpr-input-wrap">
                                            <span className="qpr-icon"><MdLock /></span>
                                            <Form.Control
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                placeholder="Create Password"
                                                isInvalid={!!errors.password}
                                            />
                                        </div>
                                        <Form.Control.Feedback type="invalid">
                                            {errors.password}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* OTP */}
                                <Col lg={12}>
                                    <Form.Group className="qpr-form-group">
                                        <Form.Label>OTP</Form.Label>
                                        <div className="qpr-input-wrap">
                                            <span className="qpr-icon"><MdSecurity /></span>
                                            <Form.Control
                                                type="text"
                                                name="otp"
                                                value={formData.otp}
                                                onChange={handleChange}
                                                placeholder="Enter OTP"
                                                maxLength="6"
                                                isInvalid={!!errors.otp}
                                            />
                                        </div>
                                        <Form.Control.Feedback type="invalid">
                                            {errors.otp}
                                        </Form.Control.Feedback>
                                    </Form.Group>
                                </Col>

                                {/* I'm not a robot - reCAPTCHA */}
                                <Col lg={12}>
                                    <div className="qpr-captcha-wrapper">
                                        <div className="qpr-captcha-box">
                                            <div className="qpr-captcha-checkbox">
                                                <input type="checkbox" id="captcha" />
                                                <label htmlFor="captcha"></label>
                                            </div>
                                            <div className="qpr-captcha-text">
                                                <span>I'm not a robot</span>
                                                <div className="qpr-captcha-logo">
                                                    <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="qpr-captcha-footer">
                                            <span>reCAPTCHA</span>
                                            <span className="qpr-captcha-separator">-</span>
                                            <span>Privacy</span>
                                            <span className="qpr-captcha-separator">-</span>
                                            <span>Terms</span>
                                        </div>
                                    </div>
                                </Col>

                                {/* Login Button */}
                                <Col lg={12}>
                                    <Button type="submit" className="qpr-login-btn">
                                        Login
                                    </Button>
                                </Col>

                                {/* Already have an account */}
                                <Col lg={12} className="text-center">
                                    <p className="qpr-signup-text">
                                        Already have an account? <Link to="/register">Login</Link>
                                    </p>
                                </Col>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}