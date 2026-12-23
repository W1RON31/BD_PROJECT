const db = require("../models");
const Customer = db.customers;
const Op = db.Sequelize.Op;

// Create
exports.create = (req, res) => {
  const required = ["fullName", "phone"];
  const empty = required.filter((field) => req.body?.[field] === undefined || req.body[field] === "");
  if (empty.length) {
    res.status(400).send({ message: `Fields can not be empty: ${empty.join(", ")}` });
    return;
  }

  Customer.create(req.body)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve all
exports.findAll = (req, res) => {
  const fullName = req.query.fullName;
  const condition = fullName ? { fullName: { [Op.iLike]: `%${fullName}%` } } : null;

  Customer.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve one by id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Customer.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Customer with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Update by id
exports.update = (req, res) => {
  const id = req.params.id;

  Customer.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Customer was updated successfully." });
      else res.status(404).send({ message: `Cannot update Customer with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete by id
exports.delete = (req, res) => {
  const id = req.params.id;

  Customer.destroy({ where: { id: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Customer was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete Customer with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete all
exports.deleteAll = (req, res) => {
  Customer.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} records were deleted successfully!` }))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Raw query: getOrders
exports.getOrders = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT o.* FROM orders o WHERE o.customer_id = :id ORDER BY o.order_date",
      {
        model: db.orders,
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
