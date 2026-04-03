import React from 'react';
import { TESTIMONIALS, COMPANY_INFO } from '@/src/constants';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const Testimonials = () => {
  return (
    <main className="pt-24">
      {/* Page Header */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-black mb-6">Client Testimonials</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Don't just take our word for it. See what our clients have to say about their experience with Alnelly Construction.
          </p>
        </div>
      </section>

      {/* Google Rating Summary */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="text-center">
              <span className="block text-6xl font-black text-brand-dark">{COMPANY_INFO.rating}.0</span>
              <div className="flex justify-center my-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current text-brand-gold" />)}
              </div>
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Google Rating</span>
            </div>
            <div className="h-20 w-px bg-slate-300 hidden md:block"></div>
            <div className="text-center">
              <span className="block text-6xl font-black text-brand-dark">{COMPANY_INFO.reviewsCount}</span>
              <span className="block my-2 text-brand-gold font-bold">Verified Reviews</span>
              <span className="text-slate-500 font-bold uppercase tracking-widest text-xs">Across Ogun State</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 relative group hover:shadow-xl transition-all duration-300">
                <Quote className="w-12 h-12 text-brand-gold/10 absolute top-8 right-8 group-hover:text-brand-gold/20 transition-colors" />
                <div className="flex mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current text-brand-gold" />)}
                </div>
                <p className="text-slate-600 text-lg mb-8 italic leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-dark text-lg">{t.name}</h4>
                    <p className="text-slate-400 text-sm flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-green-500" /> Verified Client
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Testimonials;
