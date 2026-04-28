const { Comment } = require("../models");

exports.create = async (req, res) => {
  const comment = await Comment.create({
    content: req.body.content,
    ArticleId: req.body.articleId,
  });

  res.json(comment);
};

exports.getAll = async (req, res) => {
  const comments = await Comment.findAll();
  res.json(comments);
};