import React, { useEffect, useState } from 'react';
import { FileCheck, Cpu, Database, FileSpreadsheet, Loader2, CheckCircle2 } from 'lucide-react';

interface ProgressTrackerProps {
  blNumber: string;
  fileName: string;
}

interface StepInfo {
  id: number;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({
  blNumber,
  fileName,
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);

  const steps: StepInfo[] = [
    {
      id: 1,
      label: 'Documento recebido',
      sublabel: 'Validação e upload do PDF do manifesto',
      icon: <FileCheck className="w-5 h-5" />,
    },
    {
      id: 2,
      label: 'Extraindo dados com IA',
      sublabel: 'Processamento de OCR e reconhecimento de itens',
      icon: <Cpu className="w-5 h-5" />,
    },
    {
      id: 3,
      label: 'Comparando com a base de referência',
      sublabel: 'Cruzamento com registros do sistema marítimo/portuário',
      icon: <Database className="w-5 h-5" />,
    },
    {
      id: 4,
      label: 'Gerando relatório',
      sublabel: 'Compilação visual de conformidade e divergências',
      icon: <FileSpreadsheet className="w-5 h-5" />,
    },
  ];

  // Timer counter
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Animate stages smoothly over 20-25 seconds window
  useEffect(() => {
    if (elapsedSeconds < 3) {
      setCurrentStepIndex(0);
    } else if (elapsedSeconds < 9) {
      setCurrentStepIndex(1);
    } else if (elapsedSeconds < 17) {
      setCurrentStepIndex(2);
    } else {
      setCurrentStepIndex(3);
    }
  }, [elapsedSeconds]);

  // Calculate simulated percentage for smooth visual bar (caps at 95% while waiting)
  const progressPercent = Math.min(95, Math.floor((elapsedSeconds / 22) * 100));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-2xl my-8">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 mb-8 border-b border-slate-800 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-semibold text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded-md border border-cyan-800 mb-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
            <span>Processando em Cadeia de IA (Webhook Ao Vivo)</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Conferindo Manifesto <span className="font-mono text-cyan-300">{blNumber}</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Arquivo: <span className="text-slate-300 font-mono">{fileName}</span>
          </p>
        </div>

        {/* Elapsed Timer Counter */}
        <div className="bg-slate-950 border border-slate-800 px-4 py-3 rounded-xl flex items-center space-x-3 shrink-0">
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tempo Decorrido</div>
            <div className="text-xl font-mono font-bold text-cyan-400">
              {elapsedSeconds < 10 ? `0${elapsedSeconds}` : elapsedSeconds}s
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400">
            <Loader2 className="w-4 h-4 animate-spin" />
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2">
          <span>Progresso Estimado</span>
          <span className="font-mono text-cyan-400">{progressPercent}%</span>
        </div>
        <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-full transition-all duration-500 shadow-lg shadow-cyan-500/50 relative overflow-hidden"
            style={{ width: `${progressPercent}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse" />
          </div>
        </div>
        <p className="text-[11px] text-slate-500 mt-2 text-center">
          O processamento pode levar de 10 a 30 segundos devido à leitura OCR profunda e cruzamento de registros.
        </p>
      </div>

      {/* Visual Steps List */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {steps.map((step, index) => {
          const isDone = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;

          return (
            <div
              key={step.id}
              className={`p-4 rounded-xl border transition-all ${
                isCurrent
                  ? 'bg-cyan-950/40 border-cyan-500 shadow-lg ring-1 ring-cyan-500/30'
                  : isDone
                  ? 'bg-slate-950/80 border-slate-700/80'
                  : 'bg-slate-950/30 border-slate-800/60 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    isCurrent
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                      : isDone
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : isCurrent ? (
                    <div className="animate-spin text-slate-950">
                      <Loader2 className="w-5 h-5" />
                    </div>
                  ) : (
                    step.icon
                  )}
                </div>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                    isCurrent
                      ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/40'
                      : isDone
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  Etapa {step.id}/4
                </span>
              </div>

              <h4 className={`text-sm font-bold ${isCurrent ? 'text-cyan-300' : isDone ? 'text-white' : 'text-slate-400'}`}>
                {step.label}
              </h4>
              <p className="text-xs text-slate-400 mt-1 leading-snug">
                {step.sublabel}
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
};
