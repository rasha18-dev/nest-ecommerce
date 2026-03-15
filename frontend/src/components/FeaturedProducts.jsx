import { useState, useEffect } from 'react';
import { FaEye, FaCartPlus, FaStar } from 'react-icons/fa';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch products from the provided API
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:3001/products');
        const data = await res.json();
        setProducts(data.slice(0, 8)); // Show top 8 products
        setLoading(false);
      } catch (err) {
        console.error('Error fetching products:', err);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return (
    <div className="py-20 text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
    </div>
  );

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Featured Products</h2>
            <p className="text-slate-600 font-medium">Our most loved items this week</p>
          </div>
          {/* <button className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors underline-offset-4 hover:underline">
            View All Products
          </button> */}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img 
                  src={product.image || 'https://via.placeholder.com/400'} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                  <FaStar className="text-yellow-400 w-3 h-3" />
                  <span className="text-xs font-bold text-slate-700">4.8</span>
                </div>
                
                {/* Actions Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-indigo-600 hover:text-white transition-all shadow-lg scale-90 group-hover:scale-100 duration-300">
                    <FaEye />
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 hover:bg-indigo-600 hover:text-white transition-all shadow-lg scale-90 group-hover:scale-100 duration-300 delay-75">
                    <FaCartPlus />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2 block">
                  {product.category || 'New Arrival'}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2 truncate">
                  {product.name}
                </h3>
                <div className="flex justify-between items-center mt-4">
                  <p className="text-xl font-bold text-slate-900">
                    {product.price}
                  </p>
                  {/* <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                    Add to Cart
                  </button> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
