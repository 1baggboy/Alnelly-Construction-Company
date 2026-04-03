import React from 'react';
import { motion } from 'motion/react';
import { BLOG_CATEGORIES } from '@/src/constants';
import { Calendar, User, ArrowRight, Newspaper } from 'lucide-react';

const Blog = () => {
  return (
    <main className="pt-24">
      {/* Page Header */}
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-black mb-6">Our Blog</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Insights, construction tips, and the latest news from Alnelly Construction Company.
          </p>
        </div>
      </section>

      {/* Blog Content Placeholder */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content Area */}
            <div className="lg:w-2/3">
              <div className="bg-slate-50 rounded-3xl p-12 text-center border-2 border-dashed border-slate-200">
                <div className="w-20 h-20 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Newspaper className="w-10 h-10 text-brand-gold" />
                </div>
                <h2 className="text-3xl font-bold text-brand-dark mb-4">Blog Coming Soon</h2>
                <p className="text-slate-500 text-lg max-w-md mx-auto mb-8">
                  We're currently preparing high-quality content to help you make better decisions for your construction projects.
                </p>
                <div className="flex justify-center gap-4">
                  <div className="h-1 w-12 bg-brand-gold rounded-full"></div>
                  <div className="h-1 w-12 bg-brand-gold/50 rounded-full"></div>
                  <div className="h-1 w-12 bg-brand-gold/20 rounded-full"></div>
                </div>
              </div>

              {/* Future Post Structure (Hidden/Skeleton) */}
              <div className="mt-16 space-y-12 opacity-40 select-none pointer-events-none">
                {[1, 2].map((i) => (
                  <div key={i} className="flex flex-col md:flex-row gap-8">
                    <div className="md:w-1/3 aspect-video bg-slate-200 rounded-2xl"></div>
                    <div className="md:w-2/3">
                      <div className="flex gap-4 mb-4">
                        <div className="h-4 w-24 bg-slate-200 rounded"></div>
                        <div className="h-4 w-24 bg-slate-200 rounded"></div>
                      </div>
                      <div className="h-8 w-full bg-slate-200 rounded mb-4"></div>
                      <div className="h-4 w-full bg-slate-200 rounded mb-2"></div>
                      <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-32 space-y-8">
                {/* Categories */}
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-xl font-bold text-brand-dark mb-6 border-l-4 border-brand-gold pl-3">Categories</h3>
                  <ul className="space-y-4">
                    {BLOG_CATEGORIES.map((cat) => (
                      <li key={cat}>
                        <button className="flex items-center justify-between w-full text-slate-600 hover:text-brand-blue transition-colors group">
                          <span className="font-medium">{cat}</span>
                          <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Newsletter */}
                <div className="bg-brand-dark text-white p-8 rounded-3xl shadow-xl">
                  <h3 className="text-xl font-bold mb-4">Stay Updated</h3>
                  <p className="text-slate-400 text-sm mb-6">Subscribe to our newsletter to receive construction tips and project updates directly in your inbox.</p>
                  <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                    <input 
                      type="email" 
                      placeholder="Your Email Address" 
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none focus:border-brand-gold transition-all"
                    />
                    <button className="btn-secondary w-full">Subscribe Now</button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Blog;
