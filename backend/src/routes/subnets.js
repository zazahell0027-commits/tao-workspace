const express = require("express");
const { listSubnets } = require("../controllers/subnetsController");
const router = express.Router();
router.get("/", listSubnets);
module.exports = router;
