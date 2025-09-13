import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar, Nav, Dropdown } from "react-bootstrap";
import "./Header.css";
import logo from "../assets/images/logo.png"; // Adjust path if needed

function Header({ connectWallet, disconnectWallet, walletAddress, isAdmin }) {
  const navigate = useNavigate(); // Navigation handler for routes
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <Navbar className="navbar navbar-expand-lg">
      <div className="container-fluid">
        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="nav-logo btn btn-link"
        >
          <img src={logo} alt="dApp Marketplace Logo" />
        </button>

        {/* Toggle button for smaller screens */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarColor04"
          aria-controls="navbarColor04"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarColor04">
          <ul className="navbar-nav me-auto">
            {/* Shop Button */}
            <li className="nav-item">
              <button
                onClick={() => navigate("/")}
                className="btn btn-link nav-link nav-small"
              >
                Shop
              </button>
            </li>

            {/* Admin Page Button (Only for Admins) */}
            {isAdmin && (
              <li className="nav-item">
                <button
                  onClick={() => navigate("/admin")}
                  className="btn btn-link nav-link nav-small"
                >
                  Admin Page
                </button>
              </li>
            )}
          </ul>

          {/* Wallet Section */}
          <ul className="navbar-nav ms-auto">
            {walletAddress ? (
              <li className="nav-item">
                {/* Wallet Dropdown */}
                <Dropdown
                  onToggle={(isOpen) => setShowDropdown(isOpen)}
                  show={showDropdown}
                  align="end"
                >
                  <Dropdown.Toggle as="div" className="wallet-dropdown-toggle">
                    {walletAddress.substring(0, 6)}...
                    {walletAddress.substring(walletAddress.length - 4)}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item disabled>
                      {walletAddress}
                    </Dropdown.Item>
                    <Dropdown.Item onClick={disconnectWallet}>
                      Disconnect Wallet
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </li>
            ) : (
              <li className="nav-item">
                {/* Connect Wallet Button */}
                <button
                  onClick={connectWallet}
                  className="btn nav-link nav-small"
                  style={{
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                  }}
                >
                  Connect Wallet
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </Navbar>
  );
}

export default Header;
