const db = require("../db/dbConfig");
const { StatusCodes } = require("http-status-codes");

async function getAllQuestions(req, res) {
  try {
    const [rows] = await db.query(
      "SELECT questions.*, users.username FROM questions JOIN users ON questions.userid = users.userid ORDER BY questions.id DESC"
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching questions" });
  }
}

// Post a new question
async function askQuestion(req, res) {
  try {
    const { title, description, tag } = req.body;
    const userId = req.user.userid; // from middleware

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description required" });
    }

    await db.query(
      "INSERT INTO questions (userid, questionid, title, description, tag) VALUES (?, UUID(), ?, ?, ?)",
      [userId, title, description, tag]
    );

    res.status(201).json({ message: "Question posted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error posting question" });
  }
}

 async function getQuestionById  (req, res) {
  const { questionid } = req.params;

  try {
    const [rows] = await db.query(
      `SELECT q.*, u.username 
       FROM questions q 
       JOIN users u ON q.userid = u.userid 
       WHERE q.questionid = ?`,
      [questionid]
    );

    if (rows.length === 0) {
      return res
        .status(404)
        .json({ status: 404, message: "Question not found" });
    }

    res.status(200).json({ status: 200, data: rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 500, message: "Server error" });
  }
};


module.exports = { getAllQuestions, askQuestion, getQuestionById };
