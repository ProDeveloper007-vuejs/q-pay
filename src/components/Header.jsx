import React, { useState, useRef, useEffect } from "react";
import dropdownArrow from "../assets/Vector.png";
import profileImg from "../assets/profileimg.png";
import logo from "../assets/Frame 904.svg";

import "./styles/Header.css";

const menuOptions = [
  { label: "Profile" },
  { label: "Settings" },
  { label: "Logout" },
];



const Header = ({ onSidebarToggle, sidebarOpen }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const arrowRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        arrowRef.current &&
        !arrowRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") setOpen((prev) => !prev);
    if (e.key === "Escape") setOpen(false);
  };

  return (
    <header className="header" style={{ background: "#fff", boxShadow: "0px 5px 20px rgba(0,0,0,0.05)", borderBottom: "1px solid #F3F3F3" }}>
      <div className="header-inner" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: 1440, margin: '0 auto', height: 72, padding: '0 16px' }}>
        {/* Logo + PAY Left */}
        <div className="header-left" style={{ display: 'flex', alignItems: 'center' }}>
          <div className="header-logo">
            <img src={logo} alt="Logo" className="header-logo-img" />
          </div>
          {/* Sidebar toggle for mobile */}
          <button
            className="sidebar-toggle-btn custom-mobile-toggle"
            aria-label={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
            onClick={onSidebarToggle}
            style={{
              marginLeft: 12,
              background: 'none',
              border: 'none',
              outline: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              fontSize: 28,
              color: '#42794A',
            }}
          >
            <span style={{ fontSize: 28 }}>{sidebarOpen ? '✕' : '☰'}</span>
          </button>
        </div>
        {/* Profile Right */}
        <div className="header-profile" ref={menuRef}>
          <div className="header-profile-img-parent">
            <img src={profileImg} alt="Profile" className="header-profile-img" />
          </div>
          <div className="header-profile-text">
            <span className="header-profile-hello">Hello</span>
            <span className="header-profile-name">Thomas Shelby</span>
          </div>
          <div className="header-profile-arrow-parent" ref={arrowRef}>
            <img
              src={dropdownArrow}
              alt="Dropdown"
              className={`header-profile-arrow${open ? ' rotate' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => setOpen((prev) => !prev)}
              onKeyDown={handleKeyDown}
              tabIndex={0}
              aria-expanded={open}
            />
          </div>
          {open && (
            <ul className="header-profile-dropdown">
              {menuOptions.map((opt) => (
                <li key={opt.value} className="header-profile-dropdown-item">
                  <span>{opt.label}</span>
                  <span className="header-profile-dropdown-value">{opt.value}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
