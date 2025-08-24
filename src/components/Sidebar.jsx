import React, { useState } from "react";
import { FaHome, FaQrcode, FaHistory, FaUser, FaClock } from "react-icons/fa";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { Link, useLocation, useNavigate } from "react-router-dom";

import Bharat_Connect_Logo from '../assets/Bharat connect logo.png';

import q1 from "../assets/q1.png";

import q2 from "../assets/q2.png";


import q4 from "../assets/q4.png";
import "./styles/Sidebar.css";

export default function Sidebar({ open = true, onClose }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [openHistory, setOpenHistory] = useState(false);
    return (
        <div className={`sidebar d-flex flex-column${open ? ' sidebar-open' : ' sidebar-closed'}`}>
            {/* Mobile close button */}
            <button
                className="sidebar-close-btn d-md-none"
                aria-label="Close sidebar"
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    background: 'none',
                    border: 'none',
                    outline: 'none',
                    cursor: 'pointer',
                    fontSize: 28,
                    color: '#fff',
                    display: open ? 'block' : 'none',
                    zIndex: 10,
                }}
            >
                ✕
            </button>
            <div className="menu flex-grow-1">
                <ul className="list-unstyled">
                    {/* Home */}
                    <li className={location.pathname === "/" ? "active" : ""} style={{ marginTop: "40px" }}>
                        <Link to="/" className="d-flex align-items-center">
                            <img src={q1} alt="Home" style={{ width: "20px", height: "20px" }} />
                            <span className="ms-2">Home</span>
                        </Link>
                    </li>
                    {/* QR */}
                    <li className={location.pathname === "/qr" ? "active" : ""}>
                        <Link to="/qr" className="d-flex align-items-center">
                            <img src={q2} alt="QR" style={{ width: "20px", height: "20px" }} />
                            <span className="ms-2">QR</span>
                        </Link>
                    </li>
                    {/* History Dropdown in third position */}
                    <li className="nav-item">
                        <button
                            className="nav-link text-white d-flex align-items-center w-100 border-0 bg-transparent"
                            onClick={() => {
                                setOpenHistory((prev) => {
                                    if (!prev) {
                                        navigate("/history");
                                    }
                                    return !prev;
                                });
                            }}
                            style={{ fontWeight: 600, fontSize: 18, padding: '16px 32px', borderRadius: 16 }}
                        >
                            <FaClock className="me-2" /> History
                            {openHistory ? (
                                <IoIosArrowUp className="ms-auto" />
                            ) : (
                                <IoIosArrowDown className="ms-auto" />
                            )}
                        </button>
                        {openHistory && (
                            <ul className="nav flex-column sidebar-history-dropdown figma-dropdown">
                                <li
                                    className={`nav-item ${location.search.includes("tab=transactions") ? "active" : ""}`}
                                >
                                    <Link
                                        to="/history?tab=transactions"
                                        className="nav-link text-success small figma-dropdown-link"
                                    >
                                        Transaction History
                                    </Link>
                                </li>
                                <li
                                    className={`nav-item ${location.search.includes("tab=settlement") ? "active" : ""}`}
                                >
                                    <Link
                                        to="/history?tab=settlement"
                                        className="nav-link text-success small figma-dropdown-link"
                                    >
                                        Settlement History
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </li>
                    {/* Profile */}
                    <li className={location.pathname === "/profile" ? "active" : ""}>
                        <Link to="/profile" className="d-flex align-items-center">
                            <img src={q4} alt="Profile" style={{ width: "20px", height: "20px" }} />
                            <span className="ms-2">Profile</span>
                        </Link>
                    </li>
                </ul>
            </div>
            <div className="sidebar-footer d-flex justify-content-center align-items-center">
                <img
                    src={Bharat_Connect_Logo}
                    alt="Bharat Connect Logo"
                    className="footer-logo"
                />
            </div>
        </div>
    );
}
