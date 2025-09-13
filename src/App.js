import React, { useState, useEffect } from "react";
import { BrowserProvider, Contract } from "ethers";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainPage from "./components/MainPage";
import AdminPage from "./components/AdminPage";
import ProductScreen from "./components/ProductScreen";
import contractABI from "./abi/contractABI.json";
import { CONTRACT_ADDRESS } from "./config";

function App() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [walletAddress, setWalletAddress] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Connect Wallet Function
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const tempProvider = new BrowserProvider(window.ethereum);
        const tempSigner = await tempProvider.getSigner();
        const tempAddress = await tempSigner.getAddress();
        const tempContract = new Contract(CONTRACT_ADDRESS, contractABI, tempSigner);

        setProvider(tempProvider);
        setSigner(tempSigner);
        setContract(tempContract);
        setWalletAddress(tempAddress);

        // Check if the wallet address is admin
        const adminAddress = await tempContract.admin();
        setIsAdmin(adminAddress.toLowerCase() === tempAddress.toLowerCase());
      } catch (error) {
        console.error("Error connecting wallet:", error);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  // Disconnect Wallet Function
  const disconnectWallet = () => {
    setProvider(null);
    setSigner(null);
    setContract(null);
    setWalletAddress(null);
    setIsAdmin(false);
    alert("Wallet disconnected!");
  };

  return (
    <>
      <Header
        connectWallet={connectWallet}
        disconnectWallet={disconnectWallet}
        walletAddress={walletAddress}
        isAdmin={isAdmin}
      />
      <div className="container">
        <Routes>
          {/* Main Page */}
          <Route
            path="/"
            element={<MainPage contract={contract} walletAddress={walletAddress} />}
          />

          {/* Admin Page - Protected Route */}
          <Route
            path="/admin"
            element={isAdmin ? <AdminPage contract={contract} /> : <Navigate to="/" />}
          />

          {/* Product Screen */}
          <Route
            path="/product/:id"
            element={<ProductScreen contract={contract} />}
          />
        </Routes>
      </div>
      <Footer />
    </>
  );
}

export default App;
