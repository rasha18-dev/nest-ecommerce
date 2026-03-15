import React, { useState } from "react";
import { toast } from "react-toastify";

function Register() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("SUBMIT CLICKED");

  if (!form.name || !form.email || !form.password) {
    toast.warning("Fill all fields");
    return;
  }

  try {

    console.log("sending request");

    const res = await fetch(
      "http://localhost:3001/users/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await res.json();

    console.log(data);

    if (res.ok) {

      toast.success("Register success");

      setTimeout(() => {
        window.location.href = "/login";
      }, 1000);

    } else {
      toast.error(data.message || "Register failed");
    }

  } catch (err) {
    console.log(err);
    toast.error("Server error");
  }
};
  return (
    <div className="h-screen flex items-center justify-center bg-[#f5efe6]">

      <div className="w-[420px] bg-[#f7f2ea] p-10 rounded-2xl shadow-lg">

        <h1 className="text-3xl text-center mb-6">
          Register
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="w-full p-3 border rounded-full"
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full p-3 border rounded-full"
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full p-3 border rounded-full"
          />

          <button
            type="submit"
            className="w-full bg-yellow-700 text-white p-3 rounded-full"
          >
            Register
          </button>

        </form>

      </div>

    </div>
  );
}

export default Register;