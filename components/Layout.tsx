
import React from 'react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setView }) => {
  const navItems = [
    { id: 'DASHBOARD', icon: 'fa-chart-line', label: 'Início' },
    { id: 'NEW_ENTRY', icon: 'fa-plus-circle', label: 'Nova Entrada' },
    { id: 'HISTORY', icon: 'fa-list-ul', label: 'Histórico' },
    { id: 'AI_ASSISTANT', icon: 'fa-robot', label: 'Smart Lab' },
  ];

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-white shadow-xl relative">
      {/* Header */}
      <header className="bg-[#722f37] text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#722f37]">
              <i className="fa-solid fa-wine-glass text-xl"></i>
            </div>
            <div>
              <h1 className="brand-font text-lg leading-tight">Adega de Palmela</h1>
              <p className="text-[10px] uppercase tracking-widest opacity-80">Receção de Uva</p>
            </div>
          </div>
          <button className="text-white/80 hover:text-white">
            <i className="fa-solid fa-bell"></i>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 overflow-y-auto p-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-stone-200 flex justify-around p-2 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as AppView)}
            className={`flex flex-col items-center p-2 rounded-xl transition-all duration-200 ${
              currentView === item.id 
                ? 'text-[#722f37] scale-110' 
                : 'text-stone-400 hover:text-stone-600'
            }`}
          >
            <i className={`fa-solid ${item.icon} text-xl`}></i>
            <span className="text-[10px] mt-1 font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
