module.exports = (sequelize, Sequelize) => {
  const Category = sequelize.define("category", {
    name: { type: Sequelize.STRING(60), allowNull: false, unique: true },
    description: { type: Sequelize.STRING(400), allowNull: true },
    parentCategoryId: { type: Sequelize.INTEGER, allowNull: true }
  });
  Category.belongsTo(Category, {
    as: "parentCategory",
    foreignKey: "parentCategoryId",
    onDelete: "CASCADE"
  });
  return Category;
};
