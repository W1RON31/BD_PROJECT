module.exports = (app) => {
  const controller = require("../controllers/product.controller.js");
  const router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.delete("/", controller.deleteAll);

  router.get("/:id/categoryname", controller.getCategoryName);

  router.get("/:id/category", controller.getCategory);

  app.use("/api/products", router);
};
