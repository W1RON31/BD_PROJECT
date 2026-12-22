module.exports = (sequelize, Sequelize) => {
  const Product = sequelize.define("product", {
    article: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    producer: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    description: {
      type: Sequelize.STRING(256),
      allowNull: true
    }
  });

  return Product;
};
