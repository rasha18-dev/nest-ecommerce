import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useEffect, useState } from "react";

function Navbar() {

  const [count, setCount] = useState(0);

  const token = localStorage.getItem("token");

  // ✅ SAFE USER PARSE
  let user = null;

  try {
    const storedUser = localStorage.getItem("user");
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch {
    user = null;
  }


  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };


  useEffect(() => {

    const loadCart = async () => {

      try {

        const res = await fetch(
          "http://localhost:3001/cart"
        );

        const data = await res.json();


        // ✅ SAFE PARSE AGAIN
        let userData = null;

        try {
          const storedUser = localStorage.getItem("user");
          userData = storedUser ? JSON.parse(storedUser) : null;
        } catch {
          userData = null;
        }


        if (!userData) {
          setCount(0);
          return;
        }

        const myCart =
          data.filter(
            c => c.user_id === userData.id
          );

        setCount(myCart.length);

      } catch (err) {
        console.log("cart error");
      }

    };

    loadCart();

    const interval = setInterval(
      loadCart,
      1000
    );

    return () => clearInterval(interval);

  }, [token]);


  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo & Links */}
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
              LuxeCart
            </Link>
            <div className="hidden md:flex items-center gap-6">
              
              <Link to="/products" className="text-slate-600 hover:text-rose-600 font-medium transition-colors">
                 All Products
              </Link>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-6">
            <Link to="/cart" className="relative p-2 text-slate-600 hover:text-rose-600 transition-colors">
              <FaShoppingCart className="w-6 h-6" />
              {count > 0 && (
                <span className="absolute top-0 right-0 -mr-1 -mt-1 bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {count}
                </span>
              )}
            </Link>

            {token ? (
              <button 
                onClick={logout}
                className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-rose-600 transition-colors"
              >
                Logout
              </button>
            ) : (
              <Link 
                to="/login"
                className="px-5 py-2 text-sm font-semibold text-white bg-rose-500 rounded-full hover:bg-rose-600 transition-all shadow-md hover:shadow-rose-100"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;