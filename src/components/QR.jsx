import React, { useState } from "react";
import "./styles/QR.css";
import payqr from "../assets/payqr.png";
import bigqr from "../assets/bigqr.png";
import downloadic from "../assets/downloadic.png";
import shareqr from "../assets/shareqr.png";
import QR from "../assets/QR.png";

function QRStatusRadioGroup() {
    const [selected, setSelected] = useState(0);
    const steps = [
        "Awaiting Production",
        "Awaiting Dispatch",
        "Awaiting Delivery"
    ];
    return (
        <div className="qr-request-status-list">
            {steps.map((step, i) => (
                <label key={step} className="qr-request-status-radio">
                    <input
                        type="radio"
                        name="qr-status-radio"
                        checked={selected === i}
                        onChange={() => setSelected(i)}
                    />
                    <span className="qr-request-status-custom-radio"></span>
                    {step}
                </label>
            ))}
        </div>
    );
}

export default function ManageQR() {
    const [activeTab, setActiveTab] = useState("active");
    const [openDropdownIdx, setOpenDropdownIdx] = useState(null);
    return (
        <div className="dashboard">
            <div style={{ fontSize: "24px", fontWeight: "bold", width: '256px', height: '36px', textAlign: 'left' }}>
                Manage QR/POS</div>
            <div className="manageqr-container">
                <div className="qr-card">
                    <div>
                        <img src={payqr} alt="Logo" className="qr-logo" />
                    </div>
                    <div className="qr-image-big-parent">
                        <img src={bigqr} alt="QR Code" className="qr-image-big" />
                    </div>
                    <p className="upi-text">
                        UPI ID: <span className="upi-id">9876543210@qpay</span>
                    </p>
                    <p className="upi-name">Ibrahim Mohammedali</p>
                    <div className="qr-buttons">
                        <button className="qr-btn"><img src={downloadic} alt="" /> Download</button>
                        <button className="qr-btn"><img src={shareqr} alt="" /> Share</button>
                    </div>
                </div>
                <div className="qr-list-card qr-keep-card">
                    <div className="qr-tabs" style={{ padding: '2px 2px 2px 2px' }}>
                        <button className={`qr-tab${activeTab === "active" ? " active" : ""}`} onClick={() => setActiveTab("active")}>Active QR Codes</button>
                        <button className={`qr-tab${activeTab === "requests" ? " active" : ""}`} onClick={() => setActiveTab("requests")}>QR Code Requests</button>
                    </div>
                    <div style={{ padding: '24px' }}>
                        {activeTab === "active" && (
                            <div className="qr-list">
                                                {/* Terminal related code removed */}
                            </div>
                        )}
                        {activeTab === "requests" && (
                            <div className="qr-request-list">
                                {[1, 2].map((item, idx) => (
                                    <div className="qr-request-card" key={idx}>
                                        <div className="qr-request-info">
                                            <div className="qr-request-img">
                                                <img src={QR} alt="QR" />
                                            </div>
                                            <div className="qr-request-details">
                                                <div className="qr-request-title">All Marketing Sales</div>
                                                <div className="qr-request-address">45, Bharathi Nagar, VOC Port Authority, Tuticorin, 628004.</div>
                                                <div className="qr-request-date">Requested on 26.04.2024</div>
                                            </div>
                                        </div>
                                        <div className="qr-request-status-dropdown">
                                            <div className="alert alert-success d-flex justify-content-between align-items-center shadow-sm p-3 rounded-3 qr-request-status-header" role="alert" style={{ cursor: 'pointer' }} onClick={() => setOpenDropdownIdx(openDropdownIdx === idx ? null : idx)}>
                                                <div className="d-flex align-items-center">
                                                    <i className="bi bi-check-circle-fill me-2"></i>
                                                    <span><strong>QR Request Accepted</strong></span>
                                                </div>
                                                <i className={`bi ${openDropdownIdx === idx ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                            </div>
                                            {openDropdownIdx === idx && (
                                                <QRStatusRadioGroup />
                                            )}
                                        </div>
                                        {idx === 0 && <hr className="qr-request-divider" />}
                                    </div>
                                ))}
                            </div>
                        )}
                        <button className="qr-request-btn">Request more QR Codes</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
