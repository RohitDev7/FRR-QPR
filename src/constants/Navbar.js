import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import logo1 from "../asesst/logo1.png"
import namasteLogo from "../asesst/namaste-bg.png"
import './navbar.css'

export default function Navbar({ className }) {
  return (
    <div className={(`navbar-container ${className || ''}`)}>
        <Container fluid>
            <Row className="align-items-center">
                <Col lg={6}>
                    <div className="navbar-logo">
                        <img src={logo1} alt="Logo" />
                    </div>
                </Col>

                <Col lg={6}>
                    <div className="navbar-logo text-end">
                        <img src={namasteLogo} alt="Logo" />
                    </div>
                </Col>
            </Row>
        </Container>
    </div>
  )
}
