// ** import icons
import { MessageSquare, Building, Sparkles, Clock, MapPin, Mail, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[450px] flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556761175-5973dc0f32d7?q=80&w=2061&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-transparent"></div>
        
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full pt-8">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-white mb-6">
              Contact Us
            </h1>
            <p className="text-xl text-white/90 font-medium leading-relaxed">
              Insights, research updates, and formulation knowledge from Kawman ExAct's science and innovation teams.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 bg-surface-lighter px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4">Let's Start a Conversation</h2>
            <p className="text-lg text-gray-600">Connect with our team of experts to discover how our advanced encapsulation solutions.</p>
          </div>

          <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-start">
            
            {/* Left Form */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Send us a Message</h3>
              <p className="text-base text-gray-600 mb-8">Fill out the form below and we'll get back to you shortly.</p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">First Name *</label>
                    <input type="text" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-colors text-base shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">Last Name *</label>
                    <input type="text" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-colors text-base shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">Email *</label>
                    <input type="email" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-colors text-base shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-base font-medium text-gray-700 mb-2">Phone</label>
                    <input type="tel" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-colors text-base shadow-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">Company</label>
                  <input type="text" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-colors text-base shadow-sm" />
                </div>
                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">Subject *</label>
                  <input type="text" className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-colors text-base shadow-sm" />
                </div>
                <div>
                  <label className="block text-base font-medium text-gray-700 mb-2">Message *</label>
                  <textarea rows={5} className="w-full px-4 py-3 bg-white rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-dark/20 focus:border-primary-dark transition-colors text-base shadow-sm resize-y"></textarea>
                </div>
                <button type="button" className="w-full bg-primary-dark text-white py-4 rounded-lg text-lg font-medium hover:bg-primary-dark/90 transition-colors shadow-sm mt-4">
                  Send Message
                </button>
              </form>
            </div>

            {/* Right Info Cards */}
            <div className="flex flex-col gap-6">
              
              {/* Why Get in Touch */}
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-8">Why Get in Touch?</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-surface-accent text-accent-light flex items-center justify-center shrink-0">
                      <MessageSquare className="w-5 h-5" strokeWidth="1.5" />
                    </div>
                    <span className="text-gray-700 font-medium text-base">Request product samples</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-surface-accent text-accent-light flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5" strokeWidth="1.5" />
                    </div>
                    <span className="text-gray-700 font-medium text-base">Partnership inquiries</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-surface-accent text-accent-light flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" strokeWidth="1.5" />
                    </div>
                    <span className="text-gray-700 font-medium text-base">Custom formulation requests</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-surface-accent text-accent-light flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" strokeWidth="1.5" />
                    </div>
                    <span className="text-gray-700 font-medium text-base">Technical consultations</span>
                  </div>
                </div>
              </div>

              {/* Head Office */}
              <div className="bg-accent-dark p-8 rounded-2xl shadow-sm text-white">
                <h3 className="text-xl font-semibold mb-8 text-white">Head Office</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-5 h-5 text-white" strokeWidth="1.5" />
                    </div>
                    <div>
                      <p className="font-medium text-white mb-1 text-base">Kawarlal Complex</p>
                      <p className="text-white/80 text-base leading-relaxed">41, Raghunayakulu St, Rattan Bazaar,<br/>Park Town, Chennai, Tamil Nadu 600003</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-white" strokeWidth="1.5" />
                    </div>
                    <span className="text-white/90 text-base">info@kawmanexact.com</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-white" strokeWidth="1.5" />
                    </div>
                    <span className="text-white/90 text-base">hr_admin@kawmanexact.com</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-white" strokeWidth="1.5" />
                    </div>
                    <span className="text-white/90 text-base">sales@kawmanexact.com</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-white" strokeWidth="1.5" />
                    </div>
                    <span className="text-white/90 text-base">91 44 44212345-274</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Location Map Section */}
      <section className="bg-surface-lighter pt-12 pb-0">
        <div className="text-center mb-16 px-6">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 mb-4">Our Location</h2>
          <p className="text-lg text-gray-600">Visit our state-of-the-art manufacturing facility in Gujarat, India</p>
        </div>
        <div className="w-full h-[600px] border-y border-gray-200">
          <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" alt="Map Location" className="w-full h-full object-cover" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-accent-dark">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2080&auto=format&fit=crop" alt="Lab working" className="w-full h-full object-cover object-center" />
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
              <button className="bg-white text-gray-900 px-8 py-3.5 rounded-lg text-lg font-medium hover:bg-gray-100 transition-colors">
                Request Sample
              </button>
              <button className="border border-white/50 text-white px-8 py-3.5 rounded-lg text-lg font-medium hover:bg-white/10 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
