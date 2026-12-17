const express = require("express");

const router = express.Router();

const {
  suggestNearestDriver,
} = require("../controllers/logistics.controller");

const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/role.middleware");

router.use(authMiddleware, roleMiddleware(["ADMIN"]));

router.post(
  "/suggest-driver/:complaintId",
  suggestNearestDriver
);

module.exports = router;