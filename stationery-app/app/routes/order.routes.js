module.exports = (app) => {
  const controller = require("../controllers/order.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Order:
   *       type: "object"
   *       properties:
   *         id:
   *           type: "integer"
   *           example: 1
   *         orderDate:
   *           type: "string"
   *           example: "2026-12-23"
   *         orderTime:
   *           type: "string"
   *           example: "14:30"
   *         paymentMethod:
   *           type: "string"
   *           example: "card"
   *         status:
   *           type: "string"
   *           example: "new"
   *         customerId:
   *           type: "integer"
   *           example: 1
   */
  /**
   * @swagger
   * /api/orders:
   *   post:
   *     tags:
   *       - "Orders"
   *     summary: "Create Order"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/Order"
   *           example:
   *             orderDate: "2026-12-23"
   *             orderTime: "14:30"
   *             paymentMethod: "card"
   *             status: "new"
   *             customerId: 1
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/Order"
   *       '400':
   *         description: "Required fields are empty"
   *       '500':
   *         description: "Server error"
   */
  router.post("/", controller.create);
  /**
   * @swagger
   * /api/orders:
   *   get:
   *     tags:
   *       - "Orders"
   *     summary: "Get all: Orders"
   *     parameters:
   *       - in: "query"
   *         name: "status"
   *         required: false
   *         schema:
   *           type: "string"
   *         description: "Search by substring"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               type: "array"
   *               items:
   *                 $ref: "#/components/schemas/Order"
   *       '500':
   *         description: "Server error"
   */
  router.get("/", controller.findAll);
  /**
   * @swagger
   * /api/orders/{id}:
   *   get:
   *     tags:
   *       - "Orders"
   *     summary: "Get Order by key"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/Order"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id", controller.findOne);
  /**
   * @swagger
   * /api/orders/{id}:
   *   put:
   *     tags:
   *       - "Orders"
   *     summary: "Update Order"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/Order"
   *           example:
   *             status: "paid"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.put("/:id", controller.update);
  /**
   * @swagger
   * /api/orders/{id}:
   *   delete:
   *     tags:
   *       - "Orders"
   *     summary: "Delete Order"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/:id", controller.delete);
  /**
   * @swagger
   * /api/orders:
   *   delete:
   *     tags:
   *       - "Orders"
   *     summary: "Delete all: Orders"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/", controller.deleteAll);

  /**
   * @swagger
   * /api/orders/{id}/products:
   *   get:
   *     tags:
   *       - "Orders"
   *     summary: "Products of the order (raw query)"
   *     parameters:
   *       - in: "path"
   *         name: "id"
   *         required: true
   *         schema:
   *           type: "integer"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               type: "array"
   *               items:
   *                 $ref: "#/components/schemas/Product"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id/products", controller.getProducts);

  app.use("/api/orders", router);
};
