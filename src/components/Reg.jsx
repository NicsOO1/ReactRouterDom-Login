import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";

const Reg = () => {
  function handleSubmit(e) {
    e.preventDefault();
    const username = userRef.current.value;
    const userDetails = {
    email : emailRef.current.value,
    password : passRef.current.value
  }
    alert(`Welcome ${username}`);
    navigate("/login", {state: userDetails});
  }

  const navigate = useNavigate();
  const userRef = useRef(null);
  const emailRef = useRef(null);
  const passRef = useRef(null);

  // const email = emailRef.current.value;
  // const password = passRef.current.value;

  return (
    <div className="container">
      <h1>Registration Page</h1>
      <form action="" onSubmit={handleSubmit}>
        <input ref={userRef} type="text" placeholder="username" required />
        <input ref={emailRef} type="email" placeholder="email" required />
        <input type="password" placeholder="new password" required />
        <input ref={passRef} type="password" placeholder="confirm password" required />
        <input type="submit" />
      </form>
    </div>
  );
};

export default Reg;
