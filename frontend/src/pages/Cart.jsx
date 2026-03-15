import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function Cart() {

  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  const token = localStorage.getItem("token");

  const user =
    JSON.parse(localStorage.getItem("user"));


  // ✅ protect page
  if (!token) {
    window.location.href = "/login";
  }


  useEffect(() => {

    fetch("http://localhost:3001/cart")
      .then(res => res.json())
      .then(data => setCart(data));

    fetch("http://localhost:3001/products")
      .then(res => res.json())
      .then(data => setProducts(data));

  }, []);



  const removeItem = async (id) => {

  await fetch(
    "http://localhost:3001/cart/" + id,
    {
      method: "DELETE",
    }
  );

  setCart(prev =>
    prev.filter(c => c.id !== id)
  );

  toast.success("Removed");

};



  const getProduct = (id) => {

    return products.find(
      p => p.id === id
    );

  };


  return (

    <div className="bg-gray-100 min-h-screen p-5">

      <h1 className="text-3xl font-bold mb-5">
        Cart
      </h1>

      <div className="flex gap-5 flex-wrap">

        {cart
          .filter(c => c.user_id === user?.id)
          .map(c => {

            const product =
              getProduct(c.product_id);

            if (!product) return null;

            return (

              <div
                key={c.id}
                className="bg-white p-4 w-[200px] rounded-lg shadow"
              >

                <img
  src={`/${product.image}`}
  className="w-[150px] h-[120px] object-cover"
/>

                <h3 className="text-lg font-semibold mt-2">
                  {product.name}
                </h3>

                <p className="text-gray-600">
                  ₹ {product.price}
                </p>


                <button
                  onClick={() => removeItem(c.id)}
                  className="
                  w-full mt-2
                  bg-red-500
                  text-white
                  py-1
                  rounded
                  hover:bg-red-600
                  "
                >
                  Remove
                </button>

              </div>

            );

          })}

      </div>

    </div>

  );

}

export default Cart;