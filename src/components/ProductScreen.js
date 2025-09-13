import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { useParams } from "react-router-dom";
import { Row, Col, Image, Button, Container } from "react-bootstrap";
import { parseUnits } from "ethers"; // Import the updated parseUnits directly
import "./ProductScreen.css";

function ProductScreen({ contract }) {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [lifecycle, setLifecycle] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchProductDetails = async () => {
      if (contract) {
        try {
          const productDetails = await contract.viewItemDetails(id);
          const lifecycleData = await contract.viewLifeCycle(id);

          setProduct({
            name: productDetails.name,
            price: Number(productDetails.price),
            owner: productDetails.owner,
            status: Number(productDetails.status),
            timestamp: Number(productDetails.timestamp),
            trendingScore: Number(productDetails.trendingScore),
            image: productDetails.image,
          });

          setLifecycle(lifecycleData);
        } catch (error) {
          console.error("Error fetching product details:", error);
        }
      }
    };

    fetchProductDetails();
  }, [contract, id]);

  const handleBuyItem = async () => {
    try {
      if (!contract) {
        alert("Contract is not loaded. Please try again.");
        return;
      }

      setIsLoading(true); // Indicate loading state

      // Convert the price to Wei before sending the transaction
      const priceInWei = parseUnits(product.price.toString(), "gwei");
      console.log("Sending transaction with value (Wei):", priceInWei.toString());

      const tx = await contract.buyItem(id, { value: priceInWei });
      await tx.wait();

      alert("Purchase successful!");
      setIsLoading(false); // Reset loading state
    } catch (error) {
      console.error("Error purchasing item:", error);
      alert(`Error purchasing item: ${error.message || "Please try again."}`);
      setIsLoading(false); // Reset loading state
    }
  };

  const imagePath = product.image
    ? `${process.env.PUBLIC_URL}/images/${product.image}`
    : `${process.env.PUBLIC_URL}/images/a.jpeg`;

  return (
    <Container>
      <Row>
        <Col md={6}>
          <Image
            src={imagePath}
            alt={product.name || "Product Image"}
            fluid
            className="product-image"
            onError={(e) => {
              console.error("Image not found:", e.target.src);
              e.target.src = `${process.env.PUBLIC_URL}/images/a.jpeg`;
            }}
          />
        </Col>
        <Col md={6}>
          <h4 className="product-details">{product.name}</h4>
          <div className="product-lifecycle">
            <strong>Lifecycle:</strong> {lifecycle || "No lifecycle updates available"}
          </div>
          <div className="divider"></div>
          <div className="product-details">
            <Row>
              <Col>Status:</Col>
              <Col>{product.status === 0 ? "Available" : "Out of Stock"}</Col>
            </Row>
          </div>
          <div className="product-details">
            <Row>
              <Col>Trending Score:</Col>
              <Col>
                <strong>{product.trendingScore}</strong>
              </Col>
            </Row>
          </div>
          <div className="product-details">
            <Row>
              <Col>Added on:</Col>
              <Col>
                {new Date(product.timestamp * 1000).toLocaleDateString()}{" "}
                {new Date(product.timestamp * 1000).toLocaleTimeString()}
              </Col>
            </Row>
          </div>
          <div className="product-details">
            <Row>
              <Col>Price:</Col>
              <Col>
                <strong>{product.price} Gwei</strong>
              </Col>
            </Row>
          </div>
          <div className="product-details">
            <Button
              className="btn btn-lilac btn-block"
              onClick={handleBuyItem}
              type="button"
              disabled={product.status === 1 || isLoading}
            >
              {isLoading ? "Processing..." : "Buy Item!"}
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

// Define prop types
ProductScreen.propTypes = {
  contract: PropTypes.shape({
    viewItemDetails: PropTypes.func.isRequired,
    viewLifeCycle: PropTypes.func.isRequired,
    buyItem: PropTypes.func.isRequired,
  }).isRequired,
};

export default ProductScreen;
