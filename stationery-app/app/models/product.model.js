module.exports = (sequelize, Sequelize) => {
  const Product = sequelize.define("product", {
    article: { type: Sequelize.STRING(40), allowNull: false, unique: true },
    name: { type: Sequelize.STRING(100), allowNull: false },
    price: { type: Sequelize.DECIMAL(10, 2), allowNull: false },
    stockQty: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
    description: { type: Sequelize.STRING(300), allowNull: true }
  });
  return Product;
};
