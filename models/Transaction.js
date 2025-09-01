const { DataTypes } = require("sequelize");
const db = require("../config/database");

const Transaction = db.define("Transaction", {
  type: {
    type: DataTypes.ENUM("income", "expense"),
    allowNull: false
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  note: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Transaction;
