import { useRef, useState } from "react";
import axios from "../../Utilities/axiosConfig";
import { Link, useNavigate } from "react-router-dom";
import classes from "./login.module.css";
import Layout from "../../components/Layout/Layout";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import Footer from "../../components/Footer/Footer";

function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState();
  const [showPassword, setShowPassword] = useState(false);

  const emailref = useRef();
  const firstnameref = useRef();
  const lastnameref = useRef();
  const usernameref = useRef();
  const passwordref = useRef();

  async function handlesubmit(e) {
    e.preventDefault();

    const user = {
      email: emailref.current.value,
      firstname: firstnameref.current.value,
      lastname: lastnameref.current.value,
      username: usernameref.current.value,
      password: passwordref.current.value,
    };

    if (
      !user.email ||
      !user.firstname ||
      !user.lastname ||
      !user.username ||
      !user.password
    ) {
      setError("All fields are required");
      return;
    }

    try {
      await axios.post("/users/register", user);
      navigate("/login");
    } catch (error) {
      console.log(error.response.data.message);
      setError(error.response.data.message);
    }
  }
  function handleInputChange(e) {
    if (e.target.value !== "") {
      e.target.style.border = "1px solid #ccc"; // normal border color
    }
  }
  function handleerror() {
    if (emailref.current.value === "") {
      emailref.current.style.border = "1px solid rgb(246, 72, 72)";
    }
    if (passwordref.current.value === "") {
      passwordref.current.style.border = "1px solid rgb(246, 72, 72)";
    }
    if (firstnameref.current.value === "") {
      firstnameref.current.style.border = "1px solid rgb(246, 72, 72)";
    }
    if (lastnameref.current.value === "") {
      lastnameref.current.style.border = "1px solid rgb(246, 72, 72)";
    }
    if (usernameref.current.value === "") {
      usernameref.current.style.border = "1px solid rgb(246, 72, 72)";
    }
  }

  return (
    <Layout>
      <div className={classes.first_container}>
        <div className={classes.container}>
          <div className={classes.login_container_wrapper}>
            <h2 style={{ fontSize: "20px" }}>Join the network</h2>
            <div>
              <p>
                Already have an account?<Link to="/login">Sign in </Link>
              </p>
            </div>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div className={classes.form_container}>
              <form onSubmit={handlesubmit}>
                <input
                  type="text"
                  placeholder="Email"
                  ref={emailref}
                  className={classes.login}
                  onChange={handleInputChange}
                />
                <div className={classes.name_container}>
                  <input
                    type="text"
                    placeholder="Firstname"
                    ref={firstnameref}
                    className={classes.nameinput}
                    onChange={handleInputChange}
                  />
                  <input
                    type="text"
                    placeholder="Lastname"
                    ref={lastnameref}
                    className={classes.nameinput}
                    onChange={handleInputChange}
                  />
                </div>

                <input
                  type="text"
                  placeholder="Username"
                  ref={usernameref}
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
                  className={classes.agree_btn}
                  onClick={handleerror}
                >
                  Agree and Join
                </button>
              </form>
            </div>

            <div>
              <p>
                <Link to="/login">Already have an account? </Link>
              </p>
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
      <Footer />
    </Layout>
  );
}

export default Register;
