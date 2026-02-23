// ** import core packages
import { Link } from 'react-router-dom';

// ** import icons
import { Zap, Shield, ArrowRight, Calendar, Clock, HelpCircle, ChevronDown } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center justify-center">
        {/* Background Image Placeholder */}
        <img src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2070&auto=format&fit=crop" alt="Scientists in lab" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary-dark/70 mix-blend-multiply"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-white mb-8 leading-tight">
            Leading Innovations<br/>Improving Performances
          </h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/product" className="bg-primary-dark text-white px-8 py-3 rounded text-lg font-medium hover:bg-primary-light transition-colors border border-transparent">Explore Products</Link>
            <Link to="/contact" className="bg-white text-gray-900 px-8 py-3 rounded text-lg font-medium hover:bg-gray-50 transition-colors">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Science of Performance */}
      <section className="w-full bg-surface-main py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24">
          <div className="md:col-span-4">
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight text-gray-900">The Science of Performance</h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              At Kawman ExAct, we don't just process ingredients; we refine/enhance them. We believe that the most powerful substances on Earth reach their true potential only when treated with patience, intention, and a deep respect for natural chemistry.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our philosophy is rooted in the ancient wisdom of the earthen pot. In a world of sterile stainless steel and hurried production, we look to the potter's wheel and the clay vessel as our North Star.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-surface-main pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <img src="https://images.unsplash.com/photo-1579548122080-c35fd6820ecb?q=80&w=2070&auto=format&fit=crop" alt="Lab scientists" className="w-full h-[400px] object-cover rounded-xl shadow-sm" />
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-12 lg:pl-12">
            {/* Feature 1 */}
            <div>
              <div className="bg-accent-main w-12 h-12 rounded flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-gray-900 mb-3">We Enhance Products</h3>
              <p className="text-lg text-gray-600">Lorem ipsum dolor sit amet consectetur. Sit tellus faucibus.</p>
            </div>
            {/* Feature 2 */}
            <div>
              <div className="bg-accent-main w-12 h-12 rounded flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold tracking-tight text-gray-900 mb-3">We Solve Your Problems</h3>
              <p className="text-lg text-gray-600">Lorem ipsum dolor sit amet consectetur. Sagittis sapien elit arcu.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products */}
      <section className="w-full py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900">Our Products</h2>
            <p className="text-lg text-gray-600">Our encapsulation expertise is validated through consistent outcomes</p>
            <div className="mt-12 opacity-20">
              {/* Decorative Graphic */}
              <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="60" cy="60" r="50" stroke="var(--color-primary-dark)" strokeWidth="10"></circle>
                <circle cx="60" cy="60" r="30" stroke="var(--color-primary-dark)" strokeWidth="8"></circle>
                <path d="M60 40V80M40 60H80" stroke="var(--color-primary-dark)" strokeWidth="8"></path>
              </svg>
            </div>
          </div>
          
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-100 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1614935151651-0bea6508ab07?q=80&w=2070&auto=format&fit=crop" alt="Laboratory liquids" className="w-full h-[300px] object-cover" />
              <div className="p-10">
                <h3 className="text-2xl font-semibold tracking-tight text-gray-900 mb-4">CafRelExAct</h3>
                <p className="text-lg text-gray-600 mb-8">A precision-engineered microencapsulated caffeine solution developed for controlled-release applications. Designed to improve stability, reduce bitterness, and enable pre...</p>
                <Link to="/product" className="inline-flex items-center gap-2 text-base font-medium text-primary-dark hover:opacity-80 transition-opacity">
                  Explore
                  <ArrowRight className="w-4 h-4" strokeWidth="1.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Applications */}
      <section className="w-full bg-surface-main py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900 mb-4">From Across the Industry</h2>
            <p className="text-lg text-gray-600">Tailored encapsulated solutions designed for diverse formulation needs.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Card 1: Pharma */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col h-[600px]">
              <div className="p-8 flex flex-col flex-grow">
                <span className="inline-block px-3 py-1 rounded-full border border-gray-200 text-sm font-medium text-gray-600 w-fit mb-4">Pharma</span>
                <h3 className="text-2xl font-semibold tracking-tight text-gray-900 mb-4">Encapsulation Advancing Drug Stability</h3>
                <p className="text-lg text-gray-600 mb-8">How advanced encapsulation technologies are improving API stability, shelf life, and performance in regulated pharmaceutical formulations.</p>
                <Link to="#" className="inline-flex items-center gap-2 text-base font-medium text-primary-dark mt-auto hover:text-primary-light transition-colors">
                  Read Industry Update
                  <ArrowRight className="w-4 h-4" strokeWidth="1.5" />
                </Link>
              </div>
              <img src="https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?q=80&w=2070&auto=format&fit=crop" alt="Pharma" className="w-full h-[250px] object-cover" />
            </div>

            {/* Card 2: Nutraceutical (Full Image Background) */}
            <div className="relative rounded-xl overflow-hidden h-[600px] flex flex-col justify-end group">
              <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1974&auto=format&fit=crop" alt="Nutraceutical" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/60 to-transparent"></div>
              <div className="relative z-10 p-8">
                <span className="inline-block px-3 py-1 rounded-full border border-white/30 text-sm font-medium text-white w-fit mb-4 bg-black/20 backdrop-blur-sm">Nutraceutical</span>
                <h3 className="text-2xl font-semibold tracking-tight text-white mb-4">Bioavailability Takes Center Stage</h3>
                <p className="text-lg text-gray-200 mb-8">Industry trends highlight growing demand for bioavailable, stable, and consumer-friendly nutraceutical ingredients powered by encapsulation science.</p>
                <Link to="#" className="inline-flex items-center gap-2 text-base font-medium text-white hover:text-gray-200 transition-colors">
                  Read Industry Update
                  <ArrowRight className="w-4 h-4" strokeWidth="1.5" />
                </Link>
              </div>
            </div>

            {/* Card 3: Cosmetic */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden flex flex-col h-[600px]">
              <img src="https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=1974&auto=format&fit=crop" alt="Cosmetic" className="w-full h-[250px] object-cover" />
              <div className="p-8 flex flex-col flex-grow">
                <span className="inline-block px-3 py-1 rounded-full border border-gray-200 text-sm font-medium text-gray-600 w-fit mb-4">Cosmetic</span>
                <h3 className="text-2xl font-semibold tracking-tight text-gray-900 mb-4">Encapsulation in Active Skincare</h3>
                <p className="text-lg text-gray-600 mb-8">Cosmetic manufacturers adopt encapsulated actives to improve stability, controlled release, and efficacy in next-generation skincare formulations.</p>
                <Link to="#" className="inline-flex items-center gap-2 text-base font-medium text-primary-dark mt-auto hover:text-primary-light transition-colors">
                  Read Industry Update
                  <ArrowRight className="w-4 h-4" strokeWidth="1.5" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="#" className="inline-flex items-center gap-2 text-base font-medium text-primary-dark hover:text-primary-light transition-colors">
              View All Applications
              <ArrowRight className="w-4 h-4" strokeWidth="1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Visual Divider (Molecules) */}
      <div className="w-full h-64 md:h-96 relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1618055606626-d34e2ab6944b?q=80&w=2070&auto=format&fit=crop" alt="Molecular Structure" className="w-full h-full object-cover" />
      </div>

      {/* Partner Logos */}
      <section className="w-full bg-accent-dark py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-12 opacity-80">
          <span className="text-3xl font-bold tracking-tighter text-white italic">Pfizer</span>
          <div className="flex items-center gap-2 text-white">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 22h20L12 2z"></path></svg>
            <span className="text-2xl tracking-widest uppercase">Novartis</span>
          </div>
          <div className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-full border-4 border-white"></div>
            <span className="text-2xl font-bold uppercase tracking-tight">Sun Pharma</span>
          </div>
          <span className="text-4xl font-black text-white tracking-tighter">Cipla</span>
        </div>
      </section>

      {/* News & Insights */}
      <section className="w-full bg-surface-main py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900 mb-4">News &amp; Insights</h2>
            <p className="text-lg text-gray-600">Latest updates, research perspectives, and industry developments</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Feature News */}
            <div className="lg:col-span-6 bg-white rounded-xl border border-gray-200 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop" alt="Machinery spark" className="w-full h-[400px] object-cover" />
              <div className="p-8">
                <span className="inline-block px-3 py-1 rounded-full border border-gray-200 text-xs font-medium text-gray-600 mb-4">Industry News</span>
                <h3 className="text-2xl font-semibold tracking-tight text-gray-900 mb-4">Advancing Encapsulation Technologies for High-...</h3>
                <p className="text-lg text-gray-600 mb-6">How modern encapsulation systems are transforming ingredient stability, release control, and large-scale manufacturability.</p>
                
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" strokeWidth="1.5" />
                    January 15, 2024
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" strokeWidth="1.5" />
                    5 min read
                  </div>
                </div>
                <Link to="#" className="inline-flex items-center gap-2 text-base font-medium text-primary-dark hover:text-primary-light transition-colors">
                  Read More
                  <ArrowRight className="w-4 h-4" strokeWidth="1.5" />
                </Link>
              </div>
            </div>

            {/* Secondary News List */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {/* Item 1 */}
              <div className="bg-white rounded-xl border border-gray-200 p-4 flex gap-6 items-center">
                <img src="https://images.unsplash.com/photo-1563245455-ce1fc17a1f58?q=80&w=2070&auto=format&fit=crop" alt="Factory" className="w-32 h-32 md:w-48 md:h-40 object-cover rounded-lg flex-shrink-0" />
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full border border-gray-200 text-xs font-medium text-gray-600 mb-2">Industry News</span>
                  <h4 className="text-xl font-semibold tracking-tight text-gray-900 mb-2 leading-snug">Scaling Encapsulated...</h4>
                  <p className="text-base text-gray-600 line-clamp-2 mb-3">Key considerations for maintaining performance and...</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" strokeWidth="1.5" /> Jan 15, 2024</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" strokeWidth="1.5" /> 5 min read</span>
                  </div>
                  <Link to="#" className="text-sm font-medium text-primary-dark flex items-center gap-1 hover:text-primary-light transition-colors">Read More <ArrowRight className="w-3.5 h-3.5" strokeWidth="1.5" /></Link>
                </div>
              </div>
              
              {/* Item 2 */}
              <div className="bg-white rounded-xl border border-gray-200 p-4 flex gap-6 items-center">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" alt="Machine" className="w-32 h-32 md:w-48 md:h-40 object-cover rounded-lg flex-shrink-0" />
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full border border-gray-200 text-xs font-medium text-gray-600 mb-2">Industry News</span>
                  <h4 className="text-xl font-semibold tracking-tight text-gray-900 mb-2 leading-snug">Improving Stability of...</h4>
                  <p className="text-base text-gray-600 line-clamp-2 mb-3">Strategies to protect high-value ingredients from heat,...</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" strokeWidth="1.5" /> Jan 15, 2024</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" strokeWidth="1.5" /> 5 min read</span>
                  </div>
                  <Link to="#" className="text-sm font-medium text-primary-dark flex items-center gap-1 hover:text-primary-light transition-colors">Read More <ArrowRight className="w-3.5 h-3.5" strokeWidth="1.5" /></Link>
                </div>
              </div>

              {/* Item 3 */}
              <div className="bg-white rounded-xl border border-gray-200 p-4 flex gap-6 items-center">
                <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop" alt="Tanks" className="w-32 h-32 md:w-48 md:h-40 object-cover rounded-lg flex-shrink-0" />
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full border border-gray-200 text-xs font-medium text-gray-600 mb-2">Industry News</span>
                  <h4 className="text-xl font-semibold tracking-tight text-gray-900 mb-2 leading-snug">Manufacturing-Rea...</h4>
                  <p className="text-base text-gray-600 line-clamp-2 mb-3">Designing encapsulated formats that deliver reliable p...</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" strokeWidth="1.5" /> Jan 15, 2024</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" strokeWidth="1.5" /> 5 min read</span>
                  </div>
                  <Link to="#" className="text-sm font-medium text-primary-dark flex items-center gap-1 hover:text-primary-light transition-colors">Read More <ArrowRight className="w-3.5 h-3.5" strokeWidth="1.5" /></Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link to="#" className="inline-flex items-center gap-2 text-base font-medium text-primary-dark hover:text-primary-light transition-colors">
              View All Applications
              <ArrowRight className="w-4 h-4" strokeWidth="1.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="w-full bg-surface-main py-24 px-6 border-t border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 flex flex-col gap-8">
            <h2 className="text-4xl font-semibold tracking-tight text-gray-900">Frequently Asked<br/>Questions</h2>
            
            <div className="bg-white p-8 rounded-xl border border-gray-200">
              <div className="flex items-center gap-3 mb-4">
                <HelpCircle className="w-6 h-6 text-primary-dark" strokeWidth="1.5" />
                <h4 className="text-xl font-semibold tracking-tight text-gray-900">Still have questions?</h4>
              </div>
              <p className="text-base text-gray-600 mb-6">Can't find the answer you're looking for? Our team is here to help you.</p>
              <Link to="/contact" className="inline-block bg-primary-dark text-white px-5 py-2.5 rounded text-sm font-medium hover:bg-primary-light transition-colors">Contact Support</Link>
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-4">
            {/* Accordion Items */}
            <div className="bg-white border border-gray-200 rounded-lg px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
              <span className="text-lg font-medium text-gray-900">What is microencapsulation and why is it important?</span>
              <ChevronDown className="w-5 h-5 text-gray-400" strokeWidth="1.5" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
              <span className="text-lg font-medium text-gray-900">Which industries can use Kawman ExAct solutions?</span>
              <ChevronDown className="w-5 h-5 text-gray-400" strokeWidth="1.5" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
              <span className="text-lg font-medium text-gray-900">Do you offer custom formulations?</span>
              <ChevronDown className="w-5 h-5 text-gray-400" strokeWidth="1.5" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
              <span className="text-lg font-medium text-gray-900">Are your products regulatory compliant?</span>
              <ChevronDown className="w-5 h-5 text-gray-400" strokeWidth="1.5" />
            </div>
            <div className="bg-white border border-gray-200 rounded-lg px-6 py-5 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors">
              <span className="text-lg font-medium text-gray-900">Can you scale formulations for commercial production?</span>
              <ChevronDown className="w-5 h-5 text-gray-400" strokeWidth="1.5" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative w-full py-24 px-6 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?q=80&w=2070&auto=format&fit=crop" alt="Lab Team" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-accent-dark/95 via-accent-dark/80 to-transparent"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2">
          <div className="flex flex-col gap-8">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">Ready To Transform Your<br/>Formulations?</h2>
            <p className="text-lg text-gray-200 leading-relaxed max-w-md">
              Partner with us to develop encapsulated solutions that enhance stability, bioavailability, and performance of your products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Link to="/contact" className="bg-white text-gray-900 px-8 py-3 rounded text-base font-medium text-center hover:bg-gray-100 transition-colors">Request Sample</Link>
              <Link to="/contact" className="bg-transparent border border-white text-white px-8 py-3 rounded text-base font-medium text-center hover:bg-white/10 transition-colors">Schedule Consultation</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
