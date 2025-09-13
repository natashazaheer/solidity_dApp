import React, { useState } from "react";
import "./AdminPage.css";
import Header from "./Header";


function AdminPage({ contract }) {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImage, setProductImage] = useState("");

  const [productIdLifecycle, setProductIdLifecycle] = useState("");
  const [productIdPrice, setProductIdPrice] = useState("");
  const [productIdStatus, setProductIdStatus] = useState("");
  const [productIdTrending, setProductIdTrending] = useState("");
  const [productIdSpecific, setProductIdSpecific] = useState("");

  const [lifecycleUpdate, setLifecycleUpdate] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newStatus, setNewStatus] = useState("");
  const [trendingScore, setTrendingScore] = useState("");

  const [items, setItems] = useState([]);
  const [specificItem, setSpecificItem] = useState(null);
  const [lifecycle, setLifecycle] = useState("");
  const [errors, setErrors] = useState({});

  // Validate inputs
  const validateInputs = (fields) => {
    const newErrors = {};
    if (fields.includes("productName") && !productName) {
      newErrors.productName = "   Required";
    }
    if (fields.includes("productPrice") && (!productPrice || isNaN(productPrice))) {
      newErrors.productPrice = "   Invalid number";
    }
    if (fields.includes("productImage") && !productImage) {
      newErrors.productImage = "   Required";
    }
    if (fields.includes("productIdLifecycle") && (!productIdLifecycle || isNaN(productIdLifecycle))) {
      newErrors.productIdLifecycle = "   Invalid ID";
    }
    if (fields.includes("productIdPrice") && (!productIdPrice || isNaN(productIdPrice))) {
      newErrors.productIdPrice = "   Invalid ID";
    }
    if (fields.includes("productIdStatus") && (!productIdStatus || isNaN(productIdStatus))) {
      newErrors.productIdStatus = "   Invalid ID";
    }
    if (fields.includes("productIdTrending") && (!productIdTrending || isNaN(productIdTrending))) {
      newErrors.productIdTrending = "   Invalid ID";
    }
    if (fields.includes("productIdSpecific") && (!productIdSpecific || isNaN(productIdSpecific))) {
      newErrors.productIdSpecific = "   Invalid ID";
    }
    if (fields.includes("lifecycleUpdate") && !lifecycleUpdate) {
      newErrors.lifecycleUpdate = "   Required";
    }
    if (fields.includes("newPrice") && (!newPrice || isNaN(newPrice))) {
      newErrors.newPrice = "   Invalid number";
    }
    if (fields.includes("newStatus") && newStatus === "") {
      newErrors.newStatus = "   Required";
    }
    if (fields.includes("trendingScore") && (!trendingScore || isNaN(trendingScore))) {
      newErrors.trendingScore = "   Invalid number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Add Product
  const addProduct = async () => {
    if (!validateInputs(["productName", "productPrice", "productImage"])) return;
    if (contract) {
      try {
        const tx = await contract.addItem(productName, productPrice, productImage);
        await tx.wait();
        alert("Product added successfully!");
        setProductName("");
        setProductPrice("");
        setProductImage("");
        setErrors({});
      } catch (error) {
        console.error("Error adding product:", error);
      }
    }
  };

  // Update Lifecycle
  const updateLifecycle = async () => {
    if (!validateInputs(["productIdLifecycle", "lifecycleUpdate"])) return;
    if (contract) {
      try {
        const tx = await contract.addLifecycle(productIdLifecycle, lifecycleUpdate);
        await tx.wait();
        alert("Lifecycle updated successfully!");
        setProductIdLifecycle("");
        setLifecycleUpdate("");
        setErrors({});
      } catch (error) {
        console.error("Error updating lifecycle:", error);
      }
    }
  };

  // Change Price
  const changePrice = async () => {
    if (!validateInputs(["productIdPrice", "newPrice"])) return;
    if (contract) {
      try {
        const tx = await contract.changePrice(productIdPrice, newPrice);
        await tx.wait();
        alert("Price updated successfully!");
        setProductIdPrice("");
        setNewPrice("");
        setErrors({});
      } catch (error) {
        console.error("Error changing price:", error);
      }
    }
  };

  // Change Status
  const changeStatus = async () => {
    if (!validateInputs(["productIdStatus", "newStatus"])) return;
    if (contract) {
      try {
        const tx = await contract.changeStatus(productIdStatus, newStatus);
        await tx.wait();
        alert("Status updated successfully!");
        setProductIdStatus("");
        setNewStatus("");
        setErrors({});
      } catch (error) {
        console.error("Error changing status:", error);
      }
    }
  };

  // Update Trending Score
  const updateTrendingScore = async () => {
    if (!validateInputs(["productIdTrending", "trendingScore"])) return;
    if (contract) {
      try {
        const tx = await contract.updateTrendingScore(productIdTrending, trendingScore);
        await tx.wait();
        alert("Trending score updated successfully!");
        setProductIdTrending("");
        setTrendingScore("");
        setErrors({});
      } catch (error) {
        console.error("Error updating trending score:", error);
      }
    }
  };

  // View All Items
  const viewItems = async () => {
    if (contract) {
      try {
        const itemsData = await contract.viewItems();
        const formattedItems = itemsData[0].map((id, index) => ({
          id,
          name: itemsData[1][index],
          price: itemsData[2][index],
          trendingScore: itemsData[3][index],
          image: itemsData[4][index],
          timestamp: itemsData[5][index],
          owner: itemsData[6][index],
          status: itemsData[7][index] == 1 ?  "Out of Stock": "Available",
        }));
        setItems(formattedItems);
      } catch (error) {
        console.error("Error viewing items:", error);
      }
    }
  };

  // View Specific Item
  const viewSpecificItem = async () => {
    if (!validateInputs(["productIdSpecific"])) return;
    if (contract) {
      try {
        const itemDetails = await contract.viewItemDetails(productIdSpecific);
        setSpecificItem({
          name: itemDetails.name,
          price: itemDetails.price,
          owner: itemDetails.owner,
          status: itemDetails.status == 0 ? "Available" : "Out of Stock",
          timestamp: itemDetails.timestamp,
          trendingScore: itemDetails.trendingScore,
          image: itemDetails.image,
        });
        setErrors({});
      } catch (error) {
        console.error("Error viewing specific item:", error);
      }
    }
  };

  // View Lifecycle
  const viewLifecycle = async () => {
    if (!validateInputs(["productIdLifecycle"])) return;
    if (contract) {
      try {
        const lifecycleData = await contract.viewLifeCycle(productIdLifecycle);
        setLifecycle(lifecycleData);
        setErrors({});
      } catch (error) {
        console.error("Error viewing lifecycle:", error);
      }
    }
  };

  return (

    
    <div className="admin-panel">

      
      <h2>Admin Panel</h2>
  
      {/* Add Product Section */}
      <div className="admin-section">
        <h3>Add Product</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productName}</span>
        </div>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product Price (Gwei)"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productPrice}</span>
        </div>
        <div className="input-group">
          <input
            type="text"
            placeholder="Image Name"
            value={productImage}
            onChange={(e) => setProductImage(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productImage}</span>
        </div>
        <button onClick={addProduct} className="admin-button">
          Add Product
        </button>
      </div>
  
      {/* Update Lifecycle Section */}
      <div className="admin-section">
        <h3>Update Lifecycle</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product ID"
            value={productIdLifecycle}
            onChange={(e) => setProductIdLifecycle(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productIdLifecycle}</span>
        </div>
        <div className="input-group">
          <input
            type="text"
            placeholder="Lifecycle Update"
            value={lifecycleUpdate}
            onChange={(e) => setLifecycleUpdate(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.lifecycleUpdate}</span>
        </div>
        <button onClick={updateLifecycle} className="admin-button">
          Update Lifecycle
        </button>
      </div>
  
      {/* Change Price Section */}
      <div className="admin-section">
        <h3>Change Price</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product ID"
            value={productIdPrice}
            onChange={(e) => setProductIdPrice(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productIdPrice}</span>
        </div>
        <div className="input-group">
          <input
            type="text"
            placeholder="New Price (Gwei)"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.newPrice}</span>
        </div>
        <button onClick={changePrice} className="admin-button">
          Change Price
        </button>
      </div>
  
      {/* Change Status Section */}
      <div className="admin-section">
        <h3>Change Status</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product ID"
            value={productIdStatus}
            onChange={(e) => setProductIdStatus(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productIdStatus}</span>
        </div>
        <div className="input-group">
          <select
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value)}
            className="admin-input"
          >
            <option value="">Select Status</option>
            <option value="0">Available</option>
            <option value="1">Out of Stock</option>
          </select>
          <span className="error">{errors.newStatus}</span>
        </div>
        <button onClick={changeStatus} className="admin-button">
          Change Status
        </button>
      </div>
  
      {/* Update Trending Score Section */}
      <div className="admin-section">
        <h3>Update Trending Score</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product ID"
            value={productIdTrending}
            onChange={(e) => setProductIdTrending(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productIdTrending}</span>
        </div>
        <div className="input-group">
          <input
            type="text"
            placeholder="Trending Score"
            value={trendingScore}
            onChange={(e) => setTrendingScore(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.trendingScore}</span>
        </div>
        <button onClick={updateTrendingScore} className="admin-button">
          Update Trending Score
        </button>
      </div>
  
      {/* View All Items Section */}
      <div className="admin-section">
        <h3>View All Items</h3>
        <button onClick={viewItems} className="admin-button">
          View Items
        </button>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Status</th>
              <th>Image Name</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.status}</td>
                <td>{item.image}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
  
      {/* View Specific Item Section */}
      <div className="admin-section">
        <h3>View Specific Item</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product ID"
            value={productIdSpecific}
            onChange={(e) => setProductIdSpecific(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productIdSpecific}</span>
        </div>
        <button onClick={viewSpecificItem} className="admin-button">
          View Item
        </button>
        {specificItem && (
          <div className="admin-item-details">
            <p>
              <strong>Name:</strong> {specificItem.name}
            </p>
            <p>
              <strong>Price:</strong> {specificItem.price}
            </p>
            <p>
              <strong>Status:</strong> {specificItem.status}
            </p>
            <p>
              <strong>Image:</strong> {specificItem.image}
            </p>
          </div>
        )}
      </div>
  
      {/* View Lifecycle Section */}
      <div className="admin-section">
        <h3>View Lifecycle</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Product ID"
            value={productIdLifecycle}
            onChange={(e) => setProductIdLifecycle(e.target.value)}
            className="admin-input"
          />
          <span className="error">{errors.productIdLifecycle}</span>
        </div>
        <button onClick={viewLifecycle} className="admin-button">
          View Lifecycle
        </button>
        {lifecycle && (
          <div className="admin-lifecycle-details">
            <p>
              <strong>Lifecycle:</strong> {lifecycle}
            </p>
          </div>
        )}
      </div>
    </div>
  );
  
}

export default AdminPage;
