
import React, { useState, useRef } from 'react';
import { GrapeVariety, ReceptionEntry } from '../types';
import { analyzeGrapeQuality } from '../geminiService';

interface NewEntryFormProps {
  onAdd: (entry: ReceptionEntry) => void;
}

const NewEntryForm: React.FC<NewEntryFormProps> = ({ onAdd }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [aiOpinion, setAiOpinion] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    growerName: '',
    growerId: '',
    variety: GrapeVariety.CASTELAO,
    weightKg: '',
    baumeDegree: '',
    phValue: '3.3'
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setImage(base64);
        setLoading(true);
        const analysis = await analyzeGrapeQuality(base64.split(',')[1], formData.variety);
        setAiOpinion(analysis || "Análise indisponível.");
        setLoading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: ReceptionEntry = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      growerName: formData.growerName,
      growerId: formData.growerId,
      variety: formData.variety,
      weightKg: Number(formData.weightKg),
      baumeDegree: Number(formData.baumeDegree),
      phValue: Number(formData.phValue),
      status: 'PROCESSADO',
      timestamp: new Date(),
      imageUrl: image || undefined,
      aiAnalysis: aiOpinion || undefined
    };
    onAdd(newEntry);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-stone-800">Nova Guia de Entrada</h2>
        <span className="text-xs font-bold text-[#722f37] bg-[#722f37]/10 px-3 py-1 rounded-full">Passo {step}/3</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {step === 1 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Nome do Sócio / Fornecedor</label>
              <input
                required
                type="text"
                placeholder="Ex: João Silva"
                className="w-full bg-stone-50 border border-stone-200 p-3 rounded-xl"
                value={formData.growerName}
                onChange={e => setFormData({...formData, growerName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Nº do Cartão Sócio</label>
              <input
                required
                type="text"
                placeholder="Ex: P-4022"
                className="w-full bg-stone-50 border border-stone-200 p-3 rounded-xl"
                value={formData.growerId}
                onChange={e => setFormData({...formData, growerId: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Casta</label>
              <select
                className="w-full bg-stone-50 border border-stone-200 p-3 rounded-xl"
                value={formData.variety}
                onChange={e => setFormData({...formData, variety: e.target.value as GrapeVariety})}
              >
                {Object.values(GrapeVariety).map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <button 
              type="button" 
              onClick={() => setStep(2)}
              className="w-full bg-[#722f37] text-white p-4 rounded-xl font-bold shadow-lg"
            >
              Próximo: Dados da Pesagem
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Peso Bruto (Kg)</label>
              <div className="relative">
                <input
                  required
                  type="number"
                  placeholder="0.00"
                  className="w-full bg-stone-50 border border-stone-200 p-3 rounded-xl pl-10"
                  value={formData.weightKg}
                  onChange={e => setFormData({...formData, weightKg: e.target.value})}
                />
                <i className="fa-solid fa-weight-hanging absolute left-3 top-4 text-stone-400"></i>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Grau Probável (°Baumé)</label>
              <div className="relative">
                <input
                  required
                  type="number"
                  step="0.1"
                  placeholder="12.5"
                  className="w-full bg-stone-50 border border-stone-200 p-3 rounded-xl pl-10"
                  value={formData.baumeDegree}
                  onChange={e => setFormData({...formData, baumeDegree: e.target.value})}
                />
                <i className="fa-solid fa-droplet absolute left-3 top-4 text-stone-400"></i>
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                type="button" 
                onClick={() => setStep(1)}
                className="flex-1 bg-stone-100 text-stone-600 p-4 rounded-xl font-bold"
              >
                Voltar
              </button>
              <button 
                type="button" 
                onClick={() => setStep(3)}
                className="flex-2 bg-[#722f37] text-white p-4 rounded-xl font-bold shadow-lg"
              >
                Análise Visual (AI)
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="border-2 border-dashed border-stone-200 rounded-2xl p-6 text-center bg-stone-50">
              {image ? (
                <div className="relative">
                  <img src={image} className="w-full h-48 object-cover rounded-xl shadow-md" alt="Preview" />
                  <button 
                    onClick={() => setImage(null)}
                    className="absolute top-2 right-2 bg-red-500 text-white w-8 h-8 rounded-full shadow-lg"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              ) : (
                <div onClick={() => fileInputRef.current?.click()} className="cursor-pointer">
                  <i className="fa-solid fa-camera text-4xl text-stone-300 mb-2"></i>
                  <p className="text-sm text-stone-500 font-medium">Fotografar carga para análise de qualidade</p>
                  <p className="text-[10px] text-stone-400 mt-1 uppercase tracking-tighter">Opcional mas recomendado</p>
                </div>
              )}
              <input type="file" accept="image/*" capture="environment" className="hidden" ref={fileInputRef} onChange={handleCapture} />
            </div>

            {loading && (
              <div className="flex items-center justify-center gap-2 p-4 bg-stone-50 rounded-xl">
                <div className="w-4 h-4 border-2 border-[#722f37] border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs font-bold text-stone-600">Palmela AI está a analisar...</span>
              </div>
            )}

            {aiOpinion && !loading && (
              <div className="bg-[#f0f9ff] border border-[#bae6fd] p-4 rounded-xl">
                <h4 className="text-[10px] font-bold text-[#0369a1] uppercase mb-1">Parecer da Inteligência Artificial</h4>
                <p className="text-xs text-stone-700 leading-relaxed italic">"{aiOpinion}"</p>
              </div>
            )}

            <div className="flex gap-4">
              <button 
                type="button" 
                onClick={() => setStep(2)}
                className="flex-1 bg-stone-100 text-stone-600 p-4 rounded-xl font-bold"
              >
                Voltar
              </button>
              <button 
                type="submit" 
                className="flex-2 bg-[#722f37] text-white p-4 rounded-xl font-bold shadow-lg"
              >
                Confirmar Receção
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default NewEntryForm;
