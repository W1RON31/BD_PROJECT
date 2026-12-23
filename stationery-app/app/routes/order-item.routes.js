module.exports = (app) => {
  const controller = require("../controllers/order-item.controller.js");
  const router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:orderId/:productId", controller.findOne);
  router.put("/:orderId/:productId", controller.update);
  router.delete("/:orderId/:productId", controller.delete);
  router.delete("/", controller.deleteAll);

  app.use("/api/order-items", router);
};
