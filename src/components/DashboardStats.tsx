import React from 'react';
import { CheckCircle2, AlertTriangle, HelpCircle, Layers, FileCheck2, Printer, Download, ArrowLeft } from 'lucide-react';
import { WebhookResponse } from '../types';
import { exportAuditToPrint } from '../utils/pdfExport';

interface DashboardStatsProps {
  data: WebhookResponse;
  fileName: string;
  onReset: () => void;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  data,
  fileName,
  onReset,
}) => {
  const totalItems = data.itens.length;
  const okItems = data.itens.filter((item) => item.status === 'OK').length;
  const divergentItems = data.itens.filter((item) => item.status === 'DIVERGÊNCIA').length;
  const unregisteredItems = data.itens.filter((item) => item.status === 'NÃO CADASTRADO').length;

  const isApproved = divergentItems === 0 && unregisteredItems === 0;

  const handleDownloadJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `Auditoria_${data.bl}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      
      {/* Overall Status Top Banner */}
      <div
        className={`p-6 sm:p-8 rounded-2xl border shadow-xl transition-all ${
          isApproved
            ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100 ring-1 ring-emerald-500/30'
            : 'bg-red-950/40 border-red-500/50 text-red-100 ring-1 ring-red-500/30'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div
              className={`p-3.5 rounded-2xl shrink-0 ${
                isApproved ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-900/50' : 'bg-red-500 text-white shadow-lg shadow-red-900/50'
              }`}
            >
              {isApproved ? (
                <CheckCircle2 className="w-8 h-8" />
              ) : (
                <AlertTriangle className="w-8 h-8" />
              )}
            </div>

            <div>
              <div className="flex items-center space-x-3 flex-wrap">
                <span
                  className={`px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold tracking-wide uppercase border ${
                    isApproved
                      ? 'bg-emerald-900/80 text-emerald-200 border-emerald-600'
                      : 'bg-red-900/80 text-red-200 border-red-600'
                  }`}
                >
                  {isApproved ? '🟢 CONFERÊNCIA APROVADA' : '🔴 DIVERGÊNCIAS ENCONTRADAS'}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  BL: <strong className="text-white">{data.bl}</strong>
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white mt-2">
                {isApproved
                  ? 'Manifesto em Conformidade com a Base de Referência'
                  : 'Foram identificadas inconsistências no manifesto'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                {isApproved
                  ? 'Todos os itens conferidos possuem quantidades, pesos e contêineres idênticos aos registros cadastrados no sistema.'
                  : `Atenção: ${divergentItems} item(ns) possuem valores divergentes e ${unregisteredItems} item(ns) não constam no cadastro.`}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2.5 self-start lg:self-center shrink-0">
            <button
              onClick={() => exportAuditToPrint(data, fileName)}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700 shadow-md flex items-center space-x-2 transition-all"
              title="Imprimir ou salvar como PDF"
            >
              <Printer className="w-4 h-4 text-cyan-400" />
              <span>Imprimir / PDF</span>
            </button>

            <button
              onClick={handleDownloadJSON}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold border border-slate-700 shadow-md flex items-center space-x-2 transition-all"
              title="Baixar dados em JSON"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              <span>JSON</span>
            </button>

            <button
              onClick={onReset}
              className="px-3.5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 rounded-xl text-xs font-bold shadow-md flex items-center space-x-2 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Nova Consulta</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Dynamic Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Total Items */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total de Itens</span>
            <div className="p-2 bg-slate-800 rounded-xl text-cyan-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{totalItems}</div>
          <div className="text-[11px] text-slate-500 mt-1">Analisados no manifesto</div>
        </div>

        {/* OK Items */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between text-emerald-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Itens OK</span>
            <div className="p-2 bg-emerald-950/80 rounded-xl text-emerald-400 border border-emerald-800">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono">{okItems}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            {totalItems > 0 ? Math.round((okItems / totalItems) * 100) : 0}% de conformidade
          </div>
        </div>

        {/* Divergences */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between text-red-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Divergências</span>
            <div className="p-2 bg-red-950/80 rounded-xl text-red-400 border border-red-800">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-red-400 font-mono">{divergentItems}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            Requerem conferência física
          </div>
        </div>

        {/* Unregistered */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden group">
          <div className="flex items-center justify-between text-amber-400 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Não Cadastrados</span>
            <div className="p-2 bg-amber-950/80 rounded-xl text-amber-400 border border-amber-800">
              <HelpCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-amber-400 font-mono">{unregisteredItems}</div>
          <div className="text-[11px] text-slate-400 mt-1">
            Ausentes na base do sistema
          </div>
        </div>

      </div>

    </div>
  );
};
