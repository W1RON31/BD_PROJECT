module.exports = (sequelize, Sequelize) => {
  const Brand = sequelize.define("brand", {
    name: { type: Sequelize.STRING(80), allowNull: false, unique: true },
    country: { type: Sequelize.STRING(50), allowNull: true },
    description: { type: Sequelize.STRING(400), allowNull: true }
  });
  return Brand;
};
