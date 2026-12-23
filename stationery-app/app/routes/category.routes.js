module.exports = (app) => {
  const controller = require("../controllers/category.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Category:
   *       type: "object"
   *       properties:
   *         id:
   *           type: "integer"
   *           example: 1
   *         name:
   *           type: "string"
   *           example: "Notebooks"
   *         description:
   *           type: "string"
   *           example: "Paper notebooks"
   *         parentCategoryId:
   *           type: "integer"
   *           example: 1
   */
  /**
   * @swagger
   * /api/categories:
   *   post:
   *     tags:
   *       - "Categories"
   *     summary: "Create Category"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/Category"
   *           example:
   *             name: "Notebooks"
   *             description: "Paper notebooks"
   *             parentCategoryId: 1
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/Category"
   *       '400':
   *         description: "Required fields are empty"
   *       '500':
   *         description: "Server error"
   */
  router.post("/", controller.create);
  /**
   * @swagger
   * /api/categories:
   *   get:
   *     tags:
   *       - "Categories"
   *     summary: "Get all: Categories"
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
   *                 $ref: "#/components/schemas/Category"
   *       '500':
   *         description: "Server error"
   */
  router.get("/", controller.findAll);
  /**
   * @swagger
   * /api/categories/{id}:
   *   get:
   *     tags:
   *       - "Categories"
   *     summary: "Get Category by key"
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
  router.get("/:id", controller.findOne);
  /**
   * @swagger
   * /api/categories/{id}:
   *   put:
   *     tags:
   *       - "Categories"
   *     summary: "Update Category"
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
   *             $ref: "#/components/schemas/Category"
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
   * /api/categories/{id}:
   *   delete:
   *     tags:
   *       - "Categories"
   *     summary: "Delete Category"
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
   * /api/categories:
   *   delete:
   *     tags:
   *       - "Categories"
   *     summary: "Delete all: Categories"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/", controller.deleteAll);

  /**
   * @swagger
   * /api/categories/{id}/products:
   *   get:
   *     tags:
   *       - "Categories"
   *     summary: "Products of the category (raw query)"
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

  /**
   * @swagger
   * /api/categories/{id}/subcategories:
   *   get:
   *     tags:
   *       - "Categories"
   *     summary: "Subcategories of the category (raw query)"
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
   *                 $ref: "#/components/schemas/Category"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:id/subcategories", controller.getSubcategories);

  app.use("/api/categories", router);
};
