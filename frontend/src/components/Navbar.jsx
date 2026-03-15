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

    <div
      style={{
        background: "white",
        padding: 15,
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "1px solid #ddd",
        alignItems: "center",
      }}
    >

      {/* Left */}
      <div style={{ display: "flex", gap: 20 }}>

        <Link to="/">Home</Link>

        <Link to="/products">
          Products
        </Link>

      </div>


      {/* Right */}
      <div
        style={{
          display: "flex",
          gap: 20,
          alignItems: "center",
        }}
      >

        <Link
          to="/cart"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5
          }}
        >

          <FaShoppingCart />

          <span>{count}</span>

        </Link>


        {token ? (

          <button onClick={logout}>
            Logout
          </button>

        ) : (

          <Link to="/login">
            Login
          </Link>

        )}

      </div>

    </div>

  );

}

export default Navbar;