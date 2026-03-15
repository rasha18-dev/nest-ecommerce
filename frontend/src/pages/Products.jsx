import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function Products() {

  const [products, setProducts] = useState([]);

  const token = localStorage.getItem("token");

  const user =
    JSON.parse(localStorage.getItem("user"));

  if (!token) {
    window.location.href = "/login";
  }

  useEffect(() => {

    fetch("http://localhost:3001/products")
      .then(res => res.json())
      .then(data => setProducts(data));

  }, []);


 const addCart = async (id) => {

  if (!user) {
    toast.error("Login first");
    return;
  }

  try {

    const res = await fetch(
      "http://localhost:3001/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          user_id: user.id,
          product_id: id
        })
      }
    );

    if (res.ok) {
      toast.success("Added to cart");
    } else {
      toast.error("Cart failed");
    }

  } catch (err) {
    toast.error("Server error");
  }

};

  return (

    <div className="bg-gray-100 min-h-screen p-5">

      <h1 className="text-3xl font-bold mb-5">
        Products
      </h1>

      <div className="flex flex-wrap gap-5">

        {products.map(p => (

          <div
            key={p.id}
            className="bg-white p-4 w-[220px] rounded-xl shadow-md"
          >

         <img
  src={`/${p.image}`}
  className="w-full h-[130px] object-cover rounded"
/>

            <h3 className="text-lg font-semibold mt-2">
              {p.name}
            </h3>

            <p className="text-gray-600">
              ₹ {p.price}
            </p>

            <button
              onClick={() => addCart(p.id)}
              className="
              w-full mt-3
              bg-green-500
              text-white
              py-2
              rounded-lg
              hover:bg-green-600
              "
            >
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Products;