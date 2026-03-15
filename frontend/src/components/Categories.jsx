const categories = [
  {
    name: 'Fashion',
    description: 'Timeless style for everyone',
    image: '/category-fashion.png',
    color: 'bg-rose-100'
  },
  {
    name: 'Electronics',
    description: 'Cutting-edge technology',
    image: '/category-electronics.png',
    color: 'bg-blue-100'
  },
  {
    name: 'Home Decor',
    description: 'Elegance for your space',
    image: '/category-home.png',
    color: 'bg-emerald-100'
  }
];

const Categories = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Shop by Category</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div 
              key={category.name}
              className="group relative overflow-hidden rounded-3xl cursor-pointer hover:shadow-2xl transition-all duration-500"
            >
              <div className={`aspect-[4/5] ${category.color} overflow-hidden`}>
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-slate-200 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {category.description}
                </p>
                <div className="mt-4 w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-900 opacity-0 group-hover:opacity-100 transform -rotate-45 group-hover:rotate-0 transition-all duration-500 delay-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
