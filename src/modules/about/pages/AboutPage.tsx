// ** import icons
import { Zap, Shield } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-primary-light/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-blue-900/40"></div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16">
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-6">
            Six Decades of Pharmaceutical
          </h1>
          <p className="text-xl md:text-2xl text-white/95 font-medium max-w-3xl mx-auto">
            From our foundation in 1962 to becoming a global leader in precision ingredient solutions
          </p>
        </div>
      </section>

      {/* Science Driven Section */}
      <section className="py-24 bg-surface-main px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-2xl overflow-hidden aspect-square lg:aspect-auto lg:h-[600px]">
            <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop" alt="Science vial" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent flex flex-col justify-end p-10">
              <div className="flex items-center gap-3 bg-white/90 p-4 rounded-xl backdrop-blur-sm w-fit">
                <svg className="w-8 h-8 text-accent-main" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2"></circle>
                  <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="2"></circle>
                  <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="3"></circle>
                </svg>
                <div className="flex flex-col">
                  <span className="text-xl font-semibold tracking-tight text-primary-main leading-none">Kawman ExAct</span>
                  <span className="text-[10px] text-gray-600 tracking-wide mt-1">Leading Innovations. Improving Performances</span>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-6 leading-tight">
              Science-Driven Ingredient<br/>Innovation
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              Kawman ExAct is a science-led ingredient solutions company specializing in advanced microencapsulation technologies that enhance performance, stability, and bioavailability. At Kawman ExAct, we don't just process ingredients—we refine and elevate them. Inspired by the ancient wisdom of the earthen pot, we believe true performance emerges through patience, precision, and respect for natural chemistry.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-10">
              <div>
                <div className="w-14 h-14 bg-accent-light rounded-xl flex items-center justify-center text-white mb-6 shadow-sm">
                  <Zap className="w-7 h-7" strokeWidth="1.5" />
                </div>
                <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-3">Our Mission</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  To develop high-performance encapsulated ingredients that enhance stability, bioavailability, and consistent functional performance across applications.
                </p>
              </div>
              <div>
                <div className="w-14 h-14 bg-accent-light rounded-xl flex items-center justify-center text-white mb-6 shadow-sm">
                  <Shield className="w-7 h-7" strokeWidth="1.5" />
                </div>
                <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-3">Our Vision</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  To develop high-performance encapsulated ingredients that enhance stability, bioavailability, and consistent functional performance across applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="py-28 bg-accent-dark px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Every product engineered to exact specifications
          </h2>
          <p className="text-xl text-white/80 mb-16">
            Our capabilities reflect decades of scientific discipline across the full formulation lifecycle.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-accent-lighter p-10 rounded-xl">
              <div className="text-5xl font-semibold text-white mb-6">01</div>
              <h3 className="text-3xl font-medium tracking-tight text-white mb-4">Innovation</h3>
              <p className="text-lg text-white/80 leading-relaxed">
                Every ingredient is engineered with exact control over particle size, stability, and performance to meet rigorous formulation requirements.
              </p>
            </div>
            
            <div className="bg-accent-lighter p-10 rounded-xl">
              <div className="text-5xl font-semibold text-white mb-6">02</div>
              <h3 className="text-3xl font-medium tracking-tight text-white mb-4">Quality</h3>
              <p className="text-lg text-white/80 leading-relaxed">
                Uncompromising quality standards supported by GMP, ISO, and validated processes across every stage of production.
              </p>
            </div>
            
            <div className="bg-accent-lighter p-10 rounded-xl">
              <div className="text-5xl font-semibold text-white mb-6">03</div>
              <h3 className="text-3xl font-medium tracking-tight text-white mb-4">Partnership</h3>
              <p className="text-lg text-white/80 leading-relaxed">
                Collaborative relationships built on technical support, transparency, and long-term success with global customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Image */}
      <div className="w-full h-[600px]">
        <img src="https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?q=80&w=2070&auto=format&fit=crop" alt="Agriculture research" className="w-full h-full object-cover" />
      </div>

      {/* Journey Section */}
      <section className="py-28 bg-surface-light px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-semibold tracking-tight text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-500">
              Over six decades of continuous innovation and growth in pharmaceutical excellence.
            </p>
          </div>
          
          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-[28px] left-0 w-full h-[1px] bg-gray-200 z-0"></div>
            
            <div className="grid md:grid-cols-3 gap-12 relative z-10">
              {/* Node 1 */}
              <div className="bg-surface-light">
                <div className="w-14 h-14 bg-accent-light rounded-full flex items-center justify-center text-white mb-8 border-[6px] border-surface-light">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle>
                  </svg>
                </div>
                <div className="text-base font-medium text-primary-main mb-2">1962 - December</div>
                <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-3">Foundation</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Kawarlal Group established with a vision to advance pharmaceutical excellence.
                </p>
              </div>
              
              {/* Node 2 */}
              <div className="bg-surface-light">
                <div className="w-14 h-14 bg-accent-light rounded-full flex items-center justify-center text-white mb-8 border-[6px] border-surface-light">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle>
                  </svg>
                </div>
                <div className="text-base font-medium text-primary-main mb-2">1985 - October</div>
                <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-3">R&amp;D Expansion</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Opened dedicated Research &amp; Development center for encapsulation technologies.
                </p>
              </div>
              
              {/* Node 3 */}
              <div className="bg-surface-light">
                <div className="w-14 h-14 bg-accent-light rounded-full flex items-center justify-center text-white mb-8 border-[6px] border-surface-light">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="4"></circle>
                  </svg>
                </div>
                <div className="text-base font-medium text-primary-main mb-2">1998 - December</div>
                <h3 className="text-2xl font-medium tracking-tight text-gray-900 mb-3">Global Reach</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Expanded operations to serve international pharmaceutical markets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-accent-dark">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1582719478250-c89409916f46?q=80&w=2070&auto=format&fit=crop" alt="Lab working" className="w-full h-full object-cover object-right" />
          <div className="absolute inset-0 bg-gradient-to-r from-accent-dark via-accent-dark/95 to-accent-dark/20"></div>
        </div>
        
        <div className="relative z-10 py-28 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-tight">
              Ready To Transform Your Formulations?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Partner with us to develop encapsulated solutions that enhance stability, bioavailability, and performance of your products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-gray-900 px-8 py-3.5 rounded text-lg font-medium hover:bg-gray-100 transition-colors">
                Request Sample
              </button>
              <button className="border border-white/50 text-white px-8 py-3.5 rounded text-lg font-medium hover:bg-white/10 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
