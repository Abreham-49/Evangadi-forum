const express = require('express');
const router = express.Router();

const middleware= require("../middleware/authMiddleware")

const { register, login, checkUser } = require("../controller/userController");
// register route
router.post('/register',register)

//login user
router.post("/login", login);

//check user
router.get("/check", middleware,checkUser);

module.exports = router;