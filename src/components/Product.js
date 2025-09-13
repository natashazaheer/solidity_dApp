import React from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import "./Product.css";

function Product({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="product-card-link">
      <Card className="my-3 p-3 rounded product-card">
        <Card.Img
          src={require(`../images/${product.imageName}`)}
          alt={product.name}
          className="product-card-image"
        />
        <Card.Body>
          <Card.Title as="div">
            <strong>{product.name}</strong>
          </Card.Title>
          <Card.Text as="h6">
            {product.price} Gwei
          </Card.Text>
          <Card.Text as="h6" className="text-muted">
            Trending Score: {product.trendingScore}
          </Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}

export default Product;
