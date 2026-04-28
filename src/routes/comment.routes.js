const router = require("express").Router();
const ctrl = require("../controllers/comment.controller");

router.post("/", ctrl.create);
router.get("/", ctrl.getAll);

module.exports = router;