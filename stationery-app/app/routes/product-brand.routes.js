module.exports = (app) => {
  const controller = require("../controllers/product-brand.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     ProductBrand:
   *       type: "object"
   *       properties:
   *         productId:
   *           type: "integer"
   *           example: 1
   *         brandId:
   *           type: "integer"
   *           example: 2
   *         brandOrder:
   *           type: "integer"
   *           example: 2
   */
  /**
   * @swagger
   * /api/product-brands:
   *   post:
   *     tags:
   *       - "Product brands"
   *     summary: "Create ProductBrand"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/ProductBrand"
   *           example:
   *             productId: 1
   *             brandId: 2
   *             brandOrder: 2
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/ProductBrand"
   *       '400':
   *         description: "Required fields are empty"
   *       '500':
   *         description: "Server error"
   */
  router.post("/", controller.create);
  /**
   * @swagger
   * /api/product-brands:
   *   get:
   *     tags:
   *       - "Product brands"
   *     summary: "Get all: Product brands"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               type: "array"
   *               items:
   *                 $ref: "#/components/schemas/ProductBrand"
   *       '500':
   *         description: "Server error"
   */
  router.get("/", controller.findAll);
  /**
   * @swagger
   * /api/product-brands/{productId}/{brandId}:
   *   get:
   *     tags:
   *       - "Product brands"
   *     summary: "Get ProductBrand by key"
   *     parameters:
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *       - in: "path"
   *         name: "brandId"
   *         required: true
   *         schema:
   *           type: "integer"
   *     responses:
   *       '200':
   *         description: "Success"
   *         content:
   *           application/json:
   *             schema:
   *               $ref: "#/components/schemas/ProductBrand"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.get("/:productId/:brandId", controller.findOne);
  /**
   * @swagger
   * /api/product-brands/{productId}/{brandId}:
   *   put:
   *     tags:
   *       - "Product brands"
   *     summary: "Update ProductBrand"
   *     parameters:
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *       - in: "path"
   *         name: "brandId"
   *         required: true
   *         schema:
   *           type: "integer"
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: "#/components/schemas/ProductBrand"
   *           example:
   *             brandOrder: 1
   *     responses:
   *       '200':
   *         description: "Success"
   *       '404':
   *         description: "Not found"
   *       '500':
   *         description: "Server error"
   */
  router.put("/:productId/:brandId", controller.update);
  /**
   * @swagger
   * /api/product-brands/{productId}/{brandId}:
   *   delete:
   *     tags:
   *       - "Product brands"
   *     summary: "Delete ProductBrand"
   *     parameters:
   *       - in: "path"
   *         name: "productId"
   *         required: true
   *         schema:
   *           type: "integer"
   *       - in: "path"
   *         name: "brandId"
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
  router.delete("/:productId/:brandId", controller.delete);
  /**
   * @swagger
   * /api/product-brands:
   *   delete:
   *     tags:
   *       - "Product brands"
   *     summary: "Delete all: Product brands"
   *     responses:
   *       '200':
   *         description: "Success"
   *       '500':
   *         description: "Server error"
   */
  router.delete("/", controller.deleteAll);

  app.use("/api/product-brands", router);
};
