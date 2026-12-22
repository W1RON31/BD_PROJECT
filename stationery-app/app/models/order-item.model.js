module.exports = (sequelize, Sequelize) => {
  const OrderItem = sequelize.define("order_item", {
    qty: { type: Sequelize.INTEGER, allowNull: false },
    unitPrice: { type: Sequelize.DECIMAL(10, 2), allowNull: false }
  });
  return OrderItem;
};
