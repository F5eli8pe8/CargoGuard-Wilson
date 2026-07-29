import React, { useState } from 'react';
import { 
  X, 
  AlertTriangle, 
  HelpCircle, 
  CheckCircle2, 
  ShieldAlert, 
  FileText, 
  Copy, 
  Check, 
  PackageCheck,
  Scale,
  Container,
  Boxes
} from 'lucide-react';
import { ItemManifesto } from '../types';

interface DivergenceModalProps {
  item: ItemManifesto | null;
  blNumber: string;
  onClose: () => void;
}

export const DivergenceModal: React.FC<DivergenceModalProps> = ({
  item,
  blNumber,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!item) return null;

  const isQtdDiff = item.quantidade_manifesto !== item.quantidade_base;
  const isPesoDiff = item.peso_manifesto !== item.peso_base;
  const isContDiff = item.conteiner_manifesto !== item.conteiner_base;

  const qtdDelta = item.quantidade_manifesto - item.quantidade_base;
  const pesoDelta = item.peso_manifesto - item.peso_base;

  // Determine divergence summary text
  const getDiscrepancyTypeTitle = () => {
    if (item.status === 'NÃO CADASTRADO') {
      return 'Item Ausente na Base de Dados do Sistema';
    }
    const diffs: string[] = [];
    if (isQtdDiff) diffs.push('Quantidade');
    if (isPesoDiff) diffs.push('Peso Bruto');
    if (isContDiff) diffs.push('Identificação de Contêiner');

    return diffs.length > 0
      ? `Divergência de ${diffs.join(' e ')}`
      : 'Dados em Conformidade';
  };

  const handleCopySummary = () => {
    const text = `OCORRÊNCIA DE CONFERÊNCIA CARGOGUARD AI
BL: ${blNumber}
Item #${item.item_nr}: ${item.descricao}
Status: ${item.status}
Quantidade Manifesto: ${item.quantidade_manifesto} | Base: ${item.quantidade_base} (Diff: ${qtdDelta})
Peso Manifesto: ${item.peso_manifesto} kg | Base: ${item.peso_base} kg (Diff: ${pesoDelta} kg)
Contêiner Manifesto: ${item.conteiner_manifesto} | Base: ${item.conteiner_base}
Recomendação: Verifique o documento original antes de concluir a conferência.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div
          className={`p-5 border-b flex items-center justify-between ${
            item.status === 'DIVERGÊNCIA'
              ? 'bg-red-950/40 border-red-900/60'
              : item.status === 'NÃO CADASTRADO'
              ? 'bg-amber-950/40 border-amber-900/60'
              : 'bg-emerald-950/40 border-emerald-900/60'
          }`}
        >
          <div className="flex items-center space-x-3">
            <div
              className={`p-2.5 rounded-xl ${
                item.status === 'DIVERGÊNCIA'
                  ? 'bg-red-500 text-white'
                  : item.status === 'NÃO CADASTRADO'
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-emerald-500 text-slate-950'
              }`}
            >
              {item.status === 'DIVERGÊNCIA' ? (
                <AlertTriangle className="w-6 h-6" />
              ) : item.status === 'NÃO CADASTRADO' ? (
                <HelpCircle className="w-6 h-6" />
              ) : (
                <CheckCircle2 className="w-6 h-6" />
              )}
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <span className="font-mono text-xs font-bold text-slate-400">
                  BL: {blNumber} • Item #{item.item_nr}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                    item.status === 'DIVERGÊNCIA'
                      ? 'bg-red-900 text-red-200 border border-red-700'
                      : item.status === 'NÃO CADASTRADO'
                      ? 'bg-amber-900 text-amber-200 border border-amber-700'
                      : 'bg-emerald-900 text-emerald-200 border border-emerald-700'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">
                {getDiscrepancyTypeTitle()}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Description Box */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1">
              Descrição da Carga no Manifesto
            </label>
            <p className="text-sm font-semibold text-white">
              {item.descricao}
            </p>
          </div>

          {/* Comparison Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Quantidade Card */}
            <div
              className={`p-4 rounded-xl border ${
                isQtdDiff
                  ? 'bg-red-950/30 border-red-800/80 text-red-100'
                  : 'bg-slate-950 border-slate-800 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold flex items-center">
                  <Boxes className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Quantidade
                </span>
                {isQtdDiff && (
                  <span className="text-[10px] font-mono font-bold bg-red-900 text-red-200 px-1.5 py-0.2 rounded">
                    Divergente
                  </span>
                )}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Manifesto:</span>
                  <strong className="font-mono text-white">{item.quantidade_manifesto}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Sistema:</span>
                  <strong className="font-mono text-slate-300">{item.quantidade_base}</strong>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex justify-between font-mono font-bold text-xs">
                  <span>Diferença:</span>
                  <span className={qtdDelta !== 0 ? 'text-red-400' : 'text-emerald-400'}>
                    {qtdDelta > 0 ? `+${qtdDelta}` : qtdDelta} un.
                  </span>
                </div>
              </div>
            </div>

            {/* Peso Card */}
            <div
              className={`p-4 rounded-xl border ${
                isPesoDiff
                  ? 'bg-red-950/30 border-red-800/80 text-red-100'
                  : 'bg-slate-950 border-slate-800 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold flex items-center">
                  <Scale className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Peso Bruto
                </span>
                {isPesoDiff && (
                  <span className="text-[10px] font-mono font-bold bg-red-900 text-red-200 px-1.5 py-0.2 rounded">
                    Divergente
                  </span>
                )}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Manifesto:</span>
                  <strong className="font-mono text-white">{item.peso_manifesto} kg</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Sistema:</span>
                  <strong className="font-mono text-slate-300">{item.peso_base} kg</strong>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex justify-between font-mono font-bold text-xs">
                  <span>Diferença:</span>
                  <span className={pesoDelta !== 0 ? 'text-red-400' : 'text-emerald-400'}>
                    {pesoDelta > 0 ? `+${pesoDelta}` : pesoDelta} kg
                  </span>
                </div>
              </div>
            </div>

            {/* Contêiner Card */}
            <div
              className={`p-4 rounded-xl border ${
                isContDiff
                  ? 'bg-red-950/30 border-red-800/80 text-red-100'
                  : 'bg-slate-950 border-slate-800 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold flex items-center">
                  <Container className="w-3.5 h-3.5 mr-1 text-cyan-400" /> Contêiner
                </span>
                {isContDiff && (
                  <span className="text-[10px] font-mono font-bold bg-red-900 text-red-200 px-1.5 py-0.2 rounded">
                    Incompatível
                  </span>
                )}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Manifesto:</span>
                  <strong className="font-mono text-white truncate max-w-[90px]" title={item.conteiner_manifesto}>
                    {item.conteiner_manifesto || 'N/A'}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Base Sistema:</span>
                  <strong className="font-mono text-slate-300 truncate max-w-[90px]" title={item.conteiner_base}>
                    {item.conteiner_base || 'N/A'}
                  </strong>
                </div>

                <div className="pt-2 border-t border-slate-800/80 text-center font-mono font-bold text-[11px]">
                  {isContDiff ? (
                    <span className="text-red-400">Lacres/IDs não coincidem</span>
                  ) : (
                    <span className="text-emerald-400">Identificação OK</span>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* MANDATORY Recommendation Box explicitly required by prompt */}
          <div className="bg-amber-950/40 border border-amber-800/80 rounded-2xl p-5 text-amber-200 text-xs sm:text-sm leading-relaxed shadow-lg flex items-start space-x-3.5">
            <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-extrabold uppercase tracking-wide text-amber-300 mb-1 text-xs">
                Recomendação de Segurança Operacional:
              </h4>
              <p className="font-semibold text-white">
                "Verifique o documento original antes de concluir a conferência."
              </p>
              <p className="text-xs text-amber-300/80 mt-1">
                A IA atua como ferramenta de triagem acelerada. Em caso de divergências de quantidade, peso ou contêiner, consulte a via física ou escaneamento direto do lacre original.
              </p>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={handleCopySummary}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
            <span>{copied ? 'Copiado!' : 'Copiar Ocorrência'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs transition-colors"
          >
            Entendido / Fechar
          </button>
        </div>

      </div>

    </div>
  );
};
