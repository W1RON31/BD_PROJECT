const db = require("../models");
const ProductBrand = db.productBrands;

// Create
exports.create = (req, res) => {
  const required = ["productId", "brandId"];
  const empty = required.filter((field) => req.body?.[field] === undefined || req.body[field] === "");
  if (empty.length) {
    res.status(400).send({ message: `Fields can not be empty: ${empty.join(", ")}` });
    return;
  }

  ProductBrand.create(req.body)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve all
exports.findAll = (req, res) => {
  const condition = null;

  ProductBrand.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Retrieve one by composite key
exports.findOne = (req, res) => {
  const { productId, brandId } = req.params;

  ProductBrand.findOne({ where: { productId, brandId } })
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find ProductBrand with productId=${productId}, brandId=${brandId}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Update by composite key
exports.update = (req, res) => {
  const { productId, brandId } = req.params;

  ProductBrand.update(req.body, { where: { productId, brandId } })
    .then(([num]) => {
      if (num === 1) res.send({ message: "ProductBrand was updated successfully." });
      else res.status(404).send({ message: `Cannot update ProductBrand with productId=${productId}, brandId=${brandId}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete by composite key
exports.delete = (req, res) => {
  const { productId, brandId } = req.params;

  ProductBrand.destroy({ where: { productId, brandId } })
    .then((num) => {
      if (num === 1) res.send({ message: "ProductBrand was deleted successfully!" });
      else res.status(404).send({ message: `Cannot delete ProductBrand with productId=${productId}, brandId=${brandId}.` });
    })
    .catch((err) => res.status(500).send({ message: err.message }));
};

// Delete all
exports.deleteAll = (req, res) => {
  ProductBrand.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} records were deleted successfully!` }))
    .catch((err) => res.status(500).send({ message: err.message }));
};
