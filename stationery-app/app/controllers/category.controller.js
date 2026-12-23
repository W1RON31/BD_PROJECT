const db = require("../models");
const Category = db.categories;
const Op = db.Sequelize.Op;

// Create
exports.create = (req, res) => {
  const required = ["name"];
  const empty = required.filter((field) => req.body?.[field] === undefined || req.body[field] === "");
  if (empty.length) {
    res.status(400).send({ message: `Fields can not be empty: ${empty.join(", ")}` });
    return;
  }

  Category.create(req.body)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve all
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Category.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve one by id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Category.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Category with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Update by id
exports.update = (req, res) => {
  const id = req.params.id;

  Category.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Category was updated successfully." });
      else res.status(404).send({ message: `Cannot update Category with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete by id
exports.delete = (req, res) => {
  const id = req.params.id;

  Category.destroy({ where: { id: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Category was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete Category with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete all
exports.deleteAll = (req, res) => {
  Category.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} records were deleted successfully!` }))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Raw query: getProducts
exports.getProducts = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT p.* FROM products p WHERE p.category_id = :id ORDER BY p.name",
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

// Raw query: getSubcategories
exports.getSubcategories = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT c.* FROM categories c WHERE c.parent_category_id = :id ORDER BY c.name",
      {
        model: db.categories,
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
