const Newsletter = () => {
  return (
    <section className="py-20 bg-rose-500 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-rose-400 rounded-full opacity-50 blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-pink-400 rounded-full opacity-50 blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Join Our Newsletter</h2>
            <p className="text-rose-50 text-lg max-w-xl font-medium">
              Get exclusive deals, new arrivals, and the latest style trends delivered straight to your inbox. No spam, just pure inspiration.
            </p>
          </div>
          
          <div className="w-full max-w-md">
            <form className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-rose-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition-all"
                required
              />
              <button 
                type="submit"
                className="px-8 py-4 bg-white text-rose-600 font-bold rounded-full hover:bg-slate-50 transition-all shadow-xl hover:shadow-rose-700/50 active:scale-95"
              >
                Subscribe
              </button>
            </form>
            <p className="text-rose-100 text-sm mt-4 text-center lg:text-left">
              By subscribing, you agree to our <span className="underline cursor-pointer">Privacy Policy</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
