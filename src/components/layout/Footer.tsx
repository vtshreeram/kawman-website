// ** import core packages
import { Link } from 'react-router-dom';

// ** import icons
import { Phone, Mail, Twitter, Facebook, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-dark pt-24 pb-8 px-6 md:px-12 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          
          <div className="lg:col-span-4 pr-8">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <svg className="w-10 h-10 text-white" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"></circle>
                <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="2"></circle>
                <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="3"></circle>
              </svg>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold tracking-tight text-white leading-none">Kawman ExAct</span>
                <span className="text-xs text-white/70 tracking-wide mt-1">Leading Innovations. Improving Performances</span>
              </div>
            </Link>
            <p className="text-base text-white/80 mb-8 leading-relaxed pr-4">
              Trusted in advanced microencapsulated, specialty ingredients for Pharma, Nutra, Cosmetic, and Food — driving science-led formulation success.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-base text-white/90">
                <Phone className="w-5 h-5 text-white/70" strokeWidth="1.5" />
                <span>Ph No: <span className="ml-2">91 44 44212345-274</span></span>
              </div>
              <div className="flex items-center gap-3 text-base text-white/90">
                <Mail className="w-5 h-5 text-white/70" strokeWidth="1.5" />
                <span>Email: <span className="ml-2">info@kawmanexact.com</span></span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <h4 className="text-lg font-medium mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/about" className="text-base text-white/80 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/product" className="text-base text-white/80 hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/science" className="text-base text-white/80 hover:text-white transition-colors">Science</Link></li>
              <li><Link to="/news" className="text-base text-white/80 hover:text-white transition-colors">News &amp; Resources</Link></li>
              <li><Link to="/contact" className="text-base text-white/80 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div className="lg:col-span-3">
            <h4 className="text-lg font-medium mb-6">Our Products</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/product" className="text-base text-white/80 hover:text-white transition-colors">CafRelExAct</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">α KetoExAct</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">TelmiExAct</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">CarniExAct</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">NacExAct</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">VitExAct B12</Link></li>
            </ul>
          </div>
          
          <div className="lg:col-span-3">
            <h4 className="text-lg font-medium mb-6">Legal</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">Regulatory &amp; Quality</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">Cookie Statement</Link></li>
              <li><Link to="#" className="text-base text-white/80 hover:text-white transition-colors">Accessibility Statement</Link></li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-base text-white/60">
            © Copyright 2025. All Rights Reserved by kawmanexact.com
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Twitter className="w-4 h-4 text-white" strokeWidth="1.5" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Facebook className="w-4 h-4 text-white" strokeWidth="1.5" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Linkedin className="w-4 h-4 text-white" strokeWidth="1.5" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
              <Instagram className="w-4 h-4 text-white" strokeWidth="1.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
