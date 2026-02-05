const express = require("express");
const router = express.Router();
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("./task.controller");
const { protect, atuhorize } = require("../../middlewares/auth.middleware");

router.use(protect);

router.post("/", atuhorize("admin", "manager"), createTask);
router.get("/", getTasks);
router.put("/:id", atuhorize("admin", "manager"), updateTask);
router.delete("/:id", atuhorize("admin", "manager"), deleteTask);

module.exports = router;
