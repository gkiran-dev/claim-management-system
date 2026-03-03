const express = require("express");
const router = express.Router();
const claimController = require("../controllers/claimController");
const authenticate = require("../middleware/authMiddleware");

router.get("/", authenticate, claimController.getClaims);
router.post("/", authenticate, claimController.createClaim);

module.exports = router;