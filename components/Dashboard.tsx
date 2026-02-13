
import React, { useEffect, useState } from 'react';
import { ReceptionEntry, GrapeVariety } from '../types';
import { getSmartRecommendations } from '../geminiService';

interface DashboardProps {
  entries: ReceptionEntry[];
}

const Dashboard: React.FC<DashboardProps> = ({ entries }) => {
  const [recommendations, setRecommendations] = useState<string>('A carregar recomendações inteligentes...');
  
  const todayTotal = entries.reduce((acc, curr) => acc + curr.weightKg, 0);
  const avgBaume = entries.length > 0 
    ? (entries.reduce((acc, curr) => acc + curr.baumeDegree, 0) / entries.length).toFixed(1)
    : 0;

  useEffect(() => {
    const fetchRecs = async () => {
      const recs = await getSmartRecommendations(entries);
      setRecommendations(recs);
    };
    fetchRecs();
  }, [entries]);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-stone-50 border border-stone-100 p-4 rounded-2xl shadow-sm">
          <p className="text-stone-500 text-xs font-medium mb-1 uppercase">Total Hoje (Kg)</p>
          <p className="text-2xl font-bold text-[#722f37]">{todayTotal.toLocaleString()}</p>
        </div>
        <div className="bg-stone-50 border border-stone-100 p-4 rounded-2xl shadow-sm">
          <p className="text-stone-500 text-xs font-medium mb-1 uppercase">Grau Médio (°B)</p>
          <p className="text-2xl font-bold text-[#722f37]">{avgBaume}</p>
        </div>
      </div>

      {/* Variety Breakdown */}
      <div className="bg-white rounded-2xl p-4 border border-stone-100 shadow-sm">
        <h3 className="text-sm font-bold text-stone-800 mb-4 flex items-center gap-2">
          <i className="fa-solid fa-chart-pie text-[#722f37]"></i>
          Entradas por Casta
        </h3>
        <div className="space-y-3">
          {[GrapeVariety.CASTELAO, GrapeVariety.MOSCATEL, GrapeVariety.FERNAO_PIRES].map(v => {
            const vTotal = entries.filter(e => e.variety === v).reduce((acc, curr) => acc + curr.weightKg, 0);
            const percentage = todayTotal > 0 ? (vTotal / todayTotal) * 100 : 0;
            return (
              <div key={v}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-stone-700">{v}</span>
                  <span className="text-stone-500">{vTotal.toLocaleString()} kg</span>
                </div>
                <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#722f37] h-full transition-all duration-500" 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-[#fdf2f2] border border-[#f5d9d9] rounded-2xl p-4">
        <h3 className="text-sm font-bold text-[#722f37] mb-2 flex items-center gap-2">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
          Palmela AI Insight
        </h3>
        <p className="text-stone-700 text-xs leading-relaxed italic">
          "{recommendations}"
        </p>
      </div>

      {/* Recent Feed */}
      <div>
        <h3 className="text-sm font-bold text-stone-800 mb-3 uppercase tracking-wider">Receções Recentes</h3>
        <div className="space-y-3">
          {entries.slice(0, 3).map(entry => (
            <div key={entry.id} className="flex items-center gap-4 bg-white p-3 rounded-xl border border-stone-100 shadow-sm">
              <div className="w-10 h-10 bg-stone-100 rounded-lg flex items-center justify-center text-stone-500">
                <i className="fa-solid fa-truck-ramp-box"></i>
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-stone-800">{entry.growerName}</p>
                <p className="text-[10px] text-stone-500">{entry.variety} • {entry.weightKg}kg • {entry.baumeDegree}°B</p>
              </div>
              <div className="text-[10px] font-bold text-[#722f37] bg-[#722f37]/10 px-2 py-1 rounded">
                #{entry.id.slice(0, 4)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
