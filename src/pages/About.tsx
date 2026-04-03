import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Users, Target, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '@/src/constants';

const About = () => {
  return (
    <main className="pt-24">
      {/* Page Header */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-black mb-6">About Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Alnelly Construction Company Nig Ltd is a leading indigenous construction firm committed to building excellence in Nigeria.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Our Story</h2>
              <h3 className="text-4xl font-extrabold text-brand-dark mb-6">A Legacy of Quality and Trust</h3>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Founded with a vision to bridge the gap in quality infrastructure delivery in Ogun State, Alnelly Construction has grown into a trusted name for both private and corporate clients. 
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                As a women-owned business, we bring a unique perspective to the industry—focusing heavily on detail, aesthetic finishing, and sustainable building practices. Our team consists of seasoned engineers, architects, and project managers who share a common goal: Delivering excellence.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-brand-gold">
                  <span className="block text-3xl font-black text-brand-blue mb-1">100+</span>
                  <span className="text-slate-500 text-sm font-bold uppercase">Projects Completed</span>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border-l-4 border-brand-gold">
                  <span className="block text-3xl font-black text-brand-blue mb-1">5.0★</span>
                  <span className="text-slate-500 text-sm font-bold uppercase">Client Rating</span>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600" 
                  alt="Construction" 
                  className="rounded-2xl w-full h-64 object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&q=80&w=600" 
                  alt="Engineering" 
                  className="rounded-2xl w-full h-64 object-cover mt-8 shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-brand-blue/5 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-10 h-10 text-brand-blue" />
              </div>
              <h4 className="text-2xl font-bold text-brand-dark mb-4">Our Mission</h4>
              <p className="text-slate-600 leading-relaxed">
                To provide top-tier construction and civil engineering services that exceed client expectations through innovation, integrity, and a commitment to quality finishing.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-16 h-16 bg-brand-gold/5 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-10 h-10 text-brand-gold" />
              </div>
              <h4 className="text-2xl font-bold text-brand-dark mb-4">Our Vision</h4>
              <p className="text-slate-600 leading-relaxed">
                To be the most preferred construction partner in Ogun State and beyond, recognized for our reliability, professionalism, and contribution to sustainable urban development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Our Values</h2>
            <h3 className="text-4xl font-extrabold text-brand-dark">The Pillars of Our Success</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Integrity", desc: "We are honest, transparent, and ethical in all our dealings." },
              { icon: CheckCircle2, title: "Quality", desc: "We never compromise on the quality of materials or workmanship." },
              { icon: Users, title: "Collaboration", desc: "We work closely with clients to bring their visions to life." },
              { icon: Award, title: "Excellence", desc: "We strive for perfection in every finishing and structural detail." },
            ].map((value, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-brand-blue" />
                </div>
                <h5 className="font-bold text-lg mb-2">{value.title}</h5>
                <p className="text-slate-500 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
