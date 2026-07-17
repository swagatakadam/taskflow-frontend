import { useEffect } from "react";
import { useForm } from "react-hook-form";

const MemberForm = ({ onSubmit, editingMember }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (editingMember) {
      reset(editingMember);
    } else {
      reset({
        name: "",
        email: "",
        role: "Member",
        department: "",
        avatar: "",
      });
    }
  }, [editingMember, reset]);

  const submitHandler = (data) => {
    onSubmit(data);

    reset({
      name: "",
      email: "",
      role: "Member",
      department: "",
      avatar: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      style={{
        marginBottom: "30px",
      }}
    >
      <input
        placeholder="Full Name"
        {...register("name", {
          required: "Name is required",
        })}
      />

      {errors.name && <p>{errors.name.message}</p>}

      <br />
      <br />

      <input
        type="email"
        placeholder="Email"
        {...register("email", {
          required: "Email is required",
        })}
      />

      {errors.email && <p>{errors.email.message}</p>}

      <br />
      <br />

      <input placeholder="Department" {...register("department")} />

      <br />
      <br />

      <input placeholder="Avatar URL" {...register("avatar")} />

      <br />
      <br />

      <select {...register("role")}>
        <option value="Admin">Admin</option>

        <option value="Manager">Manager</option>

        <option value="Member">Member</option>
      </select>

      <br />
      <br />

      <button type="submit">
        {editingMember ? "Update Member" : "Add Member"}
      </button>
    </form>
  );
};

export default MemberForm;
