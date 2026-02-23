// ** import core packages
import { Link } from 'react-router-dom';

export default function ProductPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[500px] flex items-center py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-primary-dark/85"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark to-transparent"></div>
        
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-white/80 mb-4 tracking-wide">
              <Link to="/" className="hover:text-white transition-colors">Home</Link> - Products
            </p>
            <h1 className="text-6xl md:text-7xl font-medium tracking-tight text-white mb-6">
              CafRelExAct
            </h1>
            <p className="text-xl text-white/90 font-normal leading-relaxed mb-10">
              High-performance microencapsulated caffeine designed for sustained release, improved stability, and enhanced formulation flexibility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-primary-dark px-8 py-3.5 rounded text-lg font-medium hover:bg-gray-50 transition-colors shadow-sm">
                Download Brochure
              </button>
              <Link to="/contact" className="border border-white/60 text-white px-8 py-3.5 rounded text-lg font-medium hover:bg-white/10 transition-colors text-center inline-block">
                Request Sample
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Page Sub-navigation */}
      <div className="bg-white border-b border-gray-100 py-5 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-12">
          <a href="#overview" className="text-base font-medium text-gray-900 hover:text-gray-600 transition-colors">Expertise</a>
          <a href="#benefits" className="text-base font-medium text-gray-600 hover:text-gray-900 transition-colors">Core Benefits</a>
        </div>
      </div>

      {/* Product Overview Section */}
      <section id="overview" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4 block">Expertise</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 mb-10">Product Overview</h2>
          
          <div className="space-y-8 text-lg md:text-xl text-gray-600 font-normal leading-relaxed mb-16">
            <p>
              CafRelExAct® is a precision-engineered microencapsulated caffeine solution developed for controlled-release applications. Designed to improve stability, reduce bitterness, and enable predictable release profiles, this format enhances handling and processing efficiency across multiple dosage systems.
            </p>
            <p>
              The encapsulation matrix protects caffeine from environmental stress factors such as moisture, heat, and oxidation while maintaining uniform dispersion and flow properties. Suitable for nutraceutical, sports nutrition, and pharmaceutical applications, CafRelExAct® supports scalable manufacturing and consistent product performance.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 text-base text-gray-800 font-medium">
            <span>Enhanced Stability</span>
            <span>Taste Masked</span>
            <span>Uniform Dispersion</span>
            <span>Improved Flow Properties</span>
            <span>Controlled Release Technology</span>
            <span>GMP Manufactured</span>
            <span>Pharma &amp; Nutraceutical Grade</span>
            <span>Scalable Production Ready</span>
          </div>
        </div>
      </section>

      {/* Core Benefits & Applications */}
      <section id="benefits" className="py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4 block">Core Benefits &amp; Applications</span>
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 mb-8">Why CafRelExAct® Was Developed</h2>
            <div className="space-y-6 text-lg md:text-xl text-gray-600 font-normal leading-relaxed">
              <p>
                Conventional caffeine formats often present challenges related to rapid release, bitterness, moisture sensitivity, and inconsistent performance during processing. CafRelExAct® was developed to deliver controlled, sustained release while improving stability and taste masking.
              </p>
              <p>
                This microencapsulated format enhances formulation flexibility, ensures predictable release kinetics, and supports scalable manufacturing across tablets, capsules, powders, and functional beverages.
              </p>
            </div>
          </div>

          <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
            <img src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop" alt="Scientist looking through microscope" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Discover More Section */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-4 block">CafRelExAct</span>
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-gray-900 mb-6">Discover More Ingredient Solutions.</h2>
          <p className="text-lg md:text-xl text-gray-600 font-normal leading-relaxed mb-12 max-w-2xl mx-auto">
            Explore our broader portfolio of encapsulated ingredient solutions and performance-driven formats designed for diverse pharmaceutical and nutraceutical applications.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/product" className="bg-primary-main text-white px-8 py-3 rounded-full text-base font-medium hover:bg-primary-hover transition-colors shadow-sm inline-block text-center">
              α KetoExAct
            </Link>
            <Link to="/product" className="bg-primary-main text-white px-8 py-3 rounded-full text-base font-medium hover:bg-primary-hover transition-colors shadow-sm inline-block text-center">
              TelmiExAct
            </Link>
            <Link to="/product" className="bg-primary-main text-white px-8 py-3 rounded-full text-base font-medium hover:bg-primary-hover transition-colors shadow-sm inline-block text-center">
              CarniExAct
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-accent-dark">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2080&auto=format&fit=crop" alt="Lab working" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-accent-dark via-accent-dark/95 to-primary-main/60 mix-blend-multiply"></div>
        </div>
        
        <div className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-medium tracking-tight text-white mb-6 leading-tight">
              Ready To Transform Your Formulations?
            </h2>
            <p className="text-lg md:text-xl text-white/90 font-normal mb-10 leading-relaxed">
              Partner with us to develop encapsulated solutions that enhance stability, bioavailability, and performance of your products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="bg-white text-primary-main px-8 py-3.5 rounded text-lg font-medium hover:bg-gray-50 transition-colors shadow-sm inline-block text-center">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
