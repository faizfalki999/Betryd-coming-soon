import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { sounds } from '../utils/audio';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Order Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !message) return;
    setSubmitted(true);
    sounds.playModalOpenSound();
  };

  return (
    <div className="w-full bg-white text-neutral-900 select-none pb-24">
      <div className="bg-neutral-50 border-b border-neutral-200 py-12 text-center space-y-2">
        <span className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
          GET IN TOUCH
        </span>
        <h1 className="font-sans text-3xl sm:text-5xl font-black uppercase text-neutral-950 tracking-tight">
          CONTACT BETRYD STUDIO
        </h1>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto font-sans">
          Have inquiries regarding sizes, upcoming drop allocations, or order tracking? Contact our client team below.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-neutral-50 p-6 sm:p-10 rounded-2xl border border-neutral-200 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-sans text-2xl font-bold uppercase text-neutral-950">
                  Message Dispatched!
                </h3>
                <p className="text-xs text-neutral-600 font-sans max-w-xs mx-auto">
                  Thank you, {name || 'Client'}. A studio concierge member will respond to your email within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-neutral-950 text-white font-mono text-xs font-bold tracking-wider uppercase rounded-xl"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-neutral-800 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-xs font-mono focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-neutral-800 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-xs font-mono focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-neutral-800 mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-xs font-mono focus:outline-none focus:border-black"
                  >
                    <option value="Order Support">Track Order Status / COD</option>
                    <option value="Size Exchange">7-Day Size Exchange Request</option>
                    <option value="Drop Inquiries">Upcoming Drop & Allocation Inquiries</option>
                    <option value="Press / Collaboration">Press & Editorial Styling</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-neutral-800 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Provide your order ID or questions here..."
                    className="w-full px-4 py-3 bg-white border border-neutral-300 rounded-xl text-xs font-mono focus:outline-none focus:border-black"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-neutral-950 hover:bg-neutral-800 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>TRANSMIT INQUIRY</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Studio Coordinates */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-neutral-950 text-white rounded-2xl space-y-6 shadow-md">
              <h3 className="font-mono text-sm font-bold uppercase tracking-widest text-amber-400">
                STUDIO INFORMATION
              </h3>

              <div className="space-y-4 text-xs font-mono text-neutral-300">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold block">CLIENT EMAIL</span>
                    <span>care@betryd.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold block">WHATSAPP / HELPLINE</span>
                    <span>+92 300 0000000</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <div>
                    <span className="text-white font-bold block">CREATIVE HQ</span>
                    <span>Rawalpindi / Islamabad, Pakistan</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200 text-xs font-mono text-neutral-600 space-y-2">
              <span className="font-bold text-neutral-950 block uppercase">HOURS OF OPERATION</span>
              <p>Monday – Saturday: 10:00 AM – 7:00 PM PKT</p>
              <p>Sunday: Closed (Online orders dispatched Monday)</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
