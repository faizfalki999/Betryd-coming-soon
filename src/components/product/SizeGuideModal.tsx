import React from 'react';
import { X, Ruler } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-xl bg-white text-neutral-900 rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-neutral-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Ruler className="w-4 h-4 text-amber-400" />
            <h3 className="font-mono text-xs font-bold tracking-widest uppercase text-white">
              BETRYD STUDIO // OVERSIZED FIT GUIDE
            </h3>
          </div>
          <button onClick={onClose} className="text-neutral-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <p className="text-xs text-neutral-600 leading-relaxed font-sans">
            Our garments are engineered with an intentional <strong>architectural oversized boxy silhouette</strong> with dropped shoulders. For a tailored regular fit, order one size down.
          </p>

          {/* Size Chart Table */}
          <div className="overflow-x-auto border border-neutral-200 rounded-xl">
            <table className="w-full text-xs font-mono text-left">
              <thead className="bg-neutral-100 border-b border-neutral-200 text-neutral-800 uppercase">
                <tr>
                  <th className="p-3">Size</th>
                  <th className="p-3">Chest (in)</th>
                  <th className="p-3">Length (in)</th>
                  <th className="p-3">Shoulder (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-neutral-700">
                <tr>
                  <td className="p-3 font-bold text-neutral-950">XS</td>
                  <td className="p-3">42"</td>
                  <td className="p-3">27.5"</td>
                  <td className="p-3">21"</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-neutral-950">S</td>
                  <td className="p-3">44"</td>
                  <td className="p-3">28.5"</td>
                  <td className="p-3">22"</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-neutral-950">M</td>
                  <td className="p-3">46"</td>
                  <td className="p-3">29.5"</td>
                  <td className="p-3">23"</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-neutral-950">L</td>
                  <td className="p-3">48"</td>
                  <td className="p-3">30.5"</td>
                  <td className="p-3">24"</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-neutral-950">XL</td>
                  <td className="p-3">50"</td>
                  <td className="p-3">31.5"</td>
                  <td className="p-3">25"</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-neutral-950">XXL</td>
                  <td className="p-3">52"</td>
                  <td className="p-3">32.5"</td>
                  <td className="p-3">26"</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 text-xs font-mono text-neutral-600">
            <span className="font-bold text-neutral-900">CARE INSTRUCTIONS:</span> Machine wash cold inside out with like colors. Do not tumble dry. Iron on low avoiding direct puff print graphics.
          </div>
        </div>
      </div>
    </div>
  );
};
