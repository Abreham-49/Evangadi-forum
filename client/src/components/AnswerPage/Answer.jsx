import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "../../Utilities/axiosConfig";
import Layout from "../Layout/Layout";
import classes from "./answer.module.css";
import { FaRegCircleUser } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

function Answer() {
  const { questionid } = useParams();
  const [question, setQuestion] = useState("");
  const [answers, setAnswers] = useState([]);
  const [newAnswer, setNewAnswer] = useState("");
  const [error, setError] = useState();

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const qRes = await axios.get(`/questions/${questionid}`);
        setQuestion(qRes.data.data);
        console.log(qRes.data.data);

        const aRes = await axios.get(`/answers/${questionid}`);
        setAnswers(aRes.data.data);
      } catch (err) {
        console.error("Error loading data:", err);
      }
    };
    fetchData();
  }, [questionid]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "/answers",
        { questionid, answer: newAnswer },
        {
          headers: { Authorization: "Bearer " + token },
        }
      );

      if (res.data.status === 201) {
        setNewAnswer("");
        const updated = await axios.get(`/answers/${questionid}`);
        setAnswers(updated.data.data);
      }
      navigate("/");
    } catch (err) {
      setError(err.response.data.message);
    }
  };

  return (
    <Layout>
      <div>
        <div className={classes.container}>
          <div className={classes.question_wrapper}>
            <p style={{ fontSize: "25px", fontWeight: "bold" }}>Questions</p>
            <h2>{question.title}</h2>
            <p>{question.description}</p>
          </div>
          <div>
            <hr />
            <h2 style={{ padding: "12px 0" }}>Answer from the community</h2>
            <hr />
          </div>
          <div>
            <div className={classes.answer_page}>
              {answers.length === 0 ? (
                <p style={{ padding: "20px 10px" }}>
                  No answers yet. Be the first to answer!
                </p>
              ) : (
                answers.map((a) => (
                  <div key={a.answerid} className={classes.answer_container}>
                    <div className={classes.answer_username}>
                      <FaRegCircleUser size={55} />
                      <p>{a.username}</p>
                    </div>
                    <div>
                      <p style={{ paddingTop: "20px", paddingLeft: "50px" }}>
                        {a.answer}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className={classes.Answer_cart}>
            <div className={classes.answers_header}>
              <h2 style={{ paddingBottom: "20px" }}>Answer The Top Question</h2>
              <p style={{ paddingBottom: "15px" }}>Go to Question page</p>
              {error && (
                <p style={{paddingBottom:"10px",color:"red" }}>
                  error:{error}
                </p>
              )}
            </div>
            <div>
              <form onSubmit={handleSubmit}>
                <textarea
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  placeholder="Write your answer..."
                  rows={4}
                  className={classes.answer_input}
                />
                <br />
                <button type="submit" className={classes.post_btn}>
                  Post Answer
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Answer;
