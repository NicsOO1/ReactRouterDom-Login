import React, { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const Login = () => {
  function handleSubmit(e) {
    e.preventDefault();
    const { email, password } = location.state;

    const currentEmail = emailRef.current.value;
    const currentPass = passRef.current.value;

    if (email == currentEmail && password == currentPass) {
      navigate("/home");
    } else alert("Oomp");
  }

  const navigate = useNavigate();
  const location = useLocation();

  const emailRef = useRef(null);
  const passRef = useRef(null);

  return (
    <div className="container">
      <h1>Login Page</h1>
      <form action="" onSubmit={handleSubmit}>
        <input ref={emailRef} type="email" placeholder="email" required />
        <input ref={passRef} type="password" placeholder="password" required />
        <input type="submit" />
      </form>
    </div>
  );
};

export default Login;
