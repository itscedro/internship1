const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Article = sequelize.define("Article", {
  title: DataTypes.STRING,
  content: DataTypes.TEXT,
});

module.exports = Article;