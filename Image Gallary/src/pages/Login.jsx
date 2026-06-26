import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import CustomInput from "../components/CustomInput";

function Login() {
  const [username, setUsername] = useState("");

  const inputRef = useRef(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const from = location.state?.from?.pathname || "/favorites";

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() === "") {
      alert("Please enter your username.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");

    navigate(from, { replace: true });
  };

  return (
    <div className="login-page">

      <h1>Login</h1>

      <form onSubmit={handleLogin} className="login-form">

        <CustomInput
          ref={inputRef}
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          type="submit"
          className="login-btn"
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;