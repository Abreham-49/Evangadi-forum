import { useContext, useEffect, useState } from "react";
import { AppState } from "../../App";
import Layout from "../../components/Layout/Layout";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../Utilities/axiosConfig";
import { IoIosArrowForward } from "react-icons/io";
import { FaRegCircleUser } from "react-icons/fa6";
import classes from "./home.module.css";

function Home() {
  const [questions, setQuestions] = useState([]);
  const { user } = useContext(AppState);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get("/questions");
        setQuestions(res.data);
      } catch (err) {
        console.error("Error fetching questions:", err);
      }
    };
    fetchQuestions();
  }, []);

  function nivigate() {
    navigate("/question")
  }

  return (
    <Layout>
      <div>
        <div className={classes.container}>
          <div className={classes.user_container}>
            <button className={classes.btn} onClick={nivigate}>
              Ask Question
            </button>
            <h3>welcome:{user.username}</h3>
          </div>
          <div>
            <p className={classes.question_tittle}>Questions</p>
            <hr />
            <div>
              {questions.length === 0 ? (
                <p>No questions available</p>
              ) : (
                <>
                  {questions.map((q) => (
                    <li
                      key={q.questionid}
                      className={classes.questions_container}
                    >
                      <Link
                        to={`/answer/${q.questionid}`}
                        className={classes.question_link}
                      >
                        <div className={classes.cart}>
                          <div>
                            <FaRegCircleUser size={55} />
                            <div style={{textAlign:"center"}}>{q.username}</div>
                          </div>
                          <div className={classes.title}>{q.title}</div>
                        </div>
                        <div>
                          <IoIosArrowForward color="black" />
                        </div>
                      </Link>
                      <hr />
                    </li>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Home;
