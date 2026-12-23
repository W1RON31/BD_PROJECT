module.exports = (app) => {
  const controller = require("../controllers/order-item.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     OrderItem:
   *       type: "object"
   *       properties:
   *         orderId:
   *           type: "integer"
   *           example: 1
   *         productId:
   *           type: "integer"
   *           example: 2
   *         qty:
   *           type: "integer"
   *           example: 3
   *         unitPrice:
   *           type: "number"
   *           example: 50
   */
  /**
   * @swagger
   * /api/order-items:
   *   post:
   *     tags:
   *       - "Order items"
   *     summary: "Create OrderItem"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/OrderItem"
   *           example:
   *             orderId: 1
   *             productId: 2
   *             qty: 3
   *             unitPrice: 50
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/OrderItem"
   *       '400':
   *         description: "Required fields are empty"
   *       '500':
   *         description: "Server error"
   */
  router.post("/", controller.create);
  /**
   * @swagger
   * /api/order-items:
   *   get:
   *     tags:
   *       - "Order items"
   *     summary: "Get all: Order items"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               type: "array"
   *               items:
   *                 $ref: "#/components/schemas/OrderItem"
   *       '500':
   *         description: "Server error"
   */
  router.get("/", controller.findAll);
  /**
   * @swagger
   * /api/order-items/{orderId}/{productId}:
   *   get:
   *     tags:
   *       - "Order items"
   *     summary: "Get OrderItem by key"
   *     parameters:
   *       - in: "path"
   *         name: "orderId"
   *         required: true
   *         schema:
   *           type: "integer"
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/OrderItem"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:orderId/:productId", controller.findOne);
  /**
   * @swagger
   * /api/order-items/{orderId}/{productId}:
   *   put:
   *     tags:
   *       - "Order items"
   *     summary: "Update OrderItem"
   *     parameters:
   *       - in: "path"
   *         name: "orderId"
   *         required: true
   *         schema:
   *           type: "integer"
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/OrderItem"
   *           example:
   *             qty: 5
   *     responses:
   *       '200':
   *         description: "Success"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.put("/:orderId/:productId", controller.update);
  /**
   * @swagger
   * /api/order-items/{orderId}/{productId}:
   *   delete:
   *     tags:
   *       - "Order items"
   *     summary: "Delete OrderItem"
   *     parameters:
   *       - in: "path"
   *         name: "orderId"
   *         required: true
   *         schema:
   *           type: "integer"
   *       - in: "path"
   *         name: "productId"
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
  router.delete("/:orderId/:productId", controller.delete);
  /**
   * @swagger
   * /api/order-items:
   *   delete:
   *     tags:
   *       - "Order items"
   *     summary: "Delete all: Order items"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/order-items", router);
};
