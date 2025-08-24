import React, { useEffect, useState } from "react";
import "./styles/Dashboard.css";
import bannerImg from "../assets/banner-Db.png";
import speedmeter from "../assets/speedmeter.png";
import qrImg from "../assets/QR.png";

export default function Dashboard() {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 900);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 900);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="dashboard">
            {/* Banner */}
            <div className="banner-img">
                <img className="img-fluid" src={bannerImg} alt="Dashboard banner" />
            </div>
            {/* Cards: grid for desktop/tablet, stacked for mobile */}
            {isMobile ? (
                <div className="dashboard-stacked-cards">
                    <div className="profile-qr-card profile-card-custom white-bg">
                        <div className="profile-card-header">
                            <span className="card-title">PROFILE</span>
                        </div>
                        <div className="profile-card-flex">
                            <div className="left-img">
                                <img src={speedmeter} alt="Profile Progress" width="184" height="184" style={{ borderRadius: 12 }} />
                            </div>
                            <div className="right-content">
                                <span className="profile-desc profile-desc-nowrap">Complete your profile</span>
                                <ul className="profile-list">
                                    <li>Personal KYC</li>
                                    <li>Company KYC</li>
                                    <li>Onboarding details</li>
                                </ul>
                            </div>
                        </div>
                        <hr className="divider" />
                        <button className="profile-btn profile-btn-full">Next</button>
                    </div>
                    <div className="profile-qr-card profile-card-custom white-bg">
                        <div className="profile-card-header">
                            <span className="card-title">QR</span>
                        </div>
                        <div className="profile-card-flex">
                            <div className="left-img">
                                <img src={qrImg} alt="Order QR" width="184" height="184" style={{ borderRadius: 12 }} />
                            </div>
                            <div className="right-content">
                                <span className="profile-desc profile-desc-nowrap">Order QR</span>
                                <ul className="profile-list">
                                    <li>Receive Payment</li>
                                    <li>Order new QRs</li>
                                    <li>Download QR</li>
                                </ul>
                            </div>
                        </div>
                        <hr className="divider" />
                        <button className="profile-btn profile-btn-full">View more</button>
                    </div>
                    {/* Settlement Card */}
                    <div className="settle-card">
                        <div className="settle-title-border">
                            <div className="settle-title">SETTLEMENT</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
                                <span className="settle-amount">₹1,23,816.19</span>
                                <span className="settle-arrow">&gt;</span>
                            </div>
                        </div>
                        <hr className="settle-divider" />
                        <div className="settle-list">
                            {[1, 2, 3].map((_, i) => (
                                <div className="settle-item" key={i}>
                                    <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                        <div style={{ flex: 1 }}>
                                            <div className="settle-name">Ibrahim</div>
                                            <div className="settle-date">23 Oct, 09:15 AM</div>
                                        </div>
                                        <div className="settle-value">+₹90</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="settle-btn">Settle Now</button>
                    </div>
                    {/* Total Transactions Card */}
                    <div className="settle-card">
                        <div className="settle-title-border">
                            <div className="settle-title">TOTAL TRANSACTIONS</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span className="settle-amount">₹1,23,816.19</span>
                                <span className="settle-arrow">&gt;</span>
                            </div>
                        </div>
                        <hr className="settle-divider" />
                        <div className="settle-list">
                            {[1, 2, 3].map((_, i) => (
                                <div className="settle-item" key={i}>
                                    <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                        <div style={{ flex: 1 }}>
                                            <div className="settle-name">Ibrahim</div>
                                            <div className="settle-date">23 Oct, 09:15 AM</div>
                                        </div>
                                        <div className="settle-value">+₹90</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="settle-btn">View All</button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="dashboard-cards-grid">
                        <div className="dashboard-card">
                            1.5k<br />
                            <span style={{ color: '#999' }}>Account Holders</span>
                        </div>
                        <div className="dashboard-card">
                            2.1k<br />
                            <span style={{ color: '#999' }}>Transactions</span>
                        </div>
                        <div className="dashboard-card">
                            2.3k<br />
                            <span style={{ color: '#999' }}>Settlement</span>
                        </div>
                        <div className="dashboard-card">
                            45k<br />
                            <span style={{ color: '#999' }}>QR Orders</span>
                        </div>
                    </div>
                    <div className="dashboard-content-overlay">
                        <div className="profile-qr-row">
                            {/* Profile Progress Card */}
                            <div className="profile-qr-card profile-card-custom white-bg">
                                <div className="profile-card-header">
                                    <span className="card-title">PROFILE</span>
                                </div>
                                <div className="profile-card-flex">
                                    <div className="left-img">
                                        <img src={speedmeter} alt="Profile Progress" width="184" height="184" style={{ borderRadius: 12 }} />
                                    </div>
                                    <div className="right-content">
                                        <span className="profile-desc profile-desc-nowrap">Complete your profile</span>
                                        <ul className="profile-list">
                                            <li>Personal KYC</li>
                                            <li>Company KYC</li>
                                            <li>Onboarding details</li>
                                        </ul>
                                    </div>
                                </div>
                                <hr className="divider" />
                                <button className="profile-btn profile-btn-full">Next</button>
                            </div>
                            {/* Order QR Card */}
                            <div className="profile-qr-card profile-card-custom white-bg">
                                <div className="profile-card-header">
                                    <span className="card-title">QR</span>
                                </div>
                                <div className="profile-card-flex">
                                    <div className="left-img">
                                        <img src={qrImg} alt="Order QR" width="184" height="184" style={{ borderRadius: 12 }} />
                                    </div>
                                    <div className="right-content">
                                        <span className="profile-desc profile-desc-nowrap">Order QR</span>
                                        <ul className="profile-list">
                                            <li>Receive Payment</li>
                                            <li>Order new QRs</li>
                                            <li>Download QR</li>
                                        </ul>
                                    </div>
                                </div>
                                <hr className="divider" />
                                <button className="profile-btn profile-btn-full">View more</button>
                            </div>
                        </div>
                        <div className="settle-row">
                            {/* Settlement Card */}
                            <div className="settle-card">
                                <div className="settle-title-border">
                                    <div className="settle-title">SETTLEMENT</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
                                        <span className="settle-amount">₹1,23,816.19</span>
                                        <span className="settle-arrow">&gt;</span>
                                    </div>
                                </div>
                                <hr className="settle-divider" />
                                <div className="settle-list">
                                    {[1, 2, 3].map((_, i) => (
                                        <div className="settle-item" key={i}>
                                            <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                <div style={{ flex: 1 }}>
                                                    <div className="settle-name">Ibrahim</div>
                                                    <div className="settle-date">23 Oct, 09:15 AM</div>
                                                </div>
                                                <div className="settle-value">+₹90</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="settle-btn">Settle Now</button>
                            </div>
                            {/* Total Transactions Card */}
                            <div className="settle-card">
                                <div className="settle-title-border">
                                    <div className="settle-title">TOTAL TRANSACTIONS</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <span className="settle-amount">₹1,23,816.19</span>
                                        <span className="settle-arrow">&gt;</span>
                                    </div>
                                </div>
                                <hr className="settle-divider" />
                                <div className="settle-list">
                                    {[1, 2, 3].map((_, i) => (
                                        <div className="settle-item" key={i}>
                                            <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                                                <div style={{ flex: 1 }}>
                                                    <div className="settle-name">Ibrahim</div>
                                                    <div className="settle-date">23 Oct, 09:15 AM</div>
                                                </div>
                                                <div className="settle-value">+₹90</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="settle-btn">View All</button>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
