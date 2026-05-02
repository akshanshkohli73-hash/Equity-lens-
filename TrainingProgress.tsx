import React from 'react';
import { Settings, Sliders, Database, LineChart } from 'lucide-react';

interface ModelConfigProps {
  ticker: string;
  setTicker: (val: string) => void;
  modelType: 'RNN' | 'LSTM' | 'GRU';
  setModelType: (val: 'RNN' | 'LSTM' | 'GRU') => void;
  hyperparameters: {
    epochs: number;
    learningRate: number;
    hiddenUnits: number;
    layers: number;
    batchSize: number;
  };
  setHyperparameters: (val: any) => void;
  testSplit: number;
  setTestSplit: (val: number) => void;
  useMultivariate: boolean;
  setUseMultivariate: (val: boolean) => void;
  onTrain: () => void;
  isTraining: boolean;
}

export const ModelConfig: React.FC<ModelConfigProps> = ({
  ticker,
  setTicker,
  modelType,
  setModelType,
  hyperparameters,
  setHyperparameters,
  testSplit,
  setTestSplit,
  useMultivariate,
  setUseMultivariate,
  onTrain,
  isTraining,
}) => {
  const handleParamChange = (key: string, value: number) => {
    setHyperparameters({
      ...hyperparameters,
      [key]: value,
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-100">Model Configuration</h2>
          <p className="text-slate-400 text-sm">Tune hyperparameters for the Deep Learning engine</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Ticker & Model selection */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <LineChart className="w-3.5 h-3.5" />
              Select Asset (Dataset)
            </label>
            <select
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              disabled={isTraining}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 disabled:opacity-50"
            >
              <option value="AAPL">Apple (AAPL)</option>
              <option value="MSFT">Microsoft (MSFT)</option>
              <option value="TSLA">Tesla (TSLA)</option>
              <option value="GOOGL">Google (GOOGL)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5" />
              Network Architecture
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['RNN', 'LSTM', 'GRU'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setModelType(type)}
                  disabled={isTraining}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                    modelType === type
                      ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400'
                      : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
                  } disabled:opacity-50`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useMultivariate}
                  onChange={(e) => setUseMultivariate(e.target.checked)}
                  disabled={isTraining}
                  className="rounded border-slate-800 text-indigo-500 bg-slate-950 focus:ring-0 focus:ring-offset-0 disabled:opacity-50"
                />
                <span className="text-sm font-semibold text-slate-200 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-indigo-400" />
                  Multivariate Features
                </span>
              </label>
            </div>
            <p className="text-slate-400 text-xxs mt-1.5 leading-relaxed">
              Feeds Open/High/Low, RSI, and Volume into training besides basic Close prices. Improves predictive accuracy.
            </p>
          </div>
        </div>

        {/* Hyperparameters */}
        <div className="space-y-4">
          {/* Epochs */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase mb-2">
              <span>Epochs</span>
              <span className="text-indigo-400 font-mono">{hyperparameters.epochs}</span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={hyperparameters.epochs}
              onChange={(e) => handleParamChange('epochs', parseInt(e.target.value))}
              disabled={isTraining}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Hidden Units */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase mb-2">
              <span>Hidden Units</span>
              <span className="text-indigo-400 font-mono">{hyperparameters.hiddenUnits}</span>
            </div>
            <input
              type="range"
              min={16}
              max={256}
              step={16}
              value={hyperparameters.hiddenUnits}
              onChange={(e) => handleParamChange('hiddenUnits', parseInt(e.target.value))}
              disabled={isTraining}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Learning Rate */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase mb-2">
              <span>Learning Rate</span>
              <span className="text-indigo-400 font-mono">{hyperparameters.learningRate}</span>
            </div>
            <input
              type="range"
              min={0.001}
              max={0.1}
              step={0.001}
              value={hyperparameters.learningRate}
              onChange={(e) => handleParamChange('learningRate', parseFloat(e.target.value))}
              disabled={isTraining}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>

          {/* Test Split */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-slate-400 uppercase mb-2">
              <span>Test Split</span>
              <span className="text-indigo-400 font-mono">{Math.round(testSplit * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.1}
              max={0.5}
              step={0.05}
              value={testSplit}
              onChange={(e) => setTestSplit(parseFloat(e.target.value))}
              disabled={isTraining}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onTrain}
        disabled={isTraining}
        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-slate-100 font-bold text-sm rounded-lg transition-all shadow-md flex items-center justify-center gap-2 border border-indigo-400/20 disabled:bg-indigo-600/50 disabled:cursor-not-allowed"
      >
        {isTraining ? (
          <>
            <svg className="animate-spin h-5 w-5 text-slate-100" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
              <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" className="opacity-75" />
            </svg>
            Optimizing Weights...
          </>
        ) : (
          'Train Deep Learning Model'
        )}
      </button>
    </div>
  );
};
export default ModelConfig;
