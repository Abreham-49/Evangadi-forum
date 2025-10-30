import Layout from "../Layout/Layout";
import { useRef, useState } from "react";
import axios from "../../Utilities/axiosConfig";
import classes from "./question.module.css";
import { useNavigate } from "react-router-dom";
function Question() {
  const [error, setError] = useState();

  const titleref = useRef();
  const descriptionref = useRef();
  const navigate = useNavigate();

  async function handlesubmit(e) {
    e.preventDefault();
    const question = {
      title: titleref.current.value,
      description: descriptionref.current.value,
    };
    if (!titleref.current.value) {
      setError("All fields are required");
      return;
    }
    try {
      // Make API call to post the question
      const token = localStorage.getItem("token");
      const { data } = await axios.post("/questions/ask", question, {
        headers: { Authorization: "Bearer " + token },
      });
      navigate("/");
    } catch (error) {
      console.log(error);
      setError(error);
    }
  }
  return (
    <Layout>
      <div className={classes.question_description}>
        <h2>Steps to write a good question</h2>
        <ul>
          <li>
            <p>Summerize your problem in a one-line title.</p>
          </li>
          <li>
            <p>Describe your problem in more detail.</p>
          </li>
          <li>
            <p>Describe what you tired and what you expected to happen.</p>
          </li>
          <li>
            <p>Review your question and post it to the site.</p>
          </li>
        </ul>
      </div>
      <div className={classes.carts_container}>
        <div className={classes.question_cart}>
          <h2 style={{padding:"10px 0"}}>Ask a public question</h2>
          <p style={{padding:"5px 0"}}>Go to Question page</p>
          {error && <p style={{ color: "red" ,textAlign:"center",padding:"5px 0"}}>error:{error}</p>}
          <form onSubmit={handlesubmit}>
            <input
              type="text"
              ref={titleref}
              placeholder="Title"
              className={classes.question_inputs}
            />
            <br />
            <br />
            <textarea
              name=""
              className={classes.question_inputs}
              cols="30"
              rows="10"
              ref={descriptionref}
              placeholder="Question Description..."
            ></textarea>
            <br />
            <button type="submit" className={classes.post_btn}>
              Post Your Question
            </button>
          </form>
        </div>
      </div>
      <div></div>
    </Layout>
  );
}

export default Question;
