import React, { useState } from "react";

export default function QRStatusRadioGroup() {
    const [selected, setSelected] = useState(0);
    const steps = [
        "Awaiting Production",
        "Awaiting Dispatch",
        "Awaiting Delivery"
    ];
    return (
        <div className="qr-dropdown-outer">
            <div className="qr-dropdown-header">
                <span className="qr-dropdown-check">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="10" cy="10" r="10" fill="#4CAF50" />
                        <path d="M6 10.5L9 13.5L14 8.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
                <span className="qr-dropdown-title">QR Request Accepted</span>
                <span className="qr-dropdown-arrow">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M4.5 7L9 11L13.5 7" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
            </div>
            <div className="qr-request-status-list">
                {steps.map((step, i) => (
                    <label key={step} className="qr-request-status-radio">
                        <input
                            type="radio"
                            name="qr-status-radio"
                            checked={selected === i}
                            onChange={() => setSelected(i)}
                        />
                        <span className={`qr-request-status-custom-radio${selected === i ? ' checked' : ''}`}>
                            {selected === i && (
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <circle cx="8" cy="8" r="8" fill="#4CAF50" />
                                    <path d="M5 8.5L7 10.5L11 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            )}
                        </span>
                        <span className="qr-request-status-label">{step}</span>
                    </label>
                ))}
            </div>
        </div>
    );
}
