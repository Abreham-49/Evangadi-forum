import { useRef, useState } from "react";
import axios from "../../Utilities/axiosConfig";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppState } from "../../App";
import classes from "./login.module.css";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

function Login() {
  const { setUser, checkUser } = useContext(AppState);
  const [error, setError] = useState();
  const [showPassword, setShowPassword] = useState(false);


  const navigate = useNavigate();
  const emailref = useRef();
  const passwordref = useRef();

  async function handlesubmit(e) {
    e.preventDefault();
    const user = {
      email: emailref.current.value,
      password: passwordref.current.value,
    };
    if (!user.email || !user.password) {
      setError("All fields are required");
      return;
    }
    try {
      const { data } = await axios.post("/users/login", user);
      //console.log(data)
      localStorage.setItem("token", data.token);

      await checkUser();
      navigate("/");
    } catch (error) {
      console.log(error.response.data.message);
      setError(error.response.data.message);
    }
  }

  function showError() {
    if (error) {
      return <p className={classes.error}>error:{error}</p>;
    }
    return null;
  }
  function handleerror() {
    if (emailref.current.value === "") {
      emailref.current.style.border = "1px solid rgb(246, 72, 72)";
    }
    if (passwordref.current.value === "") {
      passwordref.current.style.border = "1px solid rgb(246, 72, 72)";
    }
  }
  function handleInputChange(e) {
    if (e.target.value !== "") {
      e.target.style.border = "1px solid #ccc"; // normal border color
    }
  }

  return (
    <div className={classes.first_container}>
      <div className={classes.container}>
        <div className={classes.login_container}>
          <h3>Login to your account</h3>
          <div className={classes.register_link}>
            <p>
              Don't have an account?
              <Link to="/register">Create a new account</Link>
            </p>
          </div>
          <div>{error ? showError() : <></>}</div>

          <div>
            <form onSubmit={handlesubmit}>
              <input
                type="text"
                placeholder="Email"
                ref={emailref}
                className={classes.login}
                onChange={handleInputChange}
              />
              <br />
              <div className={classes.passwordContainer}>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  ref={passwordref}
                  className={classes.login}
                  onChange={handleInputChange}
                />
                <span
                  className={classes.eyeIcon}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <AiFillEyeInvisible size={20} />
                  ) : (
                    <AiFillEye size={20} />
                  )}
                </span>
              </div>
              
              <button
                type="submit"
                className={classes.login_btn}
                onClick={handleerror}
              >
                Login
              </button>
            </form>
            <div>
              <p>
                <Link to="/register">Create an account?</Link>
              </p>
            </div>
          </div>
        </div>
        <div className={classes.info_container}>
          <div>
            <Link>About</Link>
          </div>
          <div className={classes.description}>
            <h1>Evangadi Network Q&A</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quidem
              voluptate officiis beatae nobis pariatur omnis facere accusamus
              laboriosam hic, adipisci vero reiciendis, recusandae sit ad, eum
              quisquam! Molestias, ut commodi!
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quidem
              voluptate officiis beatae nobis pariatur omnis facere accusamus
              laboriosam hic, adipisci vero reiciendis, recusandae sit ad, eum
              quisquam! Molestias, ut commodi!
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui
              facere fugiat eaque ad ratione unde, quaerat voluptates optio
              dolorum harum culpa aliquid ea similique saepe odio, maiores
              dicta. Itaque, doloremque.
            </p>
          </div>
          <div>
            <button className={classes.description_btn}>HOW IT WORKS</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
