import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Background with subtle pink tint and high-end image */}
      <div className="absolute inset-0">
        <img
          src="/pink-tech-banner.png"
          alt="Modern Pink workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-50/80 via-rose-50/40 to-transparent" />
      </div>

      {/* Decorative Blob for depth */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-rose-100 rounded-full blur-3xl opacity-30 animate-pulse" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-40 lg:py-56 flex flex-col items-start gap-10">
        <div className="space-y-4">
          <span className="inline-block px-4 py-1.5 bg-rose-100 text-rose-600 text-sm font-bold rounded-full tracking-wide uppercase shadow-sm border border-rose-200">
            Premium Tech Collection
          </span>
          <h3 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[1.1] tracking-tight">
            Design Meets <br />
            <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent">
              High Performance
            </span>
          </h3>
          <p className="text-lg md:text-xl text-slate-700 max-w-xl font-medium leading-relaxed">
            Experience the ultimate workspace aesthetic. High-performance gadgets meticulously designed for those who value both power and beauty.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-5">
          <Link to="/products" className="px-10 py-4 bg-rose-500 text-white font-bold rounded-2xl hover:bg-rose-600 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-rose-200">
            Explore Pink Edition
          </Link>
          <Link to="/products" className="px-10 py-4 bg-white/60 backdrop-blur-md text-slate-900 font-bold rounded-2xl border border-slate-200 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 transition-all duration-300 shadow-sm">
            View All Series
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
