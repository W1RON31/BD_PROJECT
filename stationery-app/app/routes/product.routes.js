module.exports = (app) => {
  const controller = require("../controllers/product.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Product:
   *       type: "object"
   *       properties:
   *         id:
   *           type: "integer"
   *           example: 1
   *         article:
   *           type: "string"
   *           example: "P-002"
   *         name:
   *           type: "string"
   *           example: "Ball pen"
   *         price:
   *           type: "number"
   *           example: 50
   *         stockQty:
   *           type: "integer"
   *           example: 100
   *         description:
   *           type: "string"
   *           example: "Blue ink"
   *         categoryId:
   *           type: "integer"
   *           example: 1
   */
  /**
   * @swagger
   * /api/products:
   *   post:
   *     tags:
   *       - "Products"
   *     summary: "Create Product"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/Product"
   *           example:
   *             article: "P-002"
   *             name: "Ball pen"
   *             price: 50
   *             stockQty: 100
   *             description: "Blue ink"
   *             categoryId: 1
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/Product"
   *       '400':
   *         description: "Required fields are empty"
   *       '500':
   *         description: "Server error"
   */
  router.post("/", controller.create);
  /**
   * @swagger
   * /api/products:
   *   get:
   *     tags:
   *       - "Products"
   *     summary: "Get all: Products"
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
   *                 $ref: "#/components/schemas/Product"
   *       '500':
   *         description: "Server error"
   */
  router.get("/", controller.findAll);
  /**
   * @swagger
   * /api/products/paged:
   *   get:
   *     tags:
   *       - "Products"
   *     summary: "Get a paged list of products"
   *     parameters:
   *       - in: "query"
   *         name: "page"
   *         required: false
   *         schema:
   *           type: "integer"
   *         description: "Page number"
   *       - in: "query"
   *         name: "size"
   *         required: false
   *         schema:
   *           type: "integer"
   *         description: "Page size"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               type: "object"
   *               properties:
   *                 totalItems:
   *                   type: "integer"
   *                 totalPages:
   *                   type: "integer"
   *                 currentPage:
   *                   type: "integer"
   *                 items:
   *                   type: "array"
   *                   items:
   *                     $ref: "#/components/schemas/Product"
   *       '500':
   *         description: "Server error"
   */
  router.get("/paged", controller.findAllPaged);
  /**
   * @swagger
   * /api/products/{id}:
   *   get:
   *     tags:
   *       - "Products"
   *     summary: "Get Product by key"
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
   *               $ref: "#/components/schemas/Product"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id", controller.findOne);
  /**
   * @swagger
   * /api/products/{id}:
   *   put:
   *     tags:
   *       - "Products"
   *     summary: "Update Product"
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
   *             $ref: "#/components/schemas/Product"
   *           example:
   *             price: 130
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
   * /api/products/{id}:
   *   delete:
   *     tags:
   *       - "Products"
   *     summary: "Delete Product"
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
   * /api/products:
   *   delete:
   *     tags:
   *       - "Products"
   *     summary: "Delete all: Products"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/", controller.deleteAll);

  /**
   * @swagger
   * /api/products/{id}/categoryname:
   *   get:
   *     tags:
   *       - "Products"
   *     summary: "Category name of the product (raw query)"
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
   *               type: "object"
   *               properties:
   *                 name:
   *                   type: "string"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id/categoryname", controller.getCategoryName);

  /**
   * @swagger
   * /api/products/{id}/category:
   *   get:
   *     tags:
   *       - "Products"
   *     summary: "Category of the product (raw query)"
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
   *               $ref: "#/components/schemas/Category"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id/category", controller.getCategory);

  app.use("/api/products", router);
};
