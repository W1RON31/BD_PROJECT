module.exports = (app) => {
  const controller = require("../controllers/product-brand.controller.js");
  const router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:productId/:brandId", controller.findOne);
  router.put("/:productId/:brandId", controller.update);
  router.delete("/:productId/:brandId", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/product-brands", router);
};
