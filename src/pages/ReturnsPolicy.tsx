import React, { useEffect } from 'react';
import { RefreshCw, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ReturnsPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-12 text-center space-y-2">
        <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
          7-DAY SATISFACTION GUARANTEE
        </span>
        <h1 className="font-sans text-3xl sm:text-5xl font-black uppercase text-neutral-950 tracking-tight">
          RETURNS & EXCHANGES
        </h1>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 space-y-10 text-sm font-sans text-neutral-700 leading-relaxed">
        
        <div className="p-6 bg-neutral-950 text-white rounded-2xl space-y-3 shadow-md">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-amber-400">
            <RefreshCw className="w-4 h-4" />
            <span>7-DAY DOORSTEP EXCHANGE WINDOW</span>
          </div>
          <p className="text-xs text-neutral-300">
            We want your Betryd fit to be 100% ideal. If you require a different size or received a damaged item, we arrange a reverse pickup directly from your doorstep anywhere in Pakistan.
          </p>
        </div>

        <section className="space-y-3">
          <h3 className="font-mono text-base font-bold uppercase text-neutral-950">
            Exchange Conditions
          </h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Item must be unworn, unwashed, and in original condition with all Betryd tags attached.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Exchange request must be initiated within 7 days of package delivery.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Original brand packaging and polybag must be returned.</span>
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="font-mono text-base font-bold uppercase text-neutral-950">
            How to Request an Exchange
          </h3>
          <ol className="list-decimal pl-5 space-y-2 font-mono text-xs text-neutral-600">
            <li>Email <strong>care@betryd.com</strong> or WhatsApp our support concierge with your 5-digit Order ID.</li>
            <li>Specify the product and the replacement size required.</li>
            <li>Our courier partner will arrive at your address with the replacement package and collect the original parcel.</li>
          </ol>
        </section>

        <div className="pt-6 border-t border-neutral-200 text-center">
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 bg-neutral-950 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-md hover:bg-neutral-800 transition-all cursor-pointer"
          >
            START AN EXCHANGE REQUEST
          </Link>
        </div>

      </div>
    </div>
  );
};
