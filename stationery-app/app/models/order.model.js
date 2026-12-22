module.exports = (sequelize, Sequelize) => {
  const Order = sequelize.define("order", {
    orderDate: { type: Sequelize.DATEONLY, allowNull: false },
    orderTime: { type: Sequelize.TIME, allowNull: false },
    paymentTime: { type: Sequelize.TIME, allowNull: true },
    issueTime: { type: Sequelize.TIME, allowNull: true },
    paymentMethod: { type: Sequelize.STRING(30), allowNull: false },
    status: { type: Sequelize.STRING(25), allowNull: false }
  });
  return Order;
};
