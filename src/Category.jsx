import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import axios from "axios";
import "./Category.css";

const Category = () => {
  const [products, setProducts] = useState([]); // original API data
  const [filteredProducts, setFilteredProducts] = useState([]); //filtered data

  const filterResult = (category) => {
    if (category === "all") {
      setProducts(filteredProducts);
    } else {
      const result = filteredProducts.filter(
        (item) => item.category === category
      );
      setProducts(result);
    }
  };

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        setProducts(response.data);
        setFilteredProducts(response.data);
      } catch (err) {
        console.log("Error", err);
      }
    };
    getProducts();
  }, []);

  return (
    <div>
      <h1 className="text-center text-info">Let's Shop</h1>
      <div className="container-fluid mx-2">
        <div className="row mt-5 mx-2">
          <div className="col-md-3">
            <button
              onClick={() => filterResult("men's clothing")}
              className="btn btn-primary w-75 mb-4"
            >
              Men
            </button>
            <button
              onClick={() => filterResult("women's clothing")}
              className="btn btn-primary w-75 mb-4"
            >
              Women
            </button>
            <button
              onClick={() => filterResult("electronics")}
              className="btn btn-primary w-75 mb-4"
            >
              Electronics
            </button>
            <button
              onClick={() => filterResult("jewelery")}
              className="btn btn-primary w-75 mb-4"
            >
              Jewellery
            </button>

            <button
              onClick={() => filterResult("all")}
              className="btn btn-primary w-75 mb-4"
            >
              All
            </button>
          </div>
          <div className="col-md-9">
            <div className="row">
              {products.map((item) => (
                <div key={item.id} className="col-md-3 col-sm-6 mb-4">
                  <Card className="shadow-sm product-card">
                    <Card.Img
                      className="product-image"
                      variant="top"
                      src={item.image}
                    />

                    <Card.Body>
                      <Card.Title className="product-title">
                        {item.title.substring(0, 40)}...
                      </Card.Title>

                      <Card.Text className="product-price">
                        ₹ {item.price}
                      </Card.Text>

                      <Card.Text className="product-desc">
                        {item.description.substring(0, 60)}...
                      </Card.Text>

                      <Button className="w-100 btn-sm" variant="primary">
                        Buy Now
                      </Button>
                    </Card.Body>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
