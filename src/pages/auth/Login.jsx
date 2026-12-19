import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Button from "../../components/Button/Button";
import FormField from "../../components/FormField/FormField";
import layout from "../../styles/layout.module.css";

export default function Login() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const changeHandler = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({ ...prev, [name]: value }));
  };
  const navigate = useNavigate();
  const { login } = useAuth();
  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const userRole = await login(loginData.email, loginData.password);
      if (userRole === "vendor" || userRole === "admin") {
        navigate("/dashboard");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError("Invalid email or password");
    }
  };
  return (
    <form className={layout.stackLg} onSubmit={submitHandler}>
      <div className={layout.formHead}>
        <h1>Log in</h1>
        <p className={layout.err}>{error}</p>
      </div>
      <div className={layout.stack}>
        <FormField
          label="Email"
          type="email"
          placeholder="you@example.com"
          name="email"
          value={loginData.email}
          onChange={changeHandler}
          error={Boolean(error)}
        />
        <FormField
          label="Password"
          type="password"
          name="password"
          value={loginData.password}
          onChange={changeHandler}
          error={Boolean(error)}
        />
      </div>
      <Button type="submit" big block>
        Log in
      </Button>
      <p className={layout.muted}>
        New here? <Link to="/signup">Create a buyer account</Link> or{" "}
        <Link to="/vendor-signup">sell with us</Link>.
      </p>
    </form>
  );
}
