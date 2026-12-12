
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

function Register() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  function handleRegister(data) {

    fetch("http://localhost:3000/Users")
      .then((resp) => resp.json())
      .then((users) => {

        const existingUser = users.find(
          (user) => user.email.toLowerCase() === data.email.toLowerCase()
        );

        if (existingUser) {
          setSuccess(false);
          setMessage("User already exists. Please use another email.");
          return;
        }

        fetch("http://localhost:3000/Users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...data,
            role: "user"
          })
        })
          .then((resp) => {
            if (!resp.ok) {
              throw new Error("Registration failed");
            }
            return resp.json();
          })
          .then(() => {
            setSuccess(true);
            setMessage("Registration successful! Redirecting to login...");

            setTimeout(() => {
              navigate("/login");
            }, 1500);
          });

      })
      .catch((error) => {
        console.log(error);
        setSuccess(false);
        setMessage("Something went wrong. Please try again!");
      });
  }

  return (
    <div className="register-page">

      <div className="container">

        <div className="row justify-content-center align-items-center min-vh-100">

          <div className="col-md-6 col-lg-5">

            <div className="register-card">

              <div className="text-center mb-4">

                <div className="register-icon">
                  <i className="bi bi-person-plus-fill"></i>
                </div>

                <h2 className="fw-bold mt-3">Create Account</h2>

                <p className="text-muted">
                  Join MessMate and manage your meals easily.
                </p>

              </div>

              <form onSubmit={handleSubmit(handleRegister)}>

                <div className="mb-3">
                  <label className="form-label">Full Name</label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your full name"
                    {...register("name", {
                      required: "Name is required",
                      minLength: {
                        value: 2,
                        message: "Minimum 2 characters required"
                      }
                    })}
                  />

                  <small className="text-danger">
                    {errors.name?.message}
                  </small>
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Address</label>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Please enter a valid email"
                      }
                    })}
                  />

                  <small className="text-danger">
                    {errors.email?.message}
                  </small>
                </div>

                <div className="mb-4">
                  <label className="form-label">Password</label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create a password"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 4,
                        message: "Password must be at least 4 characters"
                      }
                    })}
                  />

                  <small className="text-danger">
                    {errors.password?.message}
                  </small>
                </div>

                <button type="submit" className="register-btn w-100 border-0">
                  Create Account
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>

              </form>

              {message && (
                <div className={`alert mt-3 ${success ? "alert-success" : "alert-danger"}`}>
                  {message}
                </div>
              )}

              <div className="text-center mt-4">
                <span className="text-muted">
                  Already have an account?
                </span>

                <Link to="/login" className="login-link ms-1">
                  Login
                </Link>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
