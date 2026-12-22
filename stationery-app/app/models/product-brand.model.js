module.exports = (sequelize, Sequelize) => {
  const ProductBrand = sequelize.define("product_brand", {
    brandOrder: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 }
  });
  return ProductBrand;
};
