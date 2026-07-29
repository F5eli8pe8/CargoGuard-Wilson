import React from 'react';
import { AlertOctagon, RefreshCw, ServerOff, WifiOff, FileCode } from 'lucide-react';

interface ErrorAlertProps {
  blNumber: string;
  errorMessage: string;
  onRetry: () => void;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({
  blNumber,
  errorMessage,
  onRetry,
}) => {
  return (
    <div className="bg-red-950/40 border border-red-500/60 rounded-2xl p-6 sm:p-8 shadow-2xl text-red-100 my-8">
      <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-5">
        
        <div className="p-3.5 bg-red-500 text-white rounded-2xl shrink-0 shadow-lg shadow-red-900">
          <AlertOctagon className="w-8 h-8" />
        </div>

        <div className="flex-1">
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-md bg-red-900/80 text-red-200 border border-red-700 text-xs font-bold uppercase mb-1">
            <ServerOff className="w-3.5 h-3.5" />
            <span>Falha de Integração no Webhook</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Não foi possível concluir a conferência do BL <span className="font-mono text-red-300">{blNumber}</span>
          </h3>

          <p className="text-xs sm:text-sm text-red-200 mt-2 leading-relaxed">
            A requisição ao webhook externo de inteligência artificial não retornou uma resposta válida.
          </p>

          {/* Technical Error Details Box */}
          <div className="mt-4 p-4 bg-slate-950/90 border border-red-900/80 rounded-xl font-mono text-xs text-red-300 space-y-1 overflow-x-auto">
            <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
              Detalhes Técnicos da Falha:
            </div>
            <div>{errorMessage || 'Erro inesperado durante a chamada HTTP multipart/form-data.'}</div>
            <div className="text-[11px] text-slate-500 mt-1">
              URL Alvo: https://hook.us2.make.com/wb2qmqorc6ydlamatalhrn46pjapjpnm
            </div>
          </div>

          {/* Troubleshooting tips */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
            <div className="flex items-start space-x-2 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
              <WifiOff className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Verifique sua conexão de internet e instabilidade de rede.</span>
            </div>
            <div className="flex items-start space-x-2 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
              <ServerOff className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>O serviço Make.com pode estar processando requisições com alta latência.</span>
            </div>
            <div className="flex items-start space-x-2 bg-slate-900/80 p-3 rounded-lg border border-slate-800">
              <FileCode className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>Confirme se o arquivo PDF do manifesto está íntegro e não protegido por senha.</span>
            </div>
          </div>

          {/* Retry Button */}
          <div className="mt-6 flex items-center space-x-3">
            <button
              onClick={onRetry}
              className="px-5 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl text-xs sm:text-sm shadow-lg flex items-center space-x-2 transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Tentar Novamente a Conferência</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
