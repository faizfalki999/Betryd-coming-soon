import React, { useState, useEffect } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FAQItem {
  question: string;
  answer: string;
  category: 'sizing' | 'shipping' | 'returns' | 'payment';
}

const FAQS: FAQItem[] = [
  {
    category: 'sizing',
    question: 'How do Betryd clothes fit?',
    answer: 'All Betryd apparel features an intentional oversized streetwear silhouette with dropped shoulders and a boxy torso. If you prefer a tailored regular fit, we recommend selecting one size smaller than your standard size. Please refer to our Size Guide on each product page for exact measurements.'
  },
  {
    category: 'shipping',
    question: 'How long does delivery take across Pakistan?',
    answer: 'Orders are processed within 24 hours. Standard delivery takes 2 to 4 business days for major cities (Karachi, Lahore, Islamabad, Rawalpindi, Peshawar, Faisalabad, Multan). Outlying areas may take 3 to 5 business days.'
  },
  {
    category: 'shipping',
    question: 'What are the shipping charges?',
    answer: 'We offer FREE Express Shipping on all orders above PKR 10,000. For orders under PKR 10,000, a flat standard courier rate of PKR 250 applies nationwide.'
  },
  {
    category: 'returns',
    question: 'What is your return and exchange policy?',
    answer: 'We offer a 7-day hassle-free doorstep exchange policy. If your garment does not fit perfectly, contact our concierge at care@betryd.com or on WhatsApp with your Order ID, and we will schedule a reverse courier pickup at your doorstep.'
  },
  {
    category: 'payment',
    question: 'Which payment methods do you accept?',
    answer: 'We accept Cash on Delivery (COD) nationwide across Pakistan, as well as online Visa, MasterCard, UnionPay, JazzCash, and EasyPaisa.'
  },
  {
    category: 'sizing',
    question: 'How should I care for and wash my heavyweight garments?',
    answer: 'To preserve the 480 GSM French Terry fabric and high-density puff graphics, machine wash cold inside out with like colors. Avoid bleach and tumble drying. Iron on low heat on the reverse side.'
  }
];

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'all' | 'sizing' | 'shipping' | 'returns' | 'payment'>('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredFaqs = FAQS.filter(
    (f) => activeTab === 'all' || f.category === activeTab
  );

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      {/* Header */}
      <div className="bg-neutral-50 border-b border-neutral-200 py-12 sm:py-16 text-center space-y-3">
        <div className="flex items-center justify-center gap-2 text-xs font-mono text-neutral-500 uppercase tracking-widest">
          <HelpCircle className="w-4 h-4 text-amber-600" />
          <span>HELP CENTER</span>
        </div>
        <h1 className="font-sans text-3xl sm:text-5xl font-black uppercase text-neutral-950 tracking-tight">
          FREQUENTLY ASKED QUESTIONS
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto font-sans">
          Everything you need to know about sizing, drops, express delivery across Pakistan, and size exchanges.
        </p>
      </div>

      {/* Tabs & Accordion Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 space-y-8">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'sizing', label: 'Sizing & Care' },
            { id: 'shipping', label: 'Delivery (Pakistan)' },
            { id: 'returns', label: 'Exchanges' },
            { id: 'payment', label: 'Payment (COD)' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setOpenIdx(null);
              }}
              className={`px-4 py-2 text-xs font-mono font-bold rounded-xl border transition-all ${
                activeTab === tab.id
                  ? 'bg-neutral-950 text-white border-neutral-950 shadow-sm'
                  : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-neutral-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {filteredFaqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div key={index} className="py-5">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left font-sans font-bold text-base sm:text-lg text-neutral-950 uppercase tracking-tight gap-4"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-black' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pt-3 text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed animate-fadeIn">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="p-6 sm:p-8 bg-neutral-50 rounded-2xl border border-neutral-200 text-center space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase text-neutral-950 tracking-wider">
            STILL NEED ASSISTANCE?
          </h4>
          <p className="text-xs text-neutral-600 font-sans">
            Our customer concierge is available Monday to Saturday (10 AM - 7 PM PKT).
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 bg-neutral-950 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-md hover:bg-neutral-800 transition-all"
          >
            CONTACT STUDIO SUPPORT
          </Link>
        </div>

      </div>
    </div>
  );
};
