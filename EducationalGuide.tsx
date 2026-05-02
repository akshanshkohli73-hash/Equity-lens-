import React, { useState, useEffect } from 'react';
import { StockChart } from './components/StockChart';
import { ModelConfig } from './components/ModelConfig';
import { TrainingProgress } from './components/TrainingProgress';
import { EvaluationDashboard } from './components/EvaluationDashboard';
import { EducationalGuide } from './components/EducationalGuide';
import { getTickerData, simulateModelTraining, SimulationResult } from './utils/simulationData';
import { AreaChart, Brain, ChevronDown, Award } from 'lucide-react';
import confetti from 'canvas-confetti';

export const App: React.FC = () => {
  // Chart toggles
  const [ticker, setTicker] = useState<string>('AAPL');
  const [showEma20, setShowEma20] = useState(true);
  const [showEma50, setShowEma50] = useState(false);
  const [showVolume, setShowVolume] = useState(true);
  const [showRsi, setShowRsi] = useState(false);

  // Model selection state
  const [modelType, setModelType] = useState<'RNN' | 'LSTM' | 'GRU'>('LSTM');
  const [hyperparameters, setHyperparameters] = useState({
    epochs: 40,
    learningRate: 0.01,
    hiddenUnits: 64,
    layers: 2,
    batchSize: 32,
  });
  const [testSplit, setTestSplit] = useState(0.2);
  const [useMultivariate, setUseMultivariate] = useState(true);

  // Training Simulation State
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [trainLoss, setTrainLoss] = useState<number[]>([]);
  const [valLoss, setValLoss] = useState<number[]>([]);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);

  // Load baseline dataset
  const stockData = getTickerData(ticker);

  // Handle training
  const handleTrain = () => {
    setIsTraining(true);
    setCurrentEpoch(0);
    setTrainLoss([]);
    setValLoss([]);
    setSimulationResult(null);
  };

  useEffect(() => {
    if (!isTraining) return;

    // Simulate final outcome
    const finalResult = simulateModelTraining(
      ticker,
      modelType,
      hyperparameters,
      testSplit,
      useMultivariate
    );

    let epochIndex = 0;
    const interval = setInterval(() => {
      if (epochIndex < hyperparameters.epochs) {
        setTrainLoss((prev) => [...prev, finalResult.trainLoss[epochIndex]]);
        setValLoss((prev) => [...prev, finalResult.valLoss[epochIndex]]);
        setCurrentEpoch(epochIndex + 1);
        epochIndex++;
      } else {
        clearInterval(interval);
        setIsTraining(false);
        setSimulationResult(finalResult);
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
        });
      }
    }, 80); // Speed of simulation epochs

    return () => clearInterval(interval);
  }, [isTraining, ticker, modelType, hyperparameters, testSplit, useMultivariate]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-12">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-md shadow-indigo-600/30">
              <Brain className="w-5 h-5 text-indigo-100" />
            </div>
            <div>
              <h1 className="text-md font-bold tracking-tight text-slate-100">DeepForecast Studio</h1>
              <span className="text-[10px] text-indigo-400 font-medium uppercase tracking-wider">AI Time-Series Engine</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-400">
            <div className="hidden sm:flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              Keras/TensorFlow Engine Active
            </div>
            <a
              href="#documentation"
              className="px-3 py-1.5 rounded-lg border border-slate-800 bg-indigo-500/10 text-indigo-400 font-semibold hover:bg-indigo-500/20 transition-all flex items-center gap-1"
            >
              Docs <ChevronDown className="w-3 h-3" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Left Column: Data & Configuration */}
        <div className="xl:col-span-7 space-y-6">
          {/* Data controls */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <AreaChart className="w-5 h-5 text-indigo-400" />
              <span className="font-bold text-slate-200 text-sm">Visual Overlays</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowEma20(!showEma20)}
                className={`text-xxs px-3 py-1.5 font-semibold rounded-md border transition-all ${
                  showEma20
                    ? 'bg-orange-500/10 border-orange-500/30 text-orange-400'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                EMA 20
              </button>
              <button
                type="button"
                onClick={() => setShowEma50(!showEma50)}
                className={`text-xxs px-3 py-1.5 font-semibold rounded-md border transition-all ${
                  showEma50
                    ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                EMA 50
              </button>
              <button
                type="button"
                onClick={() => setShowVolume(!showVolume)}
                className={`text-xxs px-3 py-1.5 font-semibold rounded-md border transition-all ${
                  showVolume
                    ? 'bg-teal-500/10 border-teal-500/30 text-teal-400'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                Volume
              </button>
              <button
                type="button"
                onClick={() => setShowRsi(!showRsi)}
                className={`text-xxs px-3 py-1.5 font-semibold rounded-md border transition-all ${
                  showRsi
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    : 'bg-slate-950 border-slate-800 text-slate-500'
                }`}
              >
                RSI (14)
              </button>
            </div>
          </div>

          <StockChart
            data={stockData}
            ticker={ticker}
            showEma20={showEma20}
            showEma50={showEma50}
            showVolume={showVolume}
            showRsi={showRsi}
          />

          <ModelConfig
            ticker={ticker}
            setTicker={setTicker}
            modelType={modelType}
            setModelType={setModelType}
            hyperparameters={hyperparameters}
            setHyperparameters={setHyperparameters}
            testSplit={testSplit}
            setTestSplit={setTestSplit}
            useMultivariate={useMultivariate}
            setUseMultivariate={setUseMultivariate}
            onTrain={handleTrain}
            isTraining={isTraining}
          />
        </div>

        {/* Right Column: Training Progress & Evaluation */}
        <div className="xl:col-span-5 space-y-6">
          <TrainingProgress
            currentEpoch={currentEpoch}
            totalEpochs={hyperparameters.epochs}
            trainLoss={trainLoss}
            valLoss={valLoss}
            isTraining={isTraining}
          />

          {simulationResult && (
            <EvaluationDashboard result={simulationResult} modelType={modelType} />
          )}

          {!simulationResult && !isTraining && (
            <div className="bg-slate-900/60 border border-slate-800/60 rounded-xl p-8 text-center text-slate-400 space-y-3 flex flex-col items-center justify-center">
              <Award className="w-10 h-10 text-slate-600 animate-bounce" />
              <p className="text-sm font-medium">Ready to fit temporal variables?</p>
              <p className="text-xxs text-slate-500 max-w-xs mx-auto">
                Select your parameters and click "Train Model" to visualize performance on historical constraints.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer / Educational guides */}
      <section id="documentation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <EducationalGuide />
      </section>
    </div>
  );
};

export default App;
