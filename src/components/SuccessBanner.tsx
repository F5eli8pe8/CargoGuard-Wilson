import React from 'react';
import { CheckCircle2, ShieldCheck, FileCheck, ArrowRight } from 'lucide-react';

interface SuccessBannerProps {
  blNumber: string;
  totalItems: number;
}

export const SuccessBanner: React.FC<SuccessBannerProps> = ({
  blNumber,
  totalItems,
}) => {
  return (
    <div className="bg-emerald-950/40 border border-emerald-500/60 rounded-2xl p-6 sm:p-8 shadow-xl text-emerald-100 relative overflow-hidden my-6">
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-5">
        <div className="p-4 bg-emerald-500 text-slate-950 rounded-2xl shrink-0 shadow-lg shadow-emerald-950">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="flex-1">
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-md bg-emerald-900/80 text-emerald-200 border border-emerald-700 text-xs font-bold uppercase mb-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            <span>Sem Divergências Encontradas</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
            🟢 Tudo certo! Os dados identificados no manifesto estão de acordo com a base de referência.
          </h3>

          <p className="text-xs sm:text-sm text-emerald-200/90 mt-1 max-w-3xl leading-relaxed">
            Manifesto <strong className="font-mono text-white">{blNumber}</strong> liberado para prosseguimento no fluxo operacional. Todos os {totalItems} itens analisados correspondem exatamente a quantidade, peso e número de contêiner.
          </p>

          <div className="mt-4 pt-3 border-t border-emerald-800/60 flex items-center space-x-6 text-xs text-emerald-300">
            <div className="flex items-center space-x-1.5">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              <span>Itens Analisados: <strong className="text-white font-mono">{totalItems}</strong></span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span>Conformes: <strong className="text-white font-mono">{totalItems} (100%)</strong></span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span>Divergências: <strong className="text-emerald-400 font-mono">0</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
