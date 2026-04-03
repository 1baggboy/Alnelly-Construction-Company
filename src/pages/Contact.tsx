import React, { useState } from 'react';
import { COMPANY_INFO, FAQS } from '@/src/constants';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, ChevronDown, ChevronUp } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    projectType: '',
    budget: '',
    message: ''
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your request has been sent. We will contact you shortly.');
  };

  return (
    <main className="pt-24">
      {/* Page Header */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-black mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Ready to start your project? Get in touch with us today for a free consultation and quote.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Contact Info */}
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-extrabold text-brand-dark mb-8">Get In Touch</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-blue/5 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark mb-1">Office Address</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{COMPANY_INFO.address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-blue/5 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark mb-1">Phone Number</h4>
                    <p className="text-slate-500 text-sm">{COMPANY_INFO.phone}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-blue/5 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark mb-1">Email Address</h4>
                    <p className="text-slate-500 text-sm">{COMPANY_INFO.email}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-blue/5 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark mb-1">Business Hours</h4>
                    <p className="text-slate-500 text-sm">{COMPANY_INFO.hours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-8 bg-brand-gold rounded-3xl">
                <h4 className="font-bold text-brand-dark mb-4 text-xl">Quick Support</h4>
                <p className="text-brand-dark/70 mb-6">Need an immediate response? Chat with us on WhatsApp.</p>
                <a 
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                  className="bg-brand-dark text-white w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
                >
                  <MessageCircle className="w-6 h-6" /> WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
                <h3 className="text-2xl font-bold text-brand-dark mb-8">Request a Free Quote</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                        placeholder="0805 000 0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Project Type</label>
                      <select 
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                        value={formData.projectType}
                        onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                      >
                        <option value="">Select Type</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Renovation">Renovation</option>
                        <option value="Civil Works">Civil Works</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Estimated Budget</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                        placeholder="e.g. 10 Million"
                        value={formData.budget}
                        onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Project Details</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                      placeholder="Tell us about your project..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2">
                    Send Request <Send className="w-5 h-5" />
                  </button>
                  <p className="text-center mt-4 text-sm font-bold text-brand-gold uppercase tracking-widest">
                    Limited project slots available for this quarter
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">FAQ</h2>
            <h3 className="text-4xl font-extrabold text-brand-dark">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <button 
                  className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-slate-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-bold text-lg text-brand-dark">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-brand-gold" /> : <ChevronDown className="text-slate-400" />}
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 text-slate-600 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] bg-slate-200 relative overflow-hidden">
        <iframe 
          src="https://maps.google.com/maps?q=Greenforest%20Shopping%20Plaza,%20Abeokuta,%20Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Alnelly Construction Office Location"
        ></iframe>
      </section>
    </main>
  );
};

export default Contact;
