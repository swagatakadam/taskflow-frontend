import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import api from "../../../services/api";
import { useAuth } from "../../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (formData) => {
    try {
      const { data } = await api.post("/auth/login", formData);

      login(data.user, data.token);

      toast.success("Login Successful");

      reset();

      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="Email" {...register("email")} />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          {...register("password")}
        />

        <br />
        <br />

        <button type="submit">Login</button>
      </form>

      <br />

      <Link to="/register">Create Account</Link>
    </div>
  );
};

export default Login;
