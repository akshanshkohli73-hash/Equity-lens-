import React, { useState } from 'react';
import { Info, Brain, Database } from 'lucide-react';

export const EducationalGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rnn' | 'lstm' | 'multivariate'>('lstm');

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl text-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
          <Brain className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">AI & Deep Learning Hub</h2>
          <p className="text-slate-400 text-sm">Understand the mechanics behind stock price prediction models</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 mb-6 overflow-x-auto">
        <button
          onClick={() => setActiveTab('rnn')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-all ${
            activeTab === 'rnn'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Simple RNN
        </button>
        <button
          onClick={() => setActiveTab('lstm')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-all ${
            activeTab === 'lstm'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          LSTM Architecture
        </button>
        <button
          onClick={() => setActiveTab('multivariate')}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-all ${
            activeTab === 'multivariate'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Multivariate Inputs
        </button>
      </div>

      {/* Content */}
      {activeTab === 'rnn' && (
        <div className="space-y-4">
          <div className="flex items-start gap-3 bg-amber-500/10 border border-amber-500/20 p-4 rounded-lg text-amber-200 text-sm mb-4">
            <Info className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <p>
              <strong>Vanishing Gradient Problem:</strong> Simple RNNs often struggle to hold on to long-term memory. Over time steps, multiplying small gradients causes them to diminish, effectively wiping the network's long-term memory.
            </p>
          </div>

          <p className="text-slate-300 leading-relaxed text-sm">
            A <strong>Recurrent Neural Network (RNN)</strong> takes sequential input (like daily closing prices). It uses feedback loops to retain memory of previous steps.
          </p>

          <div className="flex justify-center my-6 py-4 bg-slate-950/50 rounded-xl border border-slate-800/40">
            <svg viewBox="0 0 400 150" className="w-full max-w-md">
              {/* Input */}
              <circle cx="50" cy="100" r="20" className="fill-slate-800 stroke-indigo-400 stroke-2" />
              <text x="50" y="105" textAnchor="middle" className="fill-indigo-300 text-xs font-bold font-sans">X_t</text>
              <text x="50" y="140" textAnchor="middle" className="fill-slate-400 text-xxs font-sans">Input (Price)</text>

              {/* State Loop */}
              <path d="M 120,60 A 25,25 0 1,1 150,60" fill="none" className="stroke-rose-400 stroke-2" strokeDasharray="4,2" />
              <circle cx="150" cy="100" r="30" className="fill-slate-800 stroke-indigo-500 stroke-2" />
              <text x="150" y="105" textAnchor="middle" className="fill-indigo-400 text-xs font-bold font-sans">RNN Cell</text>

              {/* Output */}
              <circle cx="270" cy="100" r="20" className="fill-slate-800 stroke-emerald-400 stroke-2" />
              <text x="270" y="105" textAnchor="middle" className="fill-emerald-300 text-xs font-bold font-sans">h_t</text>
              <text x="270" y="140" textAnchor="middle" className="fill-slate-400 text-xxs font-sans">Hidden State</text>

              {/* Arrows */}
              <path d="M 70 100 L 120 100" className="stroke-indigo-400 stroke-2" markerEnd="url(#arrow)" />
              <path d="M 180 100 L 250 100" className="stroke-indigo-400 stroke-2" />
              
              <defs>
                <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" className="fill-indigo-400" />
                </marker>
              </defs>
            </svg>
          </div>

          <h4 className="text-slate-100 font-semibold text-sm">How it performs on Stock Data:</h4>
          <p className="text-slate-400 text-sm leading-relaxed">
            RNNs act like standard momentum predictors. They quickly copy the most recent day's price, lagging behind real trends by exactly one time step and making bad predictions for unexpected turns.
          </p>
        </div>
      )}

      {activeTab === 'lstm' && (
        <div className="space-y-4">
          <p className="text-slate-300 leading-relaxed text-sm">
            <strong>Long Short-Term Memory (LSTM)</strong> networks use an internal <strong>Cell State</strong> (a high-speed memory conveyor belt) and gated operations to add or remove information securely.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-4">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-center">
              <span className="text-orange-400 font-bold text-xs block mb-1">Forget Gate</span>
              <p className="text-slate-400 text-xxs">Decides what past data to throw away.</p>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-center">
              <span className="text-blue-400 font-bold text-xs block mb-1">Input Gate</span>
              <p className="text-slate-400 text-xxs">Decides what new info gets written to memory.</p>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-center">
              <span className="text-emerald-400 font-bold text-xs block mb-1">Output Gate</span>
              <p className="text-slate-400 text-xxs">Forms the output from updated cell memory.</p>
            </div>
          </div>

          <div className="flex justify-center my-6 py-4 bg-slate-950/50 rounded-xl border border-slate-800/40">
            <svg viewBox="0 0 500 220" className="w-full max-w-lg">
              {/* Cell state belt */}
              <line x1="50" y1="50" x2="450" y2="50" className="stroke-indigo-400/40 stroke-[6]" />
              <line x1="50" y1="50" x2="450" y2="50" className="stroke-indigo-400 stroke-2" strokeDasharray="5,5" />
              <text x="250" y="35" textAnchor="middle" className="fill-indigo-300 text-xs font-bold font-sans">Cell State (Long-term Memory)</text>

              {/* Gates */}
              {/* Forget Gate */}
              <rect x="100" y="100" width="60" height="40" rx="6" className="fill-slate-800 stroke-orange-400 stroke-2" />
              <text x="130" y="125" textAnchor="middle" className="fill-orange-400 text-xs font-bold font-sans">Forget</text>
              <path d="M 130 50 L 130 100" className="stroke-orange-400/50 stroke-2" />

              {/* Input Gate */}
              <rect x="220" y="100" width="60" height="40" rx="6" className="fill-slate-800 stroke-blue-400 stroke-2" />
              <text x="250" y="125" textAnchor="middle" className="fill-blue-400 text-xs font-bold font-sans">Input</text>
              <path d="M 250 50 L 250 100" className="stroke-blue-400/50 stroke-2" />

              {/* Output Gate */}
              <rect x="340" y="100" width="60" height="40" rx="6" className="fill-slate-800 stroke-emerald-400 stroke-2" />
              <text x="370" y="125" textAnchor="middle" className="fill-emerald-400 text-xs font-bold font-sans">Output</text>
              <path d="M 370 50 L 370 100" className="stroke-emerald-400/50 stroke-2" />

              {/* Hidden State Output */}
              <path d="M 370 140 L 370 190" className="stroke-emerald-400 stroke-2" />
              <circle cx="370" cy="190" r="15" className="fill-slate-800 stroke-emerald-400 stroke-2" />
              <text x="370" y="195" textAnchor="middle" className="fill-emerald-300 text-xs font-bold font-sans">h_t</text>

              {/* X_t Input */}
              <path d="M 130 160 L 130 140" className="stroke-orange-400 stroke-2" />
              <path d="M 250 160 L 250 140" className="stroke-blue-400 stroke-2" />
              <path d="M 370 160 L 370 140" className="stroke-emerald-400 stroke-2" />
              <line x1="130" y1="160" x2="370" y2="160" className="stroke-slate-600 stroke-2" />
              <circle cx="250" cy="185" r="15" className="fill-slate-800 stroke-indigo-400 stroke-2" />
              <text x="250" y="190" textAnchor="middle" className="fill-indigo-300 text-xs font-sans">X_t</text>
            </svg>
          </div>

          <p className="text-slate-400 text-sm leading-relaxed">
            By avoiding repeated matrix multiplications directly on the main sequential data flow, LSTMs let historic prices from months ago influence the decision safely.
          </p>
        </div>
      )}

      {activeTab === 'multivariate' && (
        <div className="space-y-4">
          <p className="text-slate-300 leading-relaxed text-sm">
            Feeding deep learning models with nothing but <strong>price</strong> hides helpful momentum signals. Combining prices with Technical Indicators forms a <strong>Multivariate Matrix</strong>.
          </p>

          <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-3">
            <div className="flex items-center gap-4 text-xs">
              <Database className="w-5 h-5 text-indigo-400" />
              <div>
                <span className="font-bold text-slate-200 block">Multivariate Matrix Shape</span>
                <span className="text-slate-500 font-mono">[Batch, Time Steps, Features]</span>
              </div>
            </div>
            
            <div className="border-t border-slate-800/60 pt-3 flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs">Close Price</span>
              <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs">Volume</span>
              <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs">RSI (Relative Strength Index)</span>
              <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs">EMA20 / EMA50</span>
            </div>
          </div>

          <div className="text-sm space-y-2 text-slate-400">
            <div className="flex gap-2">
              <div className="mt-1 text-emerald-400 font-bold">•</div>
              <p><span className="text-slate-200 font-semibold">RSI</span> tells the model whether an asset is overbought (&gt;70) or oversold (&lt;30).</p>
            </div>
            <div className="flex gap-2">
              <div className="mt-1 text-emerald-400 font-bold">•</div>
              <p><span className="text-slate-200 font-semibold">EMA</span> yields short-term moving average trends to filter out random market noise.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
