import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaSearch, FaFilter } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

const categories = ["All", "Laptop", "Mobile", "Headset", "Watch"];

const SAMPLE_PRODUCTS = [
  { id: 1, name: "MacBook Pro M3", price: 169900, oldPrice: 189900, category: "Laptop", image: "laptop.jpg", rating: 4.9, reviewsCount: "2.4k" },
  { id: 2, name: "iPhone 15 Pro", price: 134900, oldPrice: 144900, category: "Mobile", image: "phone.jpg", rating: 4.8, reviewsCount: "5.1k" },
  { id: 3, name: "Sony WH-1000XM5", price: 29990, oldPrice: 34990, category: "Headset", image: "headset.jpg", rating: 4.7, reviewsCount: "1.2k" },
  { id: 4, name: "Apple Watch Ultra 2", price: 89900, oldPrice: 94900, category: "Watch", image: "watch.jpg", rating: 4.9, reviewsCount: "850" },
  { id: 5, name: "Dell XPS 15", price: 145000, oldPrice: 159900, category: "Laptop", image: "category-electronics.png", rating: 4.6, reviewsCount: "1.1k" },
  { id: 6, name: "Gaming Mouse Pro", price: 8999, oldPrice: 12999, category: "Electronics", image: "mouse.jpg", rating: 4.8, reviewsCount: "3.2k" },
  { id: 7, name: "Mechanical Keyboard", price: 12999, oldPrice: 15999, category: "Electronics", image: "keyboard.jpg", rating: 4.5, reviewsCount: "920" },
  { id: 8, name: "Samsung S24 Ultra", price: 124999, oldPrice: 134999, category: "Mobile", image: "phone.jpg", rating: 4.8, reviewsCount: "1.5k" },
];

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("Latest");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
    }
  }, [token]);

  // Frontend Filtering & Sorting Logic
  const filteredProducts = SAMPLE_PRODUCTS
    .filter(product => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "Price: Low to High") return a.price - b.price;
      if (sortBy === "Price: High to Low") return b.price - a.price;
      if (sortBy === "Rating") return b.rating - a.rating;
      return 0; // Latest/Default
    });

  const addCart = async (id) => {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (!user) {
    toast.error("Login first");
    return;
  }

  try {

    await fetch(
      "http://localhost:3001/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          product_id: id,
        }),
      }
    );

    const product =
      SAMPLE_PRODUCTS.find(
        p => p.id === id
      );

    toast.success(
      product.name + " added to cart"
    );

  } catch (err) {

    toast.error("Cart error");

  }

};
  return (
    <div className="bg-white min-h-screen">
      {/* Premium Gradient Header */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-800 pt-24 pb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] -mr-48 -mt-48 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/5 rounded-full blur-[120px] -ml-48 -mb-48"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 bg-rose-500/20 text-rose-400 text-[10px] font-black rounded-full tracking-widest uppercase mb-4 border border-rose-500/30">
            Exclusive Marketplace
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Elevate Your <span className="text-rose-500 underline decoration-rose-500/30">Lifestyle</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto font-medium text-lg md:text-xl">
            World-class technology meets premium design. Explore our collection of high-end essentials.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
        {/* Advanced Filter & Search Bar */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-rose-900/10 p-5 md:p-8 mb-20 border border-slate-100 backdrop-blur-xl">
          <div className="flex flex-col xl:flex-row gap-8 items-center">
            {/* Search */}
            <div className="relative flex-1 w-full group">
              <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-rose-400 w-5 h-5 group-focus-within:scale-110 transition-transform" />
              <input 
                type="text"
                placeholder="Search products by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-16 pr-8 py-5 rounded-2xl bg-slate-50 border-none focus:ring-2 focus:ring-rose-500/20 focus:bg-white transition-all outline-none text-slate-900 font-bold text-lg"
              />
            </div>

            {/* Sorting & Categories Wrapper */}
            <div className="flex flex-col md:flex-row items-center gap-6 w-full xl:w-auto">
              {/* Categories */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-3.5 rounded-2xl text-xs font-black transition-all duration-300 uppercase tracking-widest ${
                      selectedCategory === cat 
                      ? "bg-rose-500 text-white shadow-xl shadow-rose-200 -translate-y-1" 
                      : "bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort Dropdown */}
              <div className="relative min-w-[200px]">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full appearance-none px-6 py-4 rounded-2xl bg-slate-100 text-slate-600 font-bold text-xs uppercase tracking-widest cursor-pointer outline-none hover:bg-slate-200 transition-colors border-none focus:ring-2 focus:ring-rose-500/20"
                >
                  <option>Latest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Rating</option>
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <FaFilter className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Product Grid */}
        <div className="mb-32">
          <div className="flex justify-between items-center mb-12 border-b border-slate-100 pb-8">
            <h2 className="text-3xl font-black text-slate-900">
              {selectedCategory} <span className="text-rose-500">Selection</span>
            </h2>
            <div className="text-sm font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-full">
              {filteredProducts.length} Results
            </div>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
              {filteredProducts.map(p => (
                <ProductCard 
                  key={p.id} 
                  product={p} 
                  onAddCart={addCart} 
                />
              ))}
            </div>
          ) : (
            <div className="py-40 text-center bg-slate-50 rounded-[4rem] border-2 border-dashed border-slate-200">
              <div className="text-9xl mb-8 animate-bounce">🔭</div>
              <h3 className="text-4xl font-black text-slate-900 mb-4">No results for this view</h3>
              <p className="text-slate-500 text-lg font-medium max-w-md mx-auto">Try resetting filters or changing your search criteria for premium selection.</p>
              <button 
                onClick={() => {setSearchTerm(""); setSelectedCategory("All"); setSortBy("Latest");}}
                className="mt-10 px-8 py-4 bg-rose-500 text-white rounded-2xl font-black shadow-xl shadow-rose-100 hover:bg-rose-600 transition-all active:scale-95"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}



export default Products;

