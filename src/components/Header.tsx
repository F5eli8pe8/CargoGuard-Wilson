import React from 'react';
import { ShieldCheck, Anchor, Cpu, History, RefreshCw } from 'lucide-react';

interface HeaderProps {
  historyCount: number;
  onOpenHistory: () => void;
  onReset: () => void;
  hasActiveResult: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  historyCount,
  onOpenHistory,
  onReset,
  hasActiveResult,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={onReset}>
            <div className="relative bg-gradient-to-br from-cyan-500 to-blue-700 p-2.5 rounded-xl shadow-md flex items-center justify-center text-white ring-2 ring-cyan-400/30">
              <Anchor className="w-6 h-6 text-cyan-100" />
              <Cpu className="w-3.5 h-3.5 text-white absolute -bottom-0.5 -right-0.5 bg-blue-900 rounded-full p-0.5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center">
                  CargoGuard <span className="text-cyan-400 ml-1">AI</span>
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-cyan-950 text-cyan-300 border border-cyan-800">
                  <ShieldCheck className="w-3 h-3 mr-1 text-cyan-400" /> V1.0
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 font-medium">
                Conferência Inteligente de Manifestos de Carga (BL)
              </p>
            </div>
          </div>

          {/* Right Controls / Badges */}
          <div className="flex items-center space-x-2 sm:space-x-3 self-end md:self-auto">
            {/* Real Webhook Connected Indicator */}
            <div className="hidden sm:flex items-center space-x-2 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-emerald-400 font-medium">Webhook Ativo</span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-400 truncate max-w-[120px]">make.com</span>
            </div>

            {hasActiveResult && (
              <button
                onClick={onReset}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium border border-slate-700 transition-colors"
                title="Nova Conferência"
              >
                <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                <span>Nova Consulta</span>
              </button>
            )}

            <button
              onClick={onOpenHistory}
              className="relative flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium border border-slate-700 transition-colors"
              title="Histórico de Consultas"
            >
              <History className="w-3.5 h-3.5 text-cyan-400" />
              <span>Histórico</span>
              {historyCount > 0 && (
                <span className="ml-1 bg-cyan-500 text-slate-950 font-bold px-1.5 py-0.2 rounded-full text-[10px]">
                  {historyCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
