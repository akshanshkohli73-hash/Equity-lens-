import React from 'react';
import { ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Target, TrendingUp, Sparkles, TrendingDown } from 'lucide-react';
import { SimulationResult } from '../utils/simulationData';

interface EvaluationDashboardProps {
  result: SimulationResult;
  modelType: string;
}

export const EvaluationDashboard: React.FC<EvaluationDashboardProps> = ({ result, modelType }) => {
  const { metrics, predictions, nextDayForecast } = result;

  // Next-day directional icon/color
  const lastActual = predictions[predictions.length - 1]?.actual;
  const isUp = nextDayForecast >= lastActual;

  const formatPrice = (val: number) => `$${val.toFixed(2)}`;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
          <Target className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">Performance Metrics</h2>
          <p className="text-slate-400 text-sm">Testing accuracy over the split dataset</p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-1">
          <span className="text-slate-500 font-semibold text-xxs uppercase tracking-wider">MAE</span>
          <div className="text-lg font-bold font-mono text-slate-200">{metrics.mae}</div>
          <p className="text-slate-600 text-xxs">Mean Absolute Error</p>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-1">
          <span className="text-slate-500 font-semibold text-xxs uppercase tracking-wider">RMSE</span>
          <div className="text-lg font-bold font-mono text-slate-200">{metrics.rmse}</div>
          <p className="text-slate-600 text-xxs">Root Mean Squared Error</p>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-1">
          <span className="text-slate-500 font-semibold text-xxs uppercase tracking-wider">R² Score</span>
          <div className="text-lg font-bold font-mono text-slate-200">{metrics.r2}</div>
          <p className="text-slate-600 text-xxs">Goodness of fit (Max 1.0)</p>
        </div>

        <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center space-y-1">
          <span className="text-slate-500 font-semibold text-xxs uppercase tracking-wider">Dir. Accuracy</span>
          <div className="text-lg font-bold font-mono text-emerald-400">{metrics.dirAccuracy}%</div>
          <p className="text-slate-600 text-xxs">Correct Up/Down choice</p>
        </div>
      </div>

      {/* Next Day Forecast Card */}
      <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/20 rounded-lg text-indigo-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Next-Day Forecast</span>
            <div className="text-2xl font-black text-indigo-300 font-mono flex items-center gap-2">
              {formatPrice(nextDayForecast)}
              {isUp ? (
                <TrendingUp className="w-5 h-5 text-emerald-400" />
              ) : (
                <TrendingDown className="w-5 h-5 text-rose-400" />
              )}
            </div>
          </div>
        </div>
        <span className="px-3 py-1 bg-indigo-500/20 rounded-md text-indigo-400 text-xxs font-bold uppercase tracking-wider border border-indigo-400/10">
          {modelType} prediction
        </span>
      </div>

      {/* Chart overlay */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Actual vs Predicted Price</h3>
        <div className="h-[250px] w-full bg-slate-950 border border-slate-800/60 p-4 rounded-xl">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={predictions} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis domain={['auto', 'auto']} tick={{ fill: '#64748b', fontSize: 10 }} tickFormatter={formatPrice} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#1e293b',
                  borderRadius: '8px',
                  color: '#cbd5e1',
                  fontSize: '11px',
                }}
              />
              <Legend verticalAlign="top" height={24} wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="actual" name="Actual Price" stroke="#cbd5e1" strokeWidth={1.5} dot={false} />
              <Line type="monotone" dataKey="predicted" name="Predicted Price" stroke="#f43f5e" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
