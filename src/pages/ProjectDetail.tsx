import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Calendar, CreditCard, Ruler, CheckCircle2, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../constants';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<any>(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const foundProject = PROJECTS.find(p => p.id === Number(id));
    if (foundProject) {
      setProject(foundProject);
    } else {
      navigate('/projects');
    }
  }, [id, navigate]);

  if (!project) return null;

  return (
    <main className="pt-24 min-h-screen bg-white">
      {/* Breadcrumbs & Back Button */}
      <div className="container mx-auto px-6 py-8">
        <Link 
          to="/projects" 
          className="inline-flex items-center text-slate-500 hover:text-brand-blue font-bold transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Portfolio
        </Link>
      </div>

      {/* Project Header */}
      <section className="pb-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase tracking-wider">
                  {project.type}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  project.category === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {project.category}
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                {project.title}
              </h1>
              <div className="flex items-center text-slate-500 text-lg">
                <MapPin className="w-6 h-6 mr-2 text-brand-gold" />
                {project.location}
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
            <div className="lg:col-span-8">
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden bg-slate-100 shadow-2xl">
                <img 
                  src={project.gallery ? project.gallery[activeImage] : project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {project.gallery && project.gallery.length > 1 && (
                  <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 pointer-events-none">
                    <button 
                      onClick={() => setActiveImage(prev => (prev === 0 ? project.gallery.length - 1 : prev - 1))}
                      className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-blue hover:bg-brand-blue hover:text-white transition-all pointer-events-auto"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={() => setActiveImage(prev => (prev === project.gallery.length - 1 ? 0 : prev + 1))}
                      className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-blue hover:bg-brand-blue hover:text-white transition-all pointer-events-auto"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
              {project.gallery?.map((img: string, idx: number) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative aspect-[16/10] rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-brand-blue scale-[0.98] shadow-inner' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`${project.title} ${idx + 1}`} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-slate-900 mb-8">Project Overview</h2>
              <div className="prose prose-lg text-slate-600 max-w-none">
                <p className="mb-6 leading-relaxed">
                  {project.fullDescription || project.description}
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Key Features</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    "Structural Integrity Guaranteed",
                    "Modern Architectural Design",
                    "Premium Material Sourcing",
                    "Energy Efficient Solutions",
                    "Professional Project Management",
                    "Strict Safety Compliance"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              {/* Metrics Card */}
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Project Metrics</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-blue">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Timeline</p>
                      <p className="font-bold text-slate-900">{project.metrics?.startDate} - {project.metrics?.completionDate}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-blue">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Project Value</p>
                      <p className="font-bold text-slate-900">{project.metrics?.value || 'Confidential'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-brand-blue">
                      <Ruler className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Area</p>
                      <p className="font-bold text-slate-900">{project.metrics?.area || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Testimonial Card */}
              {project.testimonial && (
                <div className="bg-brand-blue rounded-3xl p-8 text-white relative overflow-hidden">
                  <Quote className="absolute top-4 right-4 w-12 h-12 text-white/10" />
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    Client Feedback
                  </h3>
                  <p className="text-blue-50 italic mb-6 leading-relaxed">
                    "{project.testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                      {project.testimonial.name[0]}
                    </div>
                    <div>
                      <p className="font-bold">{project.testimonial.name}</p>
                      <p className="text-xs text-blue-200">Verified Client</p>
                    </div>
                  </div>
                </div>
              )}

              {/* CTA Card */}
              <div className="bg-brand-gold rounded-3xl p-8 text-brand-dark">
                <h3 className="text-xl font-bold mb-4">Interested in a similar project?</h3>
                <p className="text-brand-dark/80 mb-6 font-medium">
                  Let's discuss your vision and provide a professional estimate.
                </p>
                <Link 
                  to="/contact" 
                  className="w-full inline-flex items-center justify-center px-6 py-3 bg-brand-dark text-white rounded-xl font-bold hover:bg-brand-blue transition-all"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetail;
