import React from "react";
import "./styles/Profile.css";
import {
    FaUniversity,
    FaIdBadge,
    FaCheckCircle,
    FaShoppingCart,
    FaCog,
    FaUsers,
    FaLanguage,
    FaVolumeUp,
    FaMobileAlt,
} from "react-icons/fa";
import banner2 from "../assets/banner2.png";
import p1 from "../assets/p1.png";
import p2 from "../assets/p2.png";
import p3 from "../assets/p3.png";
import p4 from "../assets/p4.png";
import p5 from "../assets/p5.png";
import p6 from "../assets/p6.png";
import p7 from "../assets/p7.png";
import p8 from "../assets/p8.png";
import p9 from "../assets/p9.png";
const ProfileComponent = () => {
    return (
        <div className="dashboard">
            <div className="container-fluid profile-wrapper py-4">
                {/* Banner */}
                <img className="img-fluid" src={banner2} alt="Dashboard banner" />


                {/* Main cards row */}
                <div className="row g-3 mb-4 mt-3">
                    <div className="col-6 col-md-3">
                        <div className="card profile-card text-center">
                            <div className="profile-icon">
                                <img src={p6} alt="" />
                            </div>
                            <h5 className="mt-2">XXXX 9820</h5>
                            <p className="small">ICICI Bank | Chennai Egmore Branch</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card profile-card text-center">
                            <div className="profile-icon">
                                <img src={p7} alt="" />
                            </div>
                            <h5 className="mt-2">Business Profile</h5>
                            <p className="small">View and edit your business details</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card profile-card text-center">
                            <div className="profile-icon">
                                <img src={p8} alt="" />
                            </div>
                            <h5 className="mt-2">KYC Verification</h5>
                            <p className="small">Unlock exclusive benefits with KYC</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card profile-card text-center">
                            <div className="profile-icon">
                                <img src={p9} alt="" />
                            </div>
                            <h5 className="mt-2">Order QR</h5>
                            <p className="small">Get paid, manage & order QRs</p>
                        </div>
                    </div>
                </div>

                {/* Business Services & Manage Business */}
                <div class="container my-4">
                    <div class="row">
                        <div class="col-md-6">
                            <div class="card p-3 custom-card">
                                <h6 class="section-title">BUSINESS SERVICES</h6>
                                <div class="d-flex gap-3 mt-3">
                                    <div class="service-box text-center">
                                        <div class="icon-box">
                                            <img src={p1} alt="" />
                                        </div>
                                        <p class="mt-2">Smart Speaker</p>
                                    </div>
                                    <div class="service-box text-center">
                                        <div class="icon-box">
                                            <img src={p2} alt="" />
                                        </div>
                                        <p class="mt-2">POS Machine</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-md-6">
                            <div class="card p-3 custom-card">
                                <h6 class="section-title">MANAGE BUSINESS</h6>
                                <div class="d-flex gap-3 mt-3">
                                    <div class="service-box text-center">
                                        <div class="icon-box">
                                            <img src={p3} alt="" />
                                        </div>
                                        <p class="mt-2">Payment Settings</p>
                                    </div>
                                    <div class="service-box text-center">
                                        <div class="icon-box">
                                            <img src={p4} alt="" />
                                        </div>
                                        <p class="mt-2">Manage Staff</p>
                                    </div>
                                    <div class="service-box text-center">
                                        <div class="icon-box">
                                            <img src={p5} alt="" />
                                        </div>
                                        <p class="mt-2">Change Language</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>

    );
};

export default ProfileComponent;

