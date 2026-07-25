const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));

const products = [
  {
    id: 1,
    name: "Performance Testing Book",
    price: 29.99,
    stock: 100
  },
  {
    id: 2,
    name: "JMeter Training Course",
    price: 79.99,
    stock: 50
  },
  {
    id: 3,
    name: "QA Automation Toolkit",
    price: 49.99,
    stock: 75
  }
];

app.get("/health", (request, response) => {
  response.status(200).json({
    status: "UP",
    service: "performance-test-api",
    timestamp: new Date().toISOString()
  });
});

app.get("/api/products", (request, response) => {
  response.status(200).json({
    count: products.length,
    products
  });
});

app.get("/api/products/:id", (request, response) => {
  const productId = Number(request.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return response.status(404).json({
      error: "Product not found"
    });
  }

  return response.status(200).json(product);
});

app.post("/api/orders", (request, response) => {
  const { customerId, productId, quantity } = request.body;

  if (!customerId || !productId || !quantity) {
    return response.status(400).json({
      error: "customerId, productId, and quantity are required"
    });
  }

  const product = products.find((item) => item.id === Number(productId));

  if (!product) {
    return response.status(404).json({
      error: "Product not found"
    });
  }

  if (!Number.isInteger(quantity) || quantity < 1) {
    return response.status(400).json({
      error: "quantity must be a positive integer"
    });
  }

  if (quantity > product.stock) {
    return response.status(400).json({
      error: "Insufficient stock"
    });
  }

  const order = {
    orderId: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    customerId,
    productId: product.id,
    quantity,
    total: Number((product.price * quantity).toFixed(2)),
    status: "CREATED",
    createdAt: new Date().toISOString()
  };

  return response.status(201).json(order);
});

app.get("/api/simulate-delay", async (request, response) => {
  const requestedDelay = Number(request.query.ms) || 0;
  const delay = Math.min(Math.max(requestedDelay, 0), 3000);

  await new Promise((resolve) => setTimeout(resolve, delay));

  response.status(200).json({
    message: "Delayed response completed",
    delayMilliseconds: delay
  });
});

app.use((request, response) => {
  response.status(404).json({
    error: "Route not found"
  });
});

app.use((error, request, response, next) => {
  console.error(error);

  response.status(500).json({
    error: "Internal server error"
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Performance test API is running on http://localhost:${port}`);
});