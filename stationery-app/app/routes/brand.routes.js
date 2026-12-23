module.exports = (app) => {
  const controller = require("../controllers/brand.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Brand:
   *       type: "object"
   *       properties:
   *         id:
   *           type: "integer"
   *           example: 1
   *         name:
   *           type: "string"
   *           example: "Erich Krause"
   *         country:
   *           type: "string"
   *           example: "Russia"
   *         description:
   *           type: "string"
   *           example: "Stationery brand"
   */
  /**
   * @swagger
   * /api/brands:
   *   post:
   *     tags:
   *       - "Brands"
   *     summary: "Create Brand"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/Brand"
   *           example:
   *             name: "Erich Krause"
   *             country: "Russia"
   *             description: "Stationery brand"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/Brand"
   *       '400':
   *         description: "Required fields are empty"
   *       '500':
   *         description: "Server error"
   */
  router.post("/", controller.create);
  /**
   * @swagger
   * /api/brands:
   *   get:
   *     tags:
   *       - "Brands"
   *     summary: "Get all: Brands"
   *     parameters:
   *       - in: "query"
   *         name: "name"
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
   *                 $ref: "#/components/schemas/Brand"
   *       '500':
   *         description: "Server error"
   */
  router.get("/", controller.findAll);
  /**
   * @swagger
   * /api/brands/{id}:
   *   get:
   *     tags:
   *       - "Brands"
   *     summary: "Get Brand by key"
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
   *               $ref: "#/components/schemas/Brand"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id", controller.findOne);
  /**
   * @swagger
   * /api/brands/{id}:
   *   put:
   *     tags:
   *       - "Brands"
   *     summary: "Update Brand"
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
   *             $ref: "#/components/schemas/Brand"
   *           example:
   *             description: "New description"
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
   * /api/brands/{id}:
   *   delete:
   *     tags:
   *       - "Brands"
   *     summary: "Delete Brand"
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
   * /api/brands:
   *   delete:
   *     tags:
   *       - "Brands"
   *     summary: "Delete all: Brands"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/", controller.deleteAll);

  /**
   * @swagger
   * /api/brands/{id}/products:
   *   get:
   *     tags:
   *       - "Brands"
   *     summary: "Products of the brand (raw query)"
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

  app.use("/api/brands", router);
};
