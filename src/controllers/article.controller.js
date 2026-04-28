const { Article } = require("../models");

exports.create = async (req, res) => {
  const article = await Article.create({
    title: req.body.title,
    content: req.body.content,
    UserId: req.userId,
  });

  res.json(article);
};

exports.getAll = async (req, res) => {
  const articles = await Article.findAll();
  res.json(articles);
};

exports.update = async (req, res) => {
  await Article.update(req.body, { where: { id: req.params.id } });
  res.json({ message: "Updated" });
};

exports.delete = async (req, res) => {
  await Article.destroy({ where: { id: req.params.id } });
  res.json({ message: "Deleted" });
};