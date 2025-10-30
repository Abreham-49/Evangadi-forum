const express = require('express');
const router = express.Router();

const middleware=require("../middleware/authMiddleware")

const {
  getAnswersByQuestion,
  postAnswer,
} = require("../controller/answerController");

//  Get all answers for a question
router.get("/:questionid", getAnswersByQuestion);

//  Post a new answer (requires authentication)
router.post("/", middleware, postAnswer);

module.exports = router;