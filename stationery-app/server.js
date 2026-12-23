require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();
app.use(cors({ origin: "http://localhost:8081" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize
  .sync()
  .then(() => console.log("Synced db."))
  .catch((err) => console.log("Failed to sync db: " + err.message));

// Swagger setup
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Stationery-APP API",
      version: "1.0.0",
      description: "API documentation for stationery-app"
    },
    servers: [{ url: `http://localhost:${process.env.NODE_LOCAL_PORT || 6868}` }]
  },
  apis: ["./app/routes/*.routes.js"]
};
const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to stationery-app application." });
});

require("./app/routes/category.routes.js")(app);
require("./app/routes/brand.routes.js")(app);
require("./app/routes/product.routes.js")(app);
require("./app/routes/customer.routes.js")(app);
require("./app/routes/order.routes.js")(app);
require("./app/routes/product-brand.routes.js")(app);
require("./app/routes/order-item.routes.js")(app);

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}.`));
