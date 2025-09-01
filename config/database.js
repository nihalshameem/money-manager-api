const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "money_manager.sqlite"
});

module.exports = sequelize;
