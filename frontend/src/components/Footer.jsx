import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-900 pt-20 pb-10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-bold bg-gradient-to-r from-rose-400 to-pink-400 bg-clip-text text-transparent">
              LuxeCart
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Redefining the online shopping experience with premium quality products and world-class service. Your style, our passion.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all transform hover:-translate-y-1">
                <FaFacebook />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all transform hover:-translate-y-1">
                <FaTwitter />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all transform hover:-translate-y-1">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-rose-500 hover:text-white transition-all transform hover:-translate-y-1">
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><Link to="/products" className="hover:text-rose-400 transition-colors">All Products</Link></li>
              <li><Link to="/categories" className="hover:text-rose-400 transition-colors">Categories</Link></li>
              <li><Link to="/deals" className="hover:text-rose-400 transition-colors">Today's Deals</Link></li>
              <li><Link to="/new" className="hover:text-rose-400 transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white text-lg font-bold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-rose-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-rose-400 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© 2026 LuxeCart. All rights reserved.</p>
          <div className="flex gap-8">
            <span>Built with React + Tailwind</span>
            <span>Secured Payments</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
