import { FaShoppingCart, FaStar } from 'react-icons/fa';

const ProductCard = ({ product, onAddCart }) => {
  const discount = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 flex flex-col relative">
      {/* Discount Badge */}
      {discount > 0 && (
        <div className="absolute top-4 left-4 z-10 bg-rose-500 text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg shadow-rose-200">
          {discount}% OFF
        </div>
      )}

      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={`/${product.image}`} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <FaStar className="text-yellow-400 w-3 h-3" />
          <span className="text-[10px] font-bold text-slate-700">{product.rating || '4.5'}</span>
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button 
            onClick={() => onAddCart(product.id)}
            className="w-12 h-12 bg-rose-500 text-white rounded-full flex items-center justify-center shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-rose-600 active:scale-90"
          >
            <FaShoppingCart />
          </button>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">
            {product.category || 'Premium Tech'}
          </span>
          <span className="text-[10px] font-bold text-slate-400">
            ({product.reviewsCount || '1.2k'} reviews)
          </span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-rose-500 transition-colors line-clamp-1">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-4 flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <p className="text-2xl font-black text-slate-900 leading-none">
              ₹{product.price.toLocaleString()}
            </p>
            {product.oldPrice && (
              <p className="text-sm font-bold text-slate-400 line-through">
                ₹{product.oldPrice.toLocaleString()}
              </p>
            )}
          </div>
          
          <button 
            onClick={() => onAddCart(product.id)}
            className="w-full mt-4 py-3 bg-slate-900 text-white text-xs font-black rounded-2xl hover:bg-rose-500 transition-all shadow-xl shadow-slate-200 hover:shadow-rose-100 active:scale-95 flex items-center justify-center gap-2"
          >
            <FaShoppingCart className="w-3 h-3" />
            ADD TO BAG
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
