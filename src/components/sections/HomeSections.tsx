import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone, MessageCircle, Star, ShieldCheck, Clock, Award, CheckCircle2, HardHat } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SERVICES, PROJECTS, TESTIMONIALS } from '@/src/constants';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1920" 
          alt="Construction Site"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 bg-brand-gold/20 text-brand-gold px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-brand-gold/30">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold uppercase tracking-wider">Top Rated Construction Company in Ogun State</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            Building <span className="text-brand-gold">Excellence</span>, <br />
            Delivering Quality.
          </h1>
          
          <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-2xl">
            Trusted construction solutions for residential, commercial, and civil engineering projects. We turn your vision into durable reality with professional finishing.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/contact" className="btn-secondary flex items-center gap-2 text-lg px-8">
              Request a Quote <ArrowRight className="w-5 h-5" />
            </Link>
            <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="btn-outline border-white text-white hover:bg-white hover:text-brand-blue flex items-center gap-2 text-lg px-8">
              <Phone className="w-5 h-5" /> Call Now
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-white">5.0★</span>
              <span className="text-slate-400 text-sm">Google Rating</span>
            </div>
            <div className="h-10 w-px bg-slate-700"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-bold text-white">100%</span>
              <span className="text-slate-400 text-sm">Client Satisfaction</span>
            </div>
            <div className="h-10 w-px bg-slate-700"></div>
            <div className="flex flex-col">
              <span className="text-slate-200 font-bold">Women-Owned</span>
              <span className="text-slate-400 text-sm">Business</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const ServicesPreview = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Our Expertise</h2>
          <h3 className="text-4xl font-extrabold text-brand-dark mb-6">Comprehensive Construction Solutions</h3>
          <p className="text-slate-600 text-lg">
            From initial design to final finishing, we provide end-to-end services that guarantee quality and durability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-brand-blue/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors duration-300">
                <HardHat className="w-8 h-8 text-brand-blue group-hover:text-white transition-colors duration-300" />
              </div>
              <h4 className="text-xl font-bold text-brand-dark mb-4">{service.title}</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2 mb-8">
                {service.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                    <CheckCircle2 className="w-4 h-4 text-brand-gold" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="text-brand-blue font-bold flex items-center gap-2 hover:gap-3 transition-all">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const WhyChooseUs = () => {
  const features = [
    { icon: ShieldCheck, title: "Professional Team", desc: "Our engineers and builders are highly skilled and certified." },
    { icon: Award, title: "Quality Finishing", desc: "We don't just build; we deliver aesthetic excellence in every detail." },
    { icon: Clock, title: "On-Time Delivery", desc: "We respect your timelines and deliver projects as promised." },
    { icon: Star, title: "Proven Track Record", desc: "Years of experience with successful projects across Ogun State." },
  ];

  return (
    <section className="py-24 bg-brand-blue text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-gold/5 -skew-x-12 transform translate-x-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Why Alnelly?</h2>
            <h3 className="text-4xl font-extrabold mb-8 leading-tight">Setting New Standards in the Construction Industry</h3>
            <p className="text-blue-100 text-lg mb-10 leading-relaxed">
              We combine traditional craftsmanship with modern engineering techniques to deliver structures that stand the test of time. Our commitment to quality is unwavering.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((f, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                    <f.icon className="w-6 h-6 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{f.title}</h4>
                    <p className="text-blue-200 text-sm">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-blue/20"></div>
            </div>
            <div className="absolute -bottom-8 -left-8 bg-brand-gold p-8 rounded-2xl shadow-xl hidden md:block">
              <span className="block text-4xl font-black text-brand-dark">10+</span>
              <span className="text-brand-dark font-bold uppercase tracking-wider text-sm">Years Experience</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProjectsPreview = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Portfolio</h2>
            <h3 className="text-4xl font-extrabold text-brand-dark">Our Recent Projects</h3>
          </div>
          <Link to="/projects" className="btn-outline">View All Projects</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.slice(0, 2).map((project) => (
            <div key={project.id} className="group relative overflow-hidden rounded-2xl aspect-[16/10]">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-brand-gold font-bold uppercase tracking-widest text-sm mb-2">{project.category}</span>
                <h4 className="text-2xl font-bold text-white mb-2">{project.title}</h4>
                <p className="text-slate-300 mb-4">{project.location}</p>
                <Link to="/projects" className="text-white font-bold flex items-center gap-2">
                  Project Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsPreview = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-gold font-bold uppercase tracking-widest mb-3">Testimonials</h2>
          <h3 className="text-4xl font-extrabold text-brand-dark mb-6">What Our Clients Say</h3>
          <div className="flex justify-center items-center gap-2 text-brand-gold mb-4">
            <span className="text-2xl font-bold">5.0</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="text-slate-500">(9 Google Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
              <div className="text-brand-gold/20 text-6xl absolute top-4 right-8 font-serif">"</div>
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current text-brand-gold" />)}
              </div>
              <p className="text-slate-600 mb-6 italic">
                "{t.content}"
              </p>
              <div>
                <h4 className="font-bold text-brand-dark">{t.name}</h4>
                <p className="text-slate-400 text-sm">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CTASection = () => {
  return (
    <section className="py-20 bg-brand-gold">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-brand-dark mb-8">
          Ready to Start Your Construction Project?
        </h2>
        <p className="text-xl text-brand-dark/80 mb-10 max-w-2xl mx-auto font-medium">
          Join dozens of satisfied clients in Ogun State. Let's build something extraordinary together.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="bg-brand-dark text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl">
            Request a Free Quote
          </Link>
          <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} className="bg-white text-brand-dark px-10 py-4 rounded-xl font-bold text-lg hover:bg-slate-100 transition-all shadow-xl flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-green-500" /> Chat on WhatsApp
          </a>
        </div>
        <p className="mt-8 text-brand-dark/60 font-bold uppercase tracking-widest text-sm">
          Limited project slots available for this quarter
        </p>
      </div>
    </section>
  );
};
