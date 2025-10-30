const express = require('express');
const router = express.Router();
const middleware = require("../middleware/authMiddleware");

const {
  getAllQuestions,
  askQuestion,
  getQuestionById,
} = require("../controller/questionController");

// GET all questions
router.get("/", getAllQuestions);

//Get question by id
router.get("/:questionid", getQuestionById);

// POST ask new question
router.post("/ask",middleware, askQuestion);



module.exports = router;