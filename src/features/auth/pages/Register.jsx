import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import api from "../../../services/api";

const Register = () => {
  const navigate = useNavigate();

  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (formData) => {
    try {
      await api.post("/auth/register", formData);

      toast.success("Registration Successful");

      reset();

      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration Failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Register</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input placeholder="Name" {...register("name")} />

        <br />
        <br />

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

        <button type="submit">Register</button>
      </form>

      <br />

      <Link to="/login">Already have an account?</Link>
    </div>
  );
};

export default Register;
