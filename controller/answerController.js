const db = require("../db/dbConfig");

//  Post a new answer
async function postAnswer  (req, res)  {
  try {
    const { questionid, answer } = req.body;
    const userId = req.user.userid; // from middleware

    if (!questionid || !answer) {
      return res.status(400).json({
        status: 400,
        message: "Please write your answer",
      });
    }

    await db.query(
      "INSERT INTO answers (answerid, questionid, userid, answer) VALUES (UUID(), ?, ?, ?)",
      [questionid, userId, answer]
    );

    res
      .status(201)
      .json({ status: 201, message: "Answer posted successfully" });
  } catch (error) {
    console.error("Error posting answer:", error);
    res.status(500).json({ status: 500, message: "Error posting answer" });
  }
};

//  Get all answers for a specific question
 async function getAnswersByQuestion (req, res)  {
  try {
    const { questionid } = req.params;

    const [rows] = await db.query(
      `SELECT answers.*, users.username 
       FROM answers 
       JOIN users ON answers.userid = users.userid 
       WHERE questionid = ? `,
      [questionid]
    );

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ status: 404, message: "No answers found for this question" });
    }

    res.status(200).json({ status: 200, data: rows });
  } catch (error) {
    console.error("Error fetching answers:", error);
    res.status(500).json({ status: 500, message: "Error fetching answers" });
  }
};


module.exports = { postAnswer, getAnswersByQuestion };