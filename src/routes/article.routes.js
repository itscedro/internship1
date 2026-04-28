const router = require("express").Router();
const ctrl = require("../controllers/article.controller");
const auth = require("../middleware/auth.middleware");

router.get("/", ctrl.getAll);
router.post("/", auth, ctrl.create);
router.put("/:id", auth, ctrl.update);
router.delete("/:id", auth, ctrl.delete);

module.exports = router;