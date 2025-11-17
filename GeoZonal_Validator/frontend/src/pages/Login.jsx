import { useState } from "react";
import axios from "axios";
import styles from "./Login.module.css";

function LoginRegister({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister
        ? "http://localhost:9000/api/auth/register"
        : "http://localhost:9000/api/auth/login";
      const payload = isRegister ? { name, email, password } : { email, password };

      const res = await axios.post(endpoint, payload);

      if (!isRegister) {
        // Save user details
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("email", res.data.user.email);
        localStorage.setItem("name", res.data.user.name);

        onLogin(res.data.user);
      } else {
        alert("Registration successful! Please log in.");
        setIsRegister(false);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className={styles.page}>
      <form onSubmit={handleSubmit} className={styles.card} aria-labelledby="login-heading">
        <h2 id="login-heading" className={styles.title}>
          {isRegister ? "Create Account" : "Welcome back"}
        </h2>

        <p className={styles.subtitle}>
          {isRegister ? "Create a new account to get started." : "Sign in to your account"}
        </p>

        {isRegister && (
          <label className={styles.formGroup}>
            <span className={styles.label}>Full name</span>
            <input
              type="text"
              placeholder="Full Name"
              className={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
        )}

        <label className={styles.formGroup}>
          <span className={styles.label}>Email</span>
          <input
            type="email"
            placeholder="you@example.com"
            className={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className={styles.formGroup}>
          <span className={styles.label}>Password</span>
          <input
            type="password"
            placeholder="Enter your password"
            className={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit" className={styles.primaryButton}>
          {isRegister ? "Create account" : "Sign in"}
        </button>

        <div className={styles.footerRow}>
          <span className={styles.smallText}>
            {isRegister ? "Already have an account?" : "Don't have an account?"}
          </span>
          <button
            type="button"
            className={styles.linkButton}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Sign in" : "Register"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginRegister;
