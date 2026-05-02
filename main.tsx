import React, { useEffect, useRef } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Terminal, Activity } from 'lucide-react';

interface TrainingProgressProps {
  currentEpoch: number;
  totalEpochs: number;
  trainLoss: number[];
  valLoss: number[];
  isTraining: boolean;
}

export const TrainingProgress: React.FC<TrainingProgressProps> = ({
  currentEpoch,
  totalEpochs,
  trainLoss,
  valLoss,
  isTraining,
}) => {
  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [currentEpoch]);

  const lossData = trainLoss.map((tLoss, index) => ({
    epoch: index + 1,
    train: tLoss,
    validation: valLoss[index] || null,
  }));

  const progressPercent = Math.min(100, Math.round((currentEpoch / totalEpochs) * 100));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Training & Backpropagation</h2>
            <p className="text-slate-400 text-sm">Observe model convergence on stock data</p>
          </div>
        </div>
        {isTraining && (
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        )}
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-semibold text-slate-400">
          <span>Overall Progress</span>
          <span>
            Epoch {currentEpoch}/{totalEpochs} ({progressPercent}%)
          </span>
        </div>
        <div className="w-full h-2 bg-slate-950 border border-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Loss Curve */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Loss Optimization Curve</h3>
          <div className="h-[200px] bg-slate-950 border border-slate-800/60 p-2 rounded-xl">
            {lossData.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-600 text-sm italic">
                Awaiting training initialization...
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lossData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="epoch" tick={{ fill: '#64748b', fontSize: 10 }} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 10 }} domain={['auto', 'auto']} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#1e293b',
                      borderRadius: '8px',
                      color: '#cbd5e1',
                      fontSize: '11px',
                    }}
                  />
                  <Legend verticalAlign="top" height={24} wrapperStyle={{ fontSize: '10px' }} />
                  <Line
                    type="monotone"
                    dataKey="train"
                    name="Train Loss (MSE)"
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="validation"
                    name="Val Loss"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Console Terminal */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-slate-500" />
            Hyperparameter Logs
          </h3>
          <div
            ref={terminalRef}
            className="h-[200px] bg-slate-950 border border-slate-800 p-4 rounded-xl font-mono text-xs text-emerald-400/90 overflow-y-auto space-y-1 scroll-smooth"
          >
            {trainLoss.map((loss, idx) => (
              <div key={idx}>
                <span className="text-slate-600 font-sans">[{new Date().toLocaleTimeString()}]</span> Epoch{' '}
                {idx + 1}/{totalEpochs} -{' '}
                <span className="text-indigo-400">loss:</span> {loss.toFixed(4)} -{' '}
                <span className="text-emerald-400">val_loss:</span> {valLoss[idx]?.toFixed(4)}
              </div>
            ))}

            {isTraining && (
              <div className="animate-pulse flex items-center gap-1 text-slate-400">
                <span>&gt;_</span>
                <span className="text-xxs">Processing gradients...</span>
              </div>
            )}

            {!isTraining && trainLoss.length > 0 && (
              <div className="text-indigo-400 font-semibold pt-2">
                &gt; Model training completed successfully. Weights updated.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
