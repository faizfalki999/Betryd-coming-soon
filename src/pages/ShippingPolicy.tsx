import React, { useEffect } from 'react';
import { Truck, Clock } from 'lucide-react';

export const ShippingPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-12 text-center space-y-2">
        <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
          LOGISTICS & FULFILLMENT
        </span>
        <h1 className="font-sans text-3xl sm:text-5xl font-black uppercase text-neutral-950 tracking-tight">
          SHIPPING & DELIVERY POLICY
        </h1>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 space-y-10 text-sm font-sans text-neutral-700 leading-relaxed">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-neutral-950">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>FREE SHIPPING OVER PKR 10,000</span>
            </div>
            <p className="text-xs text-neutral-600">
              Orders of PKR 10,000 or above qualify for automatic free express delivery.
            </p>
          </div>

          <div className="p-5 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-neutral-950">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>2–4 BUSINESS DAYS</span>
            </div>
            <p className="text-xs text-neutral-600">
              Fast courier dispatch with real-time SMS tracking updates on every order.
            </p>
          </div>
        </div>

        <section className="space-y-3">
          <h3 className="font-mono text-base font-bold uppercase text-neutral-950">
            1. Domestic Delivery (Pakistan)
          </h3>
          <p>
            We ship nationwide across Pakistan using premier express courier partners (TCS, Leopards, Trax). Once your order is dispatched from our Islamabad distribution center, you will receive an SMS and email containing your live tracking number.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 font-mono text-xs text-neutral-600">
            <li>Major Cities (Karachi, Lahore, Islamabad, Rawalpindi): 2 to 3 business days.</li>
            <li>Other Cities (Peshawar, Multan, Faisalabad, Sialkot, Quetta): 3 to 4 business days.</li>
            <li>Standard shipping fee: Flat PKR 250 (Free for orders over PKR 10,000).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h3 className="font-mono text-base font-bold uppercase text-neutral-950">
            2. Cash on Delivery (COD)
          </h3>
          <p>
            Cash on Delivery is available for all addresses within Pakistan up to PKR 50,000. Please ensure you have the exact cash amount ready upon delivery.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="font-mono text-base font-bold uppercase text-neutral-950">
            3. Order Verification
          </h3>
          <p>
            First-time Cash on Delivery orders may receive a quick verification call or WhatsApp confirmation before dispatch to avoid undelivered package returns.
          </p>
        </section>

      </div>
    </div>
  );
};
