import { useState } from "react";
import { toast } from "react-toastify";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 const handleLogin = async () => {

  if (!email || !password) {
    toast.warning("Enter email & password");
    return;
  }

  try {

    const res = await fetch(
      "http://localhost:3001/users/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const data = await res.json();

    console.log(data);


    // ✅ login success
    if (data.token) {

      toast.success("Login success");

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      setTimeout(() => {
        window.location.href = "/";
      }, 1000);

    }


    // ✅ user not found
    else if (
      data.message === "User not found"
    ) {

      toast.error(
        "Please Register"
      );

      setTimeout(() => {
        window.location.href =
          "/register";
      }, 1500);

    }


    // ✅ wrong password
    else if (
      data.message === "Invalid password"
    ) {

      toast.error(
        "Wrong password"
      );

    }


    else {

      toast.error(
        data.message || "Login failed"
      );

    }

  } catch (err) {

    toast.error("Server error");

  }

};
  return (
    <div className="bg-gray-100 flex justify-center items-center h-screen">

      <div className="bg-white p-8 w-[350px] rounded-xl shadow-lg">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full p-2 mb-3 border rounded"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full p-2 mb-4 border rounded"
        />

        <button
          onClick={handleLogin}
          className="w-full p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Login
        </button>

        <p className="text-center mt-3">
          Don't have account?

          <a
            href="/register"
            className="text-blue-500 ml-1"
          >
            Register
          </a>

        </p>

      </div>

    </div>
  );
}

export default Login;