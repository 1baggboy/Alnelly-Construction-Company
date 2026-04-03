import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { FileText, CheckCircle2, AlertCircle } from 'lucide-react';

const TermsOfService = () => {
  return (
    <main className="pt-24 min-h-screen bg-slate-50">
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            Terms of <span className="text-brand-gold">Service</span>
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            The terms and conditions governing your use of our website and services.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-16 shadow-sm border border-slate-100">
            <div className="prose prose-lg text-slate-600 max-w-none">
              <div className="flex items-center gap-4 mb-8 p-4 bg-amber-50 rounded-2xl text-brand-gold">
                <FileText className="w-8 h-8" />
                <p className="font-bold m-0">Last Updated: April 2024</p>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">1. Agreement to Terms</h2>
              <p className="mb-8 leading-relaxed">
                By accessing our website at alnellyconstruction.com, you agree to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">2. Use License</h2>
              <p className="mb-4">Permission is granted to temporarily download one copy of the materials (information or software) on Alnelly Construction Company Nig Ltd's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul className="list-disc pl-6 mb-8 space-y-2">
                <li>Modify or copy the materials.</li>
                <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial).</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website.</li>
                <li>Remove any copyright or other proprietary notations from the materials.</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">3. Disclaimer</h2>
              <p className="mb-8 leading-relaxed">
                The materials on Alnelly Construction Company Nig Ltd's website are provided on an 'as is' basis. Alnelly Construction Company Nig Ltd makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">4. Limitations</h2>
              <p className="mb-8 leading-relaxed">
                In no event shall Alnelly Construction Company Nig Ltd or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Alnelly Construction Company Nig Ltd's website.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">5. Accuracy of Materials</h2>
              <p className="mb-8 leading-relaxed">
                The materials appearing on Alnelly Construction Company Nig Ltd's website could include technical, typographical, or photographic errors. Alnelly Construction Company Nig Ltd does not warrant that any of the materials on its website are accurate, complete or current. Alnelly Construction Company Nig Ltd may make changes to the materials contained on its website at any time without notice.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">6. Governing Law</h2>
              <p className="mb-8 leading-relaxed">
                These terms and conditions are governed by and construed in accordance with the laws of the Federal Republic of Nigeria and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.
              </p>

              <div className="mt-12 p-8 bg-slate-900 rounded-3xl text-white">
                <div className="flex items-center gap-4 mb-4">
                  <AlertCircle className="w-8 h-8 text-brand-gold" />
                  <h3 className="text-xl font-bold m-0">Need clarification?</h3>
                </div>
                <p className="text-slate-300 mb-6">
                  If you have any questions regarding our terms or services, our legal team is here to help.
                </p>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center justify-center px-6 py-3 bg-brand-gold text-brand-dark rounded-xl font-bold hover:bg-white transition-all"
                >
                  Contact Legal Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TermsOfService;
