import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { FaTrash, FaPlus, FaMinus, FaChevronLeft, FaShoppingBag, FaArrowRight } from "react-icons/fa";
import Footer from "../components/Footer";

function Cart() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
      return;
    }

    fetch("http://localhost:3001/cart")
      .then(res => res.json())
      .then(data => {
        const userCart = data.filter(c => c.user_id === user?.id);
        setCart(userCart);
        // Initialize quantities
        const initialQuants = {};
        userCart.forEach(item => {
          initialQuants[item.id] = 1;
        });
        setQuantities(initialQuants);
      });

    fetch("http://localhost:3001/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [token, user?.id]);

  const removeItem = async (id) => {
    try {
      await fetch(`http://localhost:3001/cart/${id}`, { method: "DELETE" });
      setCart(prev => prev.filter(c => c.id !== id));
      toast.success("Item removed from bag");
    } catch (error) {
      toast.error("Failed to remove item");
    }
  };

  const updateQuantity = (id, delta) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta)
    }));
  };

  const getProduct = (id) => products.find(p => p.id === id);

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => {
      const product = getProduct(item.product_id);
      return total + (product ? product.price * (quantities[item.id] || 1) : 0);
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const shipping = subtotal > 50000 ? 0 : 500;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="bg-white min-h-screen flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="w-64 h-64 bg-rose-50 rounded-full flex items-center justify-center mb-10 animate-pulse">
            <FaShoppingBag className="text-rose-500 text-8xl" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Your bag is <span className="text-rose-500">empty</span></h1>
          <p className="text-slate-500 text-lg mb-12 font-medium">Looks like you haven't added anything yet.</p>
          <Link 
            to="/products"
            className="px-12 py-5 bg-slate-900 text-white rounded-2xl font-black shadow-2xl shadow-slate-200 hover:bg-rose-500 transition-all flex items-center gap-3 active:scale-95"
          >
            Start Shopping <FaArrowRight />
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="mb-16">
          <Link to="/products" className="inline-flex items-center gap-2 text-slate-400 hover:text-rose-500 font-black text-xs uppercase tracking-widest transition-colors mb-8 group">
            <FaChevronLeft className="group-hover:-translate-x-1 transition-transform" /> Back to shopping
          </Link>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight">
            Shopping <span className="text-rose-500">Bag</span>
            <span className="ml-4 text-sm font-bold text-slate-400 bg-slate-100 px-4 py-1 rounded-full uppercase">
              {cart.length} Items
            </span>
          </h1>
        </div>

        <div className="flex flex-col xl:flex-row gap-16">
          {/* Cart Items List */}
          <div className="flex-1 space-y-8">
            {cart.map(item => {
              const product = getProduct(item.product_id);
              if (!product) return null;
              const quant = quantities[item.id] || 1;

              return (
                <div key={item.id} className="group bg-white rounded-[2.5rem] p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500">
                  {/* Product Image */}
                  <div className="w-40 h-40 bg-slate-50 rounded-[2rem] overflow-hidden flex-shrink-0 relative group-hover:scale-105 transition-transform duration-500">
                    <img src={`/${product.image}`} alt={product.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 text-center md:text-left">
                    <span className="text-[10px] font-black text-rose-500 tracking-widest uppercase mb-2 block">{product.category || 'Tech'}</span>
                    <h3 className="text-xl font-black text-slate-900 mb-2 truncate group-hover:text-rose-500 transition-colors">{product.name}</h3>
                    <p className="text-2xl font-black text-slate-900 mb-4">₹{product.price.toLocaleString()}</p>
                    
                    <button onClick={() => removeItem(item.id)} className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-rose-500 uppercase tracking-widest transition-colors">
                      <FaTrash className="w-3 h-3" /> Remove from bag
                    </button>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center bg-slate-50 p-2 rounded-2xl border border-slate-100 shadow-inner">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-white rounded-xl transition-all"
                    >
                      <FaMinus className="w-3 h-3" />
                    </button>
                    <span className="w-12 text-center font-black text-slate-900">{quant}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-white rounded-xl transition-all"
                    >
                      <FaPlus className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Total for this Item */}
                  <div className="text-right min-w-[120px]">
                    <p className="text-2xl font-black text-slate-900">₹{(product.price * quant).toLocaleString()}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full xl:w-[450px]">
            <div className="sticky top-32 bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white shadow-2xl shadow-rose-900/20 overflow-hidden relative">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>

              <h2 className="text-3xl font-black mb-12 relative z-10">Order <span className="text-rose-500">Summary</span></h2>
              
              <div className="space-y-6 relative z-10">
                <div className="flex justify-between text-slate-400 font-bold uppercase tracking-widest text-xs">
                  <span>Bag Subtotal</span>
                  <span className="text-white">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold uppercase tracking-widest text-xs">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-rose-500" : "text-white"}>
                    {shipping === 0 ? "FREE" : `₹${shipping.toLocaleString()}`}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 font-bold uppercase tracking-widest text-xs">
                  <span>Tax (GST 18%)</span>
                  <span className="text-white">₹{tax.toLocaleString()}</span>
                </div>
                
                <div className="h-px bg-slate-800 my-8"></div>
                
                <div className="flex justify-between items-end mb-12">
                  <div>
                    <h3 className="text-xs font-black text-rose-500 uppercase tracking-widest mb-1">Total Amount</h3>
                    <p className="text-5xl font-black tracking-tight">₹{total.toLocaleString()}</p>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 p-6 rounded-3xl mb-12">
                  <p className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span> HAVE A PROMO CODE?
                  </p>
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      placeholder="Enter code" 
                      className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-rose-500/50 transition-colors"
                    />
                    <button className="bg-white text-slate-900 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all">Apply</button>
                </div>
                </div>

                <button className="w-full py-6 bg-rose-500 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-rose-500/40 hover:bg-rose-600 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-4">
                  Proceed to Checkout <FaArrowRight className="w-4 h-4" />
                </button>
                
                <p className="text-[10px] text-center text-slate-500 font-bold uppercase tracking-widest mt-8">
                  Security Guaranteed • Fast Shipping • Easy Returns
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

export default Cart;