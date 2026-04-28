const sequelize = require("../config/db");

const User = require("./user.model");
const Article = require("./article.model");
const Comment = require("./comment.model");

// Relations
User.hasMany(Article);
Article.belongsTo(User);

Article.hasMany(Comment);
Comment.belongsTo(Article);

module.exports = {
  sequelize,
  User,
  Article,
  Comment,
};