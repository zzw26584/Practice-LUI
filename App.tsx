
import React, { useState } from 'react';
import { TRIALS } from './constants';
import { Product, AppState, SurveyResponse, TrialResult, TrialTask } from './types';
import ChatInterface from './components/ChatInterface';
import SurveyInterface from './components/SurveyInterface';
import InstructionScreen from './components/InstructionScreen';

const App: React.FC = () => {
  // 直接进入引导页面状态，不再显示 StartScreen
  const [appState, setAppState] = useState<AppState>(AppState.INSTRUCTION);
  
  // 直接加载 TRIALS (目前仅包含任务 ID 2)
  const [shuffledTrials] = useState<TrialTask[]>(TRIALS);
  
  const [currentTrialIndex, setCurrentTrialIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // 计时与追踪
  const [trialStartTime, setTrialStartTime] = useState<number>(0);
  const [trialEndTime, setTrialEndTime] = useState<number>(0);
  const [interactionCount, setInteractionCount] = useState<number>(0);
  
  const [results, setResults] = useState<TrialResult[]>([]);

  // 获取当前序列中的任务
  const currentTask = shuffledTrials[currentTrialIndex];

  const handleBeginFirstTask = () => {
    setAppState(AppState.CHAT);
  };

  const captureFirstMessageTime = () => {
    setTrialStartTime(Date.now());
  };

  const handleProductSelect = (product: Product, count: number) => {
    setTrialEndTime(Date.now());
    setInteractionCount(count);
    setSelectedProduct(product);
    setAppState(AppState.SURVEY);
  };

  const handleSurveyComplete = (survey: SurveyResponse) => {
    const duration = (trialEndTime - trialStartTime) / 1000;
    
    const result: TrialResult = {
      trialId: currentTask.id,
      conditionN: currentTask.objectCount,
      conditionD: currentTask.dimensionCount,
      startTime: trialStartTime,
      endTime: trialEndTime,
      durationSeconds: duration,
      interactionCount: interactionCount,
      selectedProductId: selectedProduct!.id,
      survey
    };

    const newResults = [...results, result];
    setResults(newResults);

    // 检查是否还有下一个任务（虽然当前只有一个任务，但保留逻辑以防万一）
    if (currentTrialIndex < shuffledTrials.length - 1) {
      setCurrentTrialIndex(prev => prev + 1);
      setAppState(AppState.CHAT);
      setSelectedProduct(null);
      setTrialStartTime(0);
      setTrialEndTime(0);
    } else {
      setAppState(AppState.FINISHED);
      // 注意：此处已移除 exportResults 调用
    }
  };

  const progress = shuffledTrials.length > 0 ? ((currentTrialIndex) / shuffledTrials.length) * 100 : 0;

  if (appState === AppState.INSTRUCTION) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-indigo-100">
        <InstructionScreen onConfirm={handleBeginFirstTask} />
      </div>
    );
  }

  if (appState === AppState.FINISHED) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-white p-12 rounded-3xl shadow-2xl text-center max-w-xl border border-gray-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">实验已完成！</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">
            感谢您的参与，您的选择已被记录。
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg"
          >
            重新开始
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7fa]">
      <div className="w-full h-1.5 bg-gray-200">
        <div 
          className="h-full bg-blue-600 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="w-full h-[85vh] max-w-5xl">
          {appState === AppState.CHAT && currentTask ? (
            <ChatInterface 
              task={currentTask} 
              trialNumber={currentTrialIndex + 1}
              totalTrials={shuffledTrials.length}
              onFirstMessage={captureFirstMessageTime}
              onFinalSelection={handleProductSelect} 
            />
          ) : (
            selectedProduct && (
              <div className="h-full overflow-y-auto custom-scrollbar">
                <SurveyInterface 
                  product={selectedProduct} 
                  onComplete={handleSurveyComplete} 
                />
              </div>
            )
          )}
        </div>
      </main>

      <footer className="py-4 px-8 flex justify-between items-center bg-white border-t border-gray-100 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Live Experiment</span>
          </div>
        </div>
        <div className="text-xs text-gray-400 font-medium">
          Task ID: {currentTask?.id}
        </div>
      </footer>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #888; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #555; }
      `}</style>
    </div>
  );
};

export default App;
