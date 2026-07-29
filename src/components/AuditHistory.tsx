import React from 'react';
import { X, History, Trash2, ChevronRight, CheckCircle2, AlertTriangle, FileText } from 'lucide-react';
import { AuditRecord } from '../types';

interface AuditHistoryProps {
  isOpen: boolean;
  records: AuditRecord[];
  onClose: () => void;
  onSelectRecord: (record: AuditRecord) => void;
  onClearHistory: () => void;
}

export const AuditHistory: React.FC<AuditHistoryProps> = ({
  isOpen,
  records,
  onClose,
  onSelectRecord,
  onClearHistory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-slate-800 rounded-xl text-cyan-400">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">Histórico de Conferências</h3>
              <p className="text-xs text-slate-400">Sessão atual em cache local</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Record List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {records.length === 0 ? (
            <div className="text-center py-16 text-slate-500">
              <History className="w-10 h-10 mx-auto mb-2 text-slate-700" />
              <p className="font-semibold text-slate-400">Nenhuma conferência salva</p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                Realize a leitura de um Manifesto de Carga para registrar os resultados aqui.
              </p>
            </div>
          ) : (
            records.map((record) => {
              const isApproved = record.status === 'APROVADO';

              return (
                <div
                  key={record.id}
                  onClick={() => {
                    onSelectRecord(record);
                    onClose();
                  }}
                  className="bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-xl p-4 cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono font-bold text-sm text-cyan-300">
                      {record.blNumber}
                    </span>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        isApproved
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'bg-red-950 text-red-300 border border-red-800'
                      }`}
                    >
                      {isApproved ? (
                        <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-400" />
                      ) : (
                        <AlertTriangle className="w-3 h-3 mr-1 text-red-400" />
                      )}
                      {record.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-400 flex items-center space-x-2 truncate mb-2">
                    <FileText className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="truncate">{record.fileName}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800/80 pt-2">
                    <span>{record.timestamp}</span>
                    <span className="text-slate-400 group-hover:text-cyan-400 font-semibold flex items-center">
                      <span>Ver Relatório</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {records.length > 0 && (
          <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-between items-center">
            <span className="text-xs text-slate-400">
              Total: <strong>{records.length}</strong> registros
            </span>
            <button
              onClick={onClearHistory}
              className="px-3 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-950/40 rounded-lg flex items-center space-x-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Limpar Histórico</span>
            </button>
          </div>
        )}

      </div>

    </div>
  );
};
