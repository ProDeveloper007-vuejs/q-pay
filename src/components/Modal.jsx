import React from "react";
import { Modal, Button } from "react-bootstrap";
import { FaUniversity } from "react-icons/fa";
import "./styles/SettlementModal.css";
const SettlementModal = ({ show, handleClose }) => {
    return (
        <Modal
            show={show}
            onHide={handleClose}
            centered
            dialogClassName="settlement-modal"
        >
            <Modal.Body>
                {/* Header */}
                <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                        <h5 className="fw-bold">Manage QR/POS</h5>
                        <div className="d-flex align-items-center mt-2">
                            <FaUniversity className="me-2 text-dark fs-5" />
                            <span className="fw-semibold">Today's Total Collection</span>
                        </div>
                        <div className="d-flex align-items-center mt-1 text-success fw-semibold">
                            <FaUniversity className="me-2 fs-5" />
                            Already Settled
                        </div>
                    </div>
                    <div className="text-end">
                        <h5 className="fw-bold">₹1,023</h5>
                        <p className="text-muted mb-0">₹100</p>
                    </div>
                </div>

                <hr />

                {/* Settlement Calculation */}
                <div className="mb-3">
                    <p className="text-uppercase small text-muted fw-semibold mb-2">
                        Settlement Calculation
                    </p>
                    <div className="d-flex justify-content-between text-muted mb-2">
                        <span>Amount yet to be settled</span>
                        <span className="fw-semibold text-dark">IBRAHIM MOHAMMEDALI</span>
                    </div>
                    <div className="d-flex justify-content-between text-muted mb-2">
                        <span>Past pending amount</span>
                        <span className="fw-semibold text-dark">09214124127</span>
                    </div>
                    <div className="d-flex justify-content-between text-muted mb-2">
                        <span>Charges</span>
                        <span className="fw-semibold text-dark">07, Aug 2024</span>
                    </div>
                </div>

                {/* Today's Total */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center">
                        <FaUniversity className="me-2 text-dark fs-5" />
                        <span className="fw-semibold">Today's Total Collection</span>
                    </div>
                    <span className="fw-bold">₹1,023</span>
                </div>

                {/* Footer Info Box */}
                <div className="info-box p-3 rounded mb-3">
                    <p className="mb-1 small text-muted">
                        Tap ‘Settle Now’ to instantly get settlements in your bank account.
                    </p>
                    <p className="mb-0 text-success fw-semibold">Settle Now is Chargeable</p>
                </div>

                {/* Settle Button */}
                <div className="d-flex justify-content-end">
                    <Button className="settle-btn px-4 py-2" onClick={handleClose}>
                        Settle Now
                    </Button>
                </div>
            </Modal.Body>
        </Modal>
    );
};

export default SettlementModal;
