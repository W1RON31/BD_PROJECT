module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    fullName: { type: Sequelize.STRING(100), allowNull: false },
    phone: { type: Sequelize.STRING(25), allowNull: false, unique: true },
    email: { type: Sequelize.STRING(100), allowNull: true },
    bonusPoints: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 }
  });
  return Customer;
};
