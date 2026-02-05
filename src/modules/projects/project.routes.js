const express = require("express");
const router = express.Router();
const {
  createProject,
  getProjrcts,
  getProjrctById,
  updateProject,
  deleteProject,
} = require("./project.controller");

const { protect, atuhorize } = require("../../middlewares/auth.middleware");

router.use(protect); // protect all routrs

router.post("/", atuhorize("admin", "owner"), createProject);
router.get("/", getProjrcts), router.get("/:id", getProjrctById);
router.put("/:id", atuhorize("admin", "owner"), updateProject);
router.delete("/:id", atuhorize("admin", "owner"), deleteProject);

module.exports = router;
