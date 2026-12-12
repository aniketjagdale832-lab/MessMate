import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import { AuthContext } from '../../contextApi/AuthContextProvider';


const Login = () => {

    const navigate = useNavigate();

    const { setUser } = useContext(AuthContext);


    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    function handleLogin(e) {
        e.preventDefault();
        setError('');

        fetch("http://localhost:3000/Users")
            .then(response => {
                if (!response.ok) {
                    throw new Error("API request failed");
                }
                return response.json();
            })
            .then(users => {

                const user = users.find((u) =>
                    u.email === email &&
                    String(u.password) === password
                );

                if (user) {


                    if (user.role === 'admin') {
                        setUser(user);
                        localStorage.setItem('loggedIn', JSON.stringify(user));
                        navigate('/admin');

                    }
                    else if (user.role === 'user') {
                        setUser(user);
                        localStorage.setItem('loggedIn', JSON.stringify(user));
                        navigate('/');
                    }

                } else {
                    setError('Invalid email or password!');
                }
            })
            .catch(error => {
                console.log(error);
                setError('Unable to connect to server!');
            });
    }

    return (
        <div className="login-wrapper">

            <div className="login-container">

                {/* <div className="login-left">

                    <div className="brand-icon">
                        <img
                            src="/images/messmate-logo.png"
                            alt="MessMate Logo"
                            style={{ width: "200px", height: "65px", objectFit: "contain" }}
                        />
                    </div>

                    <p className="brand-subtitle">
                        Smart Mess Management
                    </p>

                    <h2>Good Food<br />Good Mood!</h2>

                    <div className="features">
                        <p><i className="bi bi-check-circle-fill"></i> Book Your Meals</p>
                        <p><i className="bi bi-check-circle-fill"></i> Manage Your Plan</p>
                        <p><i className="bi bi-check-circle-fill"></i> Get Updates</p>
                    </div>

                    <div className="food-icon">
                        <i className="bi bi-cup-hot-fill"></i>
                    </div>

                </div> */}

                <div className="login-right">

                    <h2>Welcome Back!</h2>
                    <p className="login-subtitle">
                        Login to your MessMate account
                    </p>

                    <form onSubmit={handleLogin}>

                        <div className="input-group-custom">
                            <i className="bi bi-envelope-fill"></i>
                            <input
                                type="email"
                                placeholder="Enter Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="input-group-custom">
                            <i className="bi bi-lock-fill"></i>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <i
                                className={`bi ${showPassword ? 'bi-eye-fill' : 'bi-eye-slash-fill'} password-toggle`}
                                onClick={() => setShowPassword(!showPassword)}
                            ></i>
                        </div>

                        {error && (
                            <p className="login-error">{error}</p>
                        )}

                        <button type="submit" className="login-btn">
                            <i className="bi bi-box-arrow-in-right"></i>
                            Login
                        </button>

                    </form>

                    <div className="or-divider">
                        <span>or</span>
                    </div>

                    <p className="contact-text">
                        Don't have an account? <span><Link to="/register" style={{ textDecoration: "none", color: "#078044" }}>Register</Link></span>
                    </p>

                </div>

            </div>

        </div>
    );
};

export default Login;
