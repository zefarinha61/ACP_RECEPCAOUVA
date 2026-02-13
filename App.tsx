
import React, { useState, useEffect } from 'react';
import { AppView, ReceptionEntry, GrapeVariety } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import NewEntryForm from './components/NewEntryForm';

// Mock Initial Data
const INITIAL_ENTRIES: ReceptionEntry[] = [
  {
    id: 'G-7822',
    growerName: 'António Maria Palmela',
    growerId: 'P-1022',
    variety: GrapeVariety.CASTELAO,
    weightKg: 2450,
    baumeDegree: 13.5,
    phValue: 3.2,
    status: 'PROCESSADO',
    timestamp: new Date(Date.now() - 3600000)
  },
  {
    id: 'G-7823',
    growerName: 'Quinta do Alcube',
    growerId: 'P-5044',
    variety: GrapeVariety.MOSCATEL,
    weightKg: 1200,
    baumeDegree: 14.8,
    phValue: 3.4,
    status: 'PROCESSADO',
    timestamp: new Date(Date.now() - 7200000)
  }
];

const App: React.FC = () => {
  const [currentView, setView] = useState<AppView>('DASHBOARD');
  const [entries, setEntries] = useState<ReceptionEntry[]>(INITIAL_ENTRIES);

  const handleAddEntry = (entry: ReceptionEntry) => {
    setEntries([entry, ...entries]);
    setView('DASHBOARD');
    // In a real app, toast notification here
  };

  return (
    <Layout currentView={currentView} setView={setView}>
      {currentView === 'DASHBOARD' && <Dashboard entries={entries} />}
      
      {currentView === 'NEW_ENTRY' && <NewEntryForm onAdd={handleAddEntry} />}
      
      {currentView === 'HISTORY' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-stone-800 mb-4">Arquivo de Receção</h2>
          {entries.map(entry => (
            <div key={entry.id} className="bg-white p-4 rounded-2xl border border-stone-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 bg-stone-50 text-[10px] font-bold text-stone-400 border-bl border-stone-100">
                {entry.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
              </div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-stone-800 text-sm">{entry.growerName}</h3>
                  <p className="text-[10px] text-stone-500 uppercase">Sócio #{entry.growerId}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-[#722f37]">{entry.weightKg.toLocaleString()} <span className="text-[10px] font-normal">kg</span></p>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <span className="text-[10px] bg-stone-100 px-2 py-1 rounded-md font-semibold text-stone-600">{entry.variety}</span>
                <span className="text-[10px] bg-[#722f37]/10 px-2 py-1 rounded-md font-semibold text-[#722f37]">{entry.baumeDegree}° Baumé</span>
              </div>
              {entry.aiAnalysis && (
                <div className="mt-3 p-2 bg-stone-50 rounded-lg text-[10px] text-stone-500 border-l-2 border-[#722f37]">
                  <i className="fa-solid fa-microchip mr-1"></i>
                  {entry.aiAnalysis.substring(0, 100)}...
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {currentView === 'AI_ASSISTANT' && (
        <div className="flex flex-col items-center justify-center h-[70vh] text-center px-6">
          <div className="w-20 h-20 bg-[#722f37]/10 rounded-full flex items-center justify-center text-[#722f37] mb-6 animate-pulse">
            <i className="fa-solid fa-robot text-4xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-stone-800 mb-2">Smart Lab Assistente</h2>
          <p className="text-stone-500 text-sm mb-6">Utilize o microfone para registar dados por voz ou pergunte sobre o estado das castas no mercado.</p>
          <div className="grid grid-cols-1 gap-3 w-full">
            <button className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-sm hover:border-[#722f37] transition-all">
              <i className="fa-solid fa-microphone text-[#722f37]"></i>
              <span className="text-sm font-semibold text-stone-700">"Registar 1500kg de Castelão"</span>
            </button>
            <button className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-sm hover:border-[#722f37] transition-all">
              <i className="fa-solid fa-magnifying-glass-chart text-[#722f37]"></i>
              <span className="text-sm font-semibold text-stone-700">Previsão de maturação regional</span>
            </button>
          </div>
          <p className="mt-12 text-[10px] text-stone-400 uppercase tracking-widest">Powered by Gemini Pro Vision</p>
        </div>
      )}
    </Layout>
  );
};

export default App;
