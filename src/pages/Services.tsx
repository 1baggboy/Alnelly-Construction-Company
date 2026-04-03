import React, { useState } from 'react';
import { SERVICES, COMPANY_INFO } from '@/src/constants';
import { CheckCircle2, ArrowRight, HardHat, Home as HomeIcon, Building2, Hammer, Truck, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = {
  Home: HomeIcon,
  Building2: Building2,
  Hammer: Hammer,
  HardHat: HardHat,
  Truck: Truck,
};

const QuoteEstimator = () => {
  const [sqft, setSqft] = useState<number>(0);
  const [type, setType] = useState('residential');
  const [estimate, setEstimate] = useState<number | null>(null);

  const calculate = () => {
    const rates: Record<string, number> = {
      residential: 250000, // Example rates per sq meter/unit
      commercial: 350000,
      renovation: 150000,
      civil: 450000,
    };
    const base = rates[type] || 200000;
    setEstimate(sqft * base);
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-8 h-8 text-brand-gold" />
        <h3 className="text-2xl font-bold text-brand-dark">Instant Quote Estimator</h3>
      </div>
      <p className="text-slate-500 mb-8">Get a rough estimate for your project. Please note that final pricing depends on site inspection and material choices.</p>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Project Type</label>
          <select 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-brand-blue transition-all"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="residential">Residential Construction</option>
            <option value="commercial">Commercial Construction</option>
            <option value="renovation">Renovations & Remodeling</option>
            <option value="civil">Civil Engineering Works</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Estimated Area (Square Meters)</label>
          <input 
            type="number" 
            className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-brand-blue transition-all"
            placeholder="e.g. 150"
            onChange={(e) => setSqft(Number(e.target.value))}
          />
        </div>
        <button 
          onClick={calculate}
          className="btn-primary w-full py-4"
        >
          Calculate Estimate
        </button>

        {estimate !== null && (
          <div className="mt-8 p-6 bg-brand-gold/10 rounded-2xl border border-brand-gold/20 text-center animate-in fade-in zoom-in duration-300">
            <span className="block text-slate-500 text-sm font-bold uppercase tracking-wider mb-1">Rough Estimate</span>
            <span className="text-3xl font-black text-brand-dark">
              ₦{estimate.toLocaleString()}
            </span>
            <p className="text-xs text-slate-500 mt-2">*This is a placeholder calculation for demonstration purposes.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Services = () => {
  return (
    <main className="pt-24">
      {/* Page Header */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-black mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Professional construction and engineering solutions tailored to your specific needs.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {SERVICES.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <div key={service.id} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className="lg:w-1/2">
                    <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center mb-6">
                      <Icon className="w-10 h-10 text-brand-blue" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-brand-dark mb-6">{service.title}</h2>
                    <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                      {service.description} We use industry-best practices and high-quality materials to ensure that every project we undertake is durable, safe, and aesthetically pleasing.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                          <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0" />
                          <span className="font-semibold text-slate-700">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
                      Request a Quote <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                  
                  <div className="lg:w-1/2 w-full">
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video bg-slate-100">
                      <img 
                        src={`https://images.unsplash.com/photo-${index === 0 ? '1600585154340-be6161a56a0c' : index === 1 ? '1497366216548-37526070297c' : index === 2 ? '1504307651254-35680f356dfd' : '1590486803833-ffc6f78d2675'}?auto=format&fit=crop&q=80&w=800`} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-brand-blue/10"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Estimation</h2>
            <h3 className="text-4xl font-extrabold text-brand-dark mb-6">Get a Quick Estimate</h3>
            <p className="text-slate-600 max-w-2xl mx-auto">Use our interactive tool to get a rough idea of your project costs before we meet for a formal consultation.</p>
          </div>
          <QuoteEstimator />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Our Process</h2>
            <h3 className="text-4xl font-extrabold text-brand-dark">How We Work</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "We discuss your vision, budget, and project requirements." },
              { step: "02", title: "Design & Planning", desc: "Detailed architectural and structural planning." },
              { step: "03", title: "Construction", desc: "Professional execution with strict quality control." },
              { step: "04", title: "Finishing", desc: "Final touches and handover of your quality structure." },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-black text-slate-200 mb-4">{item.step}</div>
                <h5 className="text-xl font-bold text-brand-dark mb-3">{item.title}</h5>
                <p className="text-slate-500">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-10 -right-4 text-brand-gold">
                    <ArrowRight className="w-8 h-8" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
