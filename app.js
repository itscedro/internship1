const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/articles", require("./routes/article.routes"));
app.use("/api/messages", require("./routes/message.routes"));
app.use("/api/comments", require("./routes/comment.routes"));

module.exports = app;