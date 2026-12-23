const db = require("../models");
const Order = db.orders;
const Op = db.Sequelize.Op;

// Create
exports.create = (req, res) => {
  const required = ["orderDate", "orderTime", "paymentMethod", "status"];
  const empty = required.filter((field) => req.body?.[field] === undefined || req.body[field] === "");
  if (empty.length) {
    res.status(400).send({ message: `Fields can not be empty: ${empty.join(", ")}` });
    return;
  }

  Order.create(req.body)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve all
exports.findAll = (req, res) => {
  const status = req.query.status;
  const condition = status ? { status: { [Op.iLike]: `%${status}%` } } : null;

  Order.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve one by id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Order.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Order with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Update by id
exports.update = (req, res) => {
  const id = req.params.id;

  Order.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Order was updated successfully." });
      else res.status(404).send({ message: `Cannot update Order with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete by id
exports.delete = (req, res) => {
  const id = req.params.id;

  Order.destroy({ where: { id: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Order was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete Order with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete all
exports.deleteAll = (req, res) => {
  Order.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} records were deleted successfully!` }))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Raw query: getProducts
exports.getProducts = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT p.* FROM products p JOIN order_items oi ON p.id = oi.product_id WHERE oi.order_id = :id",
      {
        model: db.products,
        mapToModel: true,
        replacements: { id },
        type: db.Sequelize.QueryTypes.SELECT
      }
    )
    .then((result) => {
      res.send(result);
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};
