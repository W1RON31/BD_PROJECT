const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  port: dbConfig.PORT,
  dialect: dbConfig.dialect,
  pool: dbConfig.pool
});
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.categories = require("./category.model.js")(sequelize, Sequelize);
db.brands = require("./brand.model.js")(sequelize, Sequelize);
db.products = require("./product.model.js")(sequelize, Sequelize);
db.customers = require("./customer.model.js")(sequelize, Sequelize);
db.orders = require("./order.model.js")(sequelize, Sequelize);
db.productBrands = require("./product-brand.model.js")(sequelize, Sequelize);
db.orderItems = require("./order-item.model.js")(sequelize, Sequelize);

db.categories.hasMany(db.products, { foreignKey: { name: "categoryId", allowNull: false }, onDelete: "RESTRICT" });
db.products.belongsTo(db.categories, { foreignKey: { name: "categoryId", allowNull: false }, onDelete: "RESTRICT" });

db.products.belongsToMany(db.brands, { through: db.productBrands, foreignKey: "productId", otherKey: "brandId" });
db.brands.belongsToMany(db.products, { through: db.productBrands, foreignKey: "brandId", otherKey: "productId" });

db.customers.hasMany(db.orders, { foreignKey: { name: "customerId", allowNull: true }, onDelete: "SET NULL" });
db.orders.belongsTo(db.customers, { foreignKey: { name: "customerId", allowNull: true }, onDelete: "SET NULL" });

db.orders.belongsToMany(db.products, { through: db.orderItems, foreignKey: "orderId", otherKey: "productId" });
db.products.belongsToMany(db.orders, { through: db.orderItems, foreignKey: "productId", otherKey: "orderId" });

module.exports = db;
