import Home from "./pages/Home/Home";
import Register from "./pages/Auth/Register";
import { Route, Routes, useNavigate } from "react-router-dom";
import { useEffect, useState, createContext } from "react";
import axios from "./Utilities/axiosConfig";
import Landing from "./pages/Landing/Landing";
import Question from "./components/QuestionPage/Question";
import Answer from "./components/AnswerPage/Answer";

export const AppState = createContext();
function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  async function checkUser() {
    const token = localStorage.getItem("token");

    try {
      const { data } = await axios.get("/users/check", {
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      setUser(data);
      console.log("User is logged in");
    } catch (error) {
      console.log("User is not logged in");
      navigate("/login");
    }
  }

  useEffect(() => {
    checkUser();
  }, []);
  return (
    <AppState.Provider value={{ user, setUser, checkUser }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/question" element={<Question />} />
        <Route path="/answer/:questionid" element={<Answer />} />
      </Routes>
    </AppState.Provider>
  );
}

export default App;
