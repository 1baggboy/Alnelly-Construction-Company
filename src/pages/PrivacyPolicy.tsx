import React from 'react';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <main className="pt-24 min-h-screen bg-slate-50">
      <section className="bg-brand-blue py-20 text-white">
        <div className="container mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            Privacy <span className="text-brand-gold">Policy</span>
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            How we collect, use, and protect your personal information.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-16 shadow-sm border border-slate-100">
            <div className="prose prose-lg text-slate-600 max-w-none">
              <div className="flex items-center gap-4 mb-8 p-4 bg-blue-50 rounded-2xl text-brand-blue">
                <Shield className="w-8 h-8" />
                <p className="font-bold m-0">Last Updated: April 2024</p>
              </div>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">1. Introduction</h2>
              <p className="mb-8 leading-relaxed">
                Alnelly Construction Company Nig Ltd ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website alnellyconstruction.com.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">2. Information We Collect</h2>
              <p className="mb-4">We may collect information about you in a variety of ways. The information we may collect on the Site includes:</p>
              <ul className="list-disc pl-6 mb-8 space-y-2">
                <li><strong>Personal Data:</strong> Name, email address, and telephone number that you voluntarily give to us when you contact us or request a quote.</li>
                <li><strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, and your access times.</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">3. Use of Your Information</h2>
              <p className="mb-4">Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:</p>
              <ul className="list-disc pl-6 mb-8 space-y-2">
                <li>Respond to customer service requests and support needs.</li>
                <li>Fulfill and manage quotes, orders, and other transactions related to the Site.</li>
                <li>Email you regarding your inquiry or other products and services.</li>
                <li>Increase the efficiency and operation of the Site.</li>
              </ul>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">4. Disclosure of Your Information</h2>
              <p className="mb-8 leading-relaxed">
                We do not sell, trade, or otherwise transfer to outside parties your Personally Identifiable Information. This does not include website hosting partners and other parties who assist us in operating our website, conducting our business, or serving our users, so long as those parties agree to keep this information confidential.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">5. Security of Your Information</h2>
              <p className="mb-8 leading-relaxed">
                We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable.
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mb-6">6. Contact Us</h2>
              <p className="mb-4 leading-relaxed">
                If you have questions or comments about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <p className="font-bold text-slate-900 m-0">Alnelly Construction Company Nig Ltd</p>
                <p className="m-0">Office 206, Greenforest Shopping Plaza, Abeokuta</p>
                <p className="m-0">Email: info@alnellyconstruction.com</p>
                <p className="m-0">Phone: 0805 940 0678</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
