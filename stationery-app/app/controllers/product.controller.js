const db = require("../models");
const Product = db.products;
const Op = db.Sequelize.Op;

// Create
exports.create = (req, res) => {
  const required = ["article", "name", "price", "categoryId"];
  const empty = required.filter((field) => req.body?.[field] === undefined || req.body[field] === "");
  if (empty.length) {
    res.status(400).send({ message: `Fields can not be empty: ${empty.join(", ")}` });
    return;
  }

  Product.create(req.body)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve all
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Product.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve one by id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Product.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Product with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Update by id
exports.update = (req, res) => {
  const id = req.params.id;

  Product.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "Product was updated successfully." });
      else res.status(404).send({ message: `Cannot update Product with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete by id
exports.delete = (req, res) => {
  const id = req.params.id;

  Product.destroy({ where: { id: id } })
    .then((num) => {
      if (num === 1) res.send({ message: "Product was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete Product with id=${id}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete all
exports.deleteAll = (req, res) => {
  Product.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} records were deleted successfully!` }))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Raw query: category name of the product
exports.getCategoryName = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT c.name FROM categories c JOIN products p ON c.id = p.category_id WHERE p.id = :id",
      { replacements: { id }, type: db.Sequelize.QueryTypes.SELECT }
    )
    .then((result) => {
      if (!result.length) {
        res.status(404).send({ message: `Product with id=${id} not found.` });
        return;
      }
      res.send({ name: result[0].name });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Raw query: getCategory
exports.getCategory = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT c.* FROM categories c JOIN products p ON c.id = p.category_id WHERE p.id = :id",
      {
        model: db.categories,
        mapToModel: true,
        replacements: { id },
        type: db.Sequelize.QueryTypes.SELECT
      }
    )
    .then((result) => {
      if (!result.length) {
        res.status(404).send({ message: `Nothing found for id=${id}.` });
        return;
      }
      res.send(result[0]);
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve a page of products
exports.findAllPaged = async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const size = Math.max(parseInt(req.query.size) || 10, 1);
  const offset = (page - 1) * size;

  try {
    const { count, rows } = await Product.findAndCountAll({
      limit: size,
      offset: offset,
      order: [["id", "ASC"]]
    });

    res.json({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
