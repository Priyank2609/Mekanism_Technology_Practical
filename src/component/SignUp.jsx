import React, { useState } from "react";
import { Sign } from "../styles/sign-up";
import { Button } from "../styles/button";

const SignUp = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState(false);
  const handleValue = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.password.length > 6) {
      console.log("good Password");
    } else {
      console.log(" bad");
    }
    if (form.password === form.confirmPassword) {
      console.log(" Password  match");
      setError(false);
    } else {
      setError(true);
    }
    console.log(error);

    console.log("form", form);
  };
  return (
    <>
      <Sign>
        <div className="sign-up">
          <div className="box-color">
            <form onSubmit={handleSubmit}>
              <h2>Sign Up</h2>

              <div className="name">
                <label className="name-label">Name</label>
                <input
                  type="text"
                  name="name"
                  id="email"
                  value={form.name}
                  onChange={handleValue}
                  required
                />
              </div>
              <div className="name">
                <label>Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleValue}
                  required
                />
              </div>
              <div className="name">
                <label>Password</label>
                <input
                  type="password"
                  id="email"
                  name="password"
                  value={form.password}
                  onChange={handleValue}
                  required
                />
              </div>

              <div className="name">
                <label>ConfirmPassword</label>
                <input
                  type="text"
                  id="email"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleValue}
                  required
                />
              </div>
              {error ? (
                <>
                  <p className="err-msg"> ConfirmPassword dosn't match</p>
                </>
              ) : (
                <></>
              )}

              <Button>Submit</Button>
            </form>
          </div>
        </div>
      </Sign>
    </>
  );
};
export default SignUp;
