import React, { useEffect, useState } from "react";
import Product from "./Product";
import { Container, Row, Col, Form } from "react-bootstrap";
import "./Product.css";
import "./MainPage.css";

function MainPage({ contract }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState("100");
  const [sortOrder, setSortOrder] = useState("highest");
  const [availability, setAvailability] = useState("all");

  // Fetch products from the contract
  useEffect(() => {
    const fetchProducts = async () => {
      if (contract) {
        try {
          const items = await contract.viewItems();
          const productArray = items[0].map((id, index) => ({
            id,
            name: items[1][index],
            price: parseInt(items[2][index], 10), // Ensure it's a number
            trendingScore: parseInt(items[3][index], 10),
            imageName: items[4][index],
            status: parseInt(items[7][index], 10), // Parse status properly
          }));
          setProducts(productArray);
          setFilteredProducts(productArray);
        } catch (error) {
          console.error("Error fetching products:", error);
        }
      }
    };
    fetchProducts();
  }, [contract]);

  // Filter and sort products based on user input
  useEffect(() => {
    let filtered = products.filter((product) => {
      const isInPriceRange =
        product.price >= parseInt(minPrice, 10) &&
        product.price <= parseInt(maxPrice, 10);

      const isAvailable =
        availability === "all" ||
        (availability === "available" && product.status === 0) ||
        (availability === "out-of-stock" && product.status === 1);

      return isInPriceRange && isAvailable;
    });

    if (sortOrder === "highest") {
      filtered.sort((a, b) => b.trendingScore - a.trendingScore);
    } else if (sortOrder === "lowest") {
      filtered.sort((a, b) => a.trendingScore - b.trendingScore);
    }

    setFilteredProducts(filtered);
  }, [minPrice, maxPrice, sortOrder, availability, products]);

  return (
    <Container>
      <div className="image-section">
        <img
          src={`${process.env.PUBLIC_URL}/title.jpeg`}
          alt="Title"
          className="title-image"
        />
      </div>
      <h2 className="main-page-title">Available Products</h2>
      <Form>
        <Row>
          <Col md={3}>
            <Form.Group>
              <Form.Label>Availability</Form.Label>
              <Form.Control
                as="select"
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="filter-input"
              >
                <option value="all">All Items</option>
                <option value="available">Available</option>
                <option value="out-of-stock">Out of Stock</option>
              </Form.Control>
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label>Trending Score</Form.Label>
              <Form.Control
                as="select"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="filter-input"
              >
                <option value="highest">Highest to Lowest</option>
                <option value="lowest">Lowest to Highest</option>
              </Form.Control>
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label>Min Price</Form.Label>
              <Form.Control
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                min="0"
                max="100"
                className="filter-input"
              />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group>
              <Form.Label>Max Price</Form.Label>
              <Form.Control
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                min="0"
                max="100"
                className="filter-input"
              />
            </Form.Group>
          </Col>
        </Row>
      </Form>
      <Row>
        {filteredProducts.map((product) => (
          <Col key={product.id} sm={12} md={6} lg={4} xl={3}>
            <Product product={product} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default MainPage;
