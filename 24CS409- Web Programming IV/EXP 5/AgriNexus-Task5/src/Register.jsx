
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [role, setRole] = useState("Customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (name.trim().length < 3) {
      newErrors.name = "Name must contain at least 3 characters.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (password.length < 8) {
  newErrors.password = "Password must contain at least 8 characters.";
} else if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
  newErrors.password =
    "Password must contain one uppercase letter and one number.";
}

    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    setServerError("");
    setSuccessMessage("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5001/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            password,
            role
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed.");
      }

      setSuccessMessage(`${role} registration successful!`);

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      setServerError(
        error instanceof TypeError
          ? "Unable to connect to the server. Please try again."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <h1 className="register-logo">
          <span>AGRI</span>NEXUS
        </h1>

        <h2>Create Account</h2>

        <p className="register-description">
          Join AgriNexus and connect directly with farms.
        </p>

        <div className="role-buttons">
          <button
            type="button"
            className={role === "Customer" ? "active" : ""}
            onClick={() => setRole("Customer")}
          >
            Customer
          </button>

          <button
            type="button"
            className={role === "Farmer" ? "active" : ""}
            onClick={() => setRole("Farmer")}
          >
            Farmer
          </button>
        </div>

        <form onSubmit={handleRegister} noValidate>

          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => {
  setName(e.target.value);
  setErrors((prev) => ({ ...prev, name: "" }));
}}
          />
          {errors.name && <p className="form-error">{errors.name}</p>}

          <label>Email Address</label>
          <input
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}

          <label>Phone Number</label>
          <input
            type="tel"
            placeholder="Enter your 10-digit phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          {errors.phone && <p className="form-error">{errors.phone}</p>}

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && (
            <p className="form-error">{errors.password}</p>
          )}

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {errors.confirmPassword && (
            <p className="form-error">{errors.confirmPassword}</p>
          )}

          {serverError && (
            <p className="form-error">{serverError}</p>
          )}

          {successMessage && (
            <p className="form-success">{successMessage}</p>
          )}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "Registering..." : `Register as ${role}`}
          </button>

        </form>

        <p className="register-login">
          Already have an account?
          <Link to="/"> Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
