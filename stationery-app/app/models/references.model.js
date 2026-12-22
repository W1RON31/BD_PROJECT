module.exports = (db) => {
  // Рекурсивная связь категорий
  db.categories.belongsTo(db.categories, {
    as: "parentCategory",
    foreignKey: "parentCategoryId",
    onDelete: "CASCADE"
  });

  // Категория -> Товар (1:N)
  db.categories.hasMany(db.products, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.products.belongsTo(db.categories, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });

  // Товар <-> Бренд (M:N)
  db.products.belongsToMany(db.brands, {
    through: db.productBrands,
    foreignKey: "productId",
    otherKey: "brandId"
  });
  db.brands.belongsToMany(db.products, {
    through: db.productBrands,
    foreignKey: "brandId",
    otherKey: "productId"
  });

  // Покупатель -> Заказ (1:N)
  db.customers.hasMany(db.orders, {
    foreignKey: { name: "customerId", allowNull: true },
    onDelete: "SET NULL"
  });
  db.orders.belongsTo(db.customers, {
    foreignKey: { name: "customerId", allowNull: true },
    onDelete: "SET NULL"
  });

  // Заказ <-> Товар (M:N)
  db.orders.belongsToMany(db.products, {
    through: db.orderItems,
    foreignKey: "orderId",
    otherKey: "productId"
  });
  db.products.belongsToMany(db.orders, {
    through: db.orderItems,
    foreignKey: "productId",
    otherKey: "orderId"
  });
};