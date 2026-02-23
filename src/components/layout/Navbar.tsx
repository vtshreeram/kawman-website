// ** import core packages
import { Link } from 'react-router-dom';

// ** import icons
import { ChevronDown, Menu } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 py-4 px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-3">
        <svg className="w-10 h-10 text-accent-main" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"></circle>
          <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="2"></circle>
          <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="3"></circle>
        </svg>
        <div className="flex flex-col">
          <span className="text-2xl font-semibold tracking-tight text-primary-main leading-none">Kawman ExAct</span>
          <span className="text-xs text-gray-500 tracking-wide mt-1">Leading Innovations. Improving Performances</span>
        </div>
      </Link>
      
      <div className="hidden lg:flex items-center gap-8">
        <Link to="/" className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors">Home</Link>
        <Link to="/about" className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors">About</Link>
        <Link to="/product" className="flex items-center gap-1 cursor-pointer text-base font-medium text-gray-500 hover:text-gray-900 transition-colors">
          Products <ChevronDown className="w-4 h-4" strokeWidth="1.5" />
        </Link>
        <div className="flex items-center gap-1 cursor-pointer text-base font-medium text-gray-500 hover:text-gray-900 transition-colors">
          Science <ChevronDown className="w-4 h-4" strokeWidth="1.5" />
        </div>
        <Link to="/news" className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors">News &amp; Resources</Link>
        <Link to="/contact" className="text-base font-medium text-gray-500 hover:text-gray-900 transition-colors">Contact</Link>
      </div>

      <button className="hidden md:block bg-primary-main text-white px-6 py-2.5 rounded text-base font-medium hover:bg-primary-hover transition-colors shadow-sm">
        Request Sample
      </button>
      
      <button className="lg:hidden text-gray-600">
        <Menu className="w-6 h-6" strokeWidth="1.5" />
      </button>
    </nav>
  );
}
