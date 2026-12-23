module.exports = (app) => {
  const controller = require("../controllers/customer.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Customer:
   *       type: "object"
   *       properties:
   *         id:
   *           type: "integer"
   *           example: 1
   *         fullName:
   *           type: "string"
   *           example: "Petr Petrov"
   *         phone:
   *           type: "string"
   *           example: "+79991111111"
   *         email:
   *           type: "string"
   *           example: "petr@example.com"
   *         bonusPoints:
   *           type: "integer"
   *           example: 0
   */
  /**
   * @swagger
   * /api/customers:
   *   post:
   *     tags:
   *       - "Customers"
   *     summary: "Create Customer"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/Customer"
   *           example:
   *             fullName: "Petr Petrov"
   *             phone: "+79991111111"
   *             email: "petr@example.com"
   *             bonusPoints: 0
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/Customer"
   *       '400':
   *         description: "Required fields are empty"
   *       '500':
   *         description: "Server error"
   */
  router.post("/", controller.create);
  /**
   * @swagger
   * /api/customers:
   *   get:
   *     tags:
   *       - "Customers"
   *     summary: "Get all: Customers"
   *     parameters:
   *       - in: "query"
   *         name: "fullName"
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
   *                 $ref: "#/components/schemas/Customer"
   *       '500':
   *         description: "Server error"
   */
  router.get("/", controller.findAll);
  /**
   * @swagger
   * /api/customers/{id}:
   *   get:
   *     tags:
   *       - "Customers"
   *     summary: "Get Customer by key"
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
   *               $ref: "#/components/schemas/Customer"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id", controller.findOne);
  /**
   * @swagger
   * /api/customers/{id}:
   *   put:
   *     tags:
   *       - "Customers"
   *     summary: "Update Customer"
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
   *             $ref: "#/components/schemas/Customer"
   *           example:
   *             bonusPoints: 10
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
   * /api/customers/{id}:
   *   delete:
   *     tags:
   *       - "Customers"
   *     summary: "Delete Customer"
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
   * /api/customers:
   *   delete:
   *     tags:
   *       - "Customers"
   *     summary: "Delete all: Customers"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/", controller.deleteAll);

  /**
   * @swagger
   * /api/customers/{id}/orders:
   *   get:
   *     tags:
   *       - "Customers"
   *     summary: "Orders of the customer (raw query)"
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
   *                 $ref: "#/components/schemas/Order"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id/orders", controller.getOrders);

  app.use("/api/customers", router);
};
