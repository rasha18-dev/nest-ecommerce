import { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaUser, FaLock, FaEnvelope, FaChevronRight, FaArrowLeft } from "react-icons/fa";
import Footer from "../components/Footer";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.warning("Fill all fields");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:3001/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success("Register success");
        setTimeout(() => {
          window.location.href = "/login";
        }, 1000);
      } else {
        toast.error(data.message || "Register failed");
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
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] -mr-24 -mt-24 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px] -ml-24 -mb-24 pointer-events-none"></div>

        <div className="w-full max-w-md relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-rose-500 font-black text-xs uppercase tracking-widest transition-colors mb-12 group">
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Home
          </Link>

          <div className="bg-white rounded-[3rem] p-10 md:p-12 shadow-2xl shadow-rose-900/10 border border-slate-100">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 text-[10px] font-black rounded-full tracking-widest uppercase mb-4">
                Join Luxe
              </span>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight">
                Create <span className="text-rose-500">Account</span>
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group">
                <FaUser className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors" />
                <input
                  name="name"
                  placeholder="Full Name"
                  onChange={handleChange}
                  className="w-full pl-14 pr-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/20 focus:bg-white transition-all outline-none text-slate-900 font-bold text-sm"
                />
              </div>

              <div className="relative group">
                <FaEnvelope className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors" />
                <input
                  name="email"
                  placeholder="Email Address"
                  onChange={handleChange}
                  className="w-full pl-14 pr-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/20 focus:bg-white transition-all outline-none text-slate-900 font-bold text-sm"
                />
              </div>

              <div className="relative group">
                <FaLock className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors" />
                <input
                  name="password"
                  type="password"
                  placeholder="Create Password"
                  onChange={handleChange}
                  className="w-full pl-14 pr-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/20 focus:bg-white transition-all outline-none text-slate-900 font-bold text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-slate-900 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-slate-200 hover:bg-rose-500 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-4 disabled:opacity-70"
              >
                {loading ? "Creating Bag..." : "Register Now"} <FaChevronRight className="w-3 h-3" />
              </button>

              <div className="pt-8 text-center">
                <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                  Already have account?{" "}
                  <Link
                    to="/login"
                    className="text-rose-500 hover:underline ml-2"
                  >
                    Log In
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Register;