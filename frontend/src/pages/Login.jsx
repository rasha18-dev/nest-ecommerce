import { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaLock, FaEnvelope, FaChevronRight, FaArrowLeft } from "react-icons/fa";
import Footer from "../components/Footer";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      toast.warning("Enter email & password");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (data.token) {
        toast.success("Login success");
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);
      } else if (data.message === "User not found") {
        toast.error("Please Register");
        setTimeout(() => {
          window.location.href = "/register";
        }, 1500);
      } else if (data.message === "Invalid password") {
        toast.error("Wrong password");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (err) {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex items-center justify-center p-6 relative overflow-hidden bg-slate-50">
        {/* Decorative Blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] -ml-24 -mt-24 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px] -mr-24 -mb-24 pointer-events-none"></div>

        <div className="w-full max-w-md relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-rose-500 font-black text-xs uppercase tracking-widest transition-colors mb-12 group">
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>

          <div className="bg-white rounded-[3rem] p-10 md:p-12 shadow-2xl shadow-rose-900/10 border border-slate-100">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 text-[10px] font-black rounded-full tracking-widest uppercase mb-4">
                Welcome Back
              </span>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                Log In to <span className="text-rose-500">Luxe</span>
              </h2>
            </div>

            <div className="space-y-6">
              <div className="relative group">
                <FaEnvelope className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors" />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-14 pr-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/20 focus:bg-white transition-all outline-none text-slate-900 font-bold text-sm"
                />
              </div>

              <div className="relative group">
                <FaLock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/20 focus:bg-white transition-all outline-none text-slate-900 font-bold text-sm"
                />
              </div>

              {/* <div className="flex justify-end pt-2">
                <button className="text-[10px] font-black text-rose-500 uppercase tracking-widest hover:underline">
                  Forgot Password?
                </button>
              </div> */}

              <button
                onClick={handleLogin}
                disabled={loading}
                className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-slate-200 hover:bg-rose-500 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-4 disabled:opacity-70"
              >
                {loading ? "Authenticating..." : "Sign In"} <FaChevronRight className="w-3 h-3" />
              </button>

              <div className="pt-8 text-center">
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                  New to Luxe?{" "}
                  <Link
                    to="/register"
                    className="text-rose-500 hover:underline ml-2"
                  >
                    Create Account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
