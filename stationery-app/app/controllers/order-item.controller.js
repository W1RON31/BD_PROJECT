const db = require("../models");
const OrderItem = db.orderItems;

// Create
exports.create = (req, res) => {
  const required = ["orderId", "productId", "qty", "unitPrice"];
  const empty = required.filter((field) => req.body?.[field] === undefined || req.body[field] === "");
  if (empty.length) {
    res.status(400).send({ message: `Fields can not be empty: ${empty.join(", ")}` });
    return;
  }

  OrderItem.create(req.body)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve all
exports.findAll = (req, res) => {
  const condition = null;

  OrderItem.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve one by composite key
exports.findOne = (req, res) => {
  const { orderId, productId } = req.params;

  OrderItem.findOne({ where: { orderId, productId } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find OrderItem with orderId=${orderId}, productId=${productId}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Update by composite key
exports.update = (req, res) => {
  const { orderId, productId } = req.params;

  OrderItem.update(req.body, { where: { orderId, productId } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "OrderItem was updated successfully." });
      else res.status(404).send({ message: `Cannot update OrderItem with orderId=${orderId}, productId=${productId}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete by composite key
exports.delete = (req, res) => {
  const { orderId, productId } = req.params;

  OrderItem.destroy({ where: { orderId, productId } })
    .then((num) => {
      if (num === 1) res.send({ message: "OrderItem was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete OrderItem with orderId=${orderId}, productId=${productId}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete all
exports.deleteAll = (req, res) => {
  OrderItem.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} records were deleted successfully!` }))
    .catch((err) => res.status(500).send({ message: err.message }));
};
