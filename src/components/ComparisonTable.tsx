import React, { useState, useMemo } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  HelpCircle, 
  Search, 
  ChevronRight, 
  Filter, 
  ArrowUpDown,
  FileSpreadsheet
} from 'lucide-react';
import { ItemManifesto, FilterOption } from '../types';

interface ComparisonTableProps {
  items: ItemManifesto[];
  onSelectItem: (item: ItemManifesto) => void;
}

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  items,
  onSelectItem,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filter, setFilter] = useState<FilterOption>('ALL');

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Filter by status tab
      if (filter === 'DIVERGÊNCIA' && item.status !== 'DIVERGÊNCIA') return false;
      if (filter === 'NÃO CADASTRADO' && item.status !== 'NÃO CADASTRADO') return false;
      if (filter === 'OK' && item.status !== 'OK') return false;

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchDesc = item.descricao.toLowerCase().includes(query);
        const matchItemNr = String(item.item_nr).includes(query);
        const matchContMan = (item.conteiner_manifesto || '').toLowerCase().includes(query);
        const matchContBase = (item.conteiner_base || '').toLowerCase().includes(query);
        const matchStatus = item.status.toLowerCase().includes(query);
        return matchDesc || matchItemNr || matchContMan || matchContBase || matchStatus;
      }

      return true;
    });
  }, [items, filter, searchQuery]);

  const countAll = items.length;
  const countDivergent = items.filter((i) => i.status === 'DIVERGÊNCIA').length;
  const countUnregistered = items.filter((i) => i.status === 'NÃO CADASTRADO').length;
  const countOk = items.filter((i) => i.status === 'OK').length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
      
      {/* Controls Bar: Search & Filters */}
      <div className="p-5 border-b border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-slate-900/80">
        
        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-xs font-bold text-slate-400 mr-1 flex items-center shrink-0">
            <Filter className="w-3.5 h-3.5 mr-1" /> Filtrar:
          </span>

          <button
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              filter === 'ALL'
                ? 'bg-slate-700 text-white shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            Todos ({countAll})
          </button>

          <button
            onClick={() => setFilter('DIVERGÊNCIA')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
              filter === 'DIVERGÊNCIA'
                ? 'bg-red-900/80 text-red-200 border border-red-700 shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-red-300 border border-slate-800'
            }`}
          >
            <AlertTriangle className="w-3 h-3 text-red-400" />
            <span>Divergências ({countDivergent})</span>
          </button>

          <button
            onClick={() => setFilter('NÃO CADASTRADO')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
              filter === 'NÃO CADASTRADO'
                ? 'bg-amber-900/80 text-amber-200 border border-amber-700 shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-amber-300 border border-slate-800'
            }`}
          >
            <HelpCircle className="w-3 h-3 text-amber-400" />
            <span>Não Cadastrados ({countUnregistered})</span>
          </button>

          <button
            onClick={() => setFilter('OK')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center space-x-1.5 ${
              filter === 'OK'
                ? 'bg-emerald-900/80 text-emerald-200 border border-emerald-700 shadow-sm'
                : 'bg-slate-950 text-slate-400 hover:text-emerald-300 border border-slate-800'
            }`}
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Conformes ({countOk})</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar item, contêiner..."
            className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
          />
        </div>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider">
              <th className="py-3.5 px-4 w-16">Item</th>
              <th className="py-3.5 px-4 min-w-[200px]">Descrição</th>
              <th className="py-3.5 px-4 min-w-[160px]">
                <div className="flex items-center space-x-1">
                  <span>Quantidade</span>
                  <span className="text-[10px] text-slate-500">(Man. vs Base)</span>
                </div>
              </th>
              <th className="py-3.5 px-4 min-w-[160px]">
                <div className="flex items-center space-x-1">
                  <span>Peso (kg)</span>
                  <span className="text-[10px] text-slate-500">(Man. vs Base)</span>
                </div>
              </th>
              <th className="py-3.5 px-4 min-w-[160px]">
                <div className="flex items-center space-x-1">
                  <span>Contêiner</span>
                  <span className="text-[10px] text-slate-500">(Man. vs Base)</span>
                </div>
              </th>
              <th className="py-3.5 px-4 w-36">Status</th>
              <th className="py-3.5 px-4 w-24 text-right">Ação</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-800/60">
            {filteredItems.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-500">
                  <FileSpreadsheet className="w-8 h-8 mx-auto mb-2 text-slate-600" />
                  <p className="font-semibold text-slate-400">Nenhum item encontrado</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Tente ajustar o termo de busca ou trocar o filtro selecionado.
                  </p>
                </td>
              </tr>
            ) : (
              filteredItems.map((item) => {
                // Check field-level divergence individually
                const isQtdDiff = item.quantidade_manifesto !== item.quantidade_base;
                const isPesoDiff = item.peso_manifesto !== item.peso_base;
                const isContDiff = item.conteiner_manifesto !== item.conteiner_base;

                // Difference deltas
                const qtdDelta = item.quantidade_manifesto - item.quantidade_base;
                const pesoDelta = item.peso_manifesto - item.peso_base;

                let rowBgClass = 'hover:bg-slate-800/40';
                if (item.status === 'DIVERGÊNCIA') {
                  rowBgClass = 'bg-red-950/20 hover:bg-red-950/30';
                } else if (item.status === 'NÃO CADASTRADO') {
                  rowBgClass = 'bg-amber-950/20 hover:bg-amber-950/30';
                }

                return (
                  <tr
                    key={item.item_nr}
                    onClick={() => onSelectItem(item)}
                    className={`cursor-pointer transition-colors ${rowBgClass}`}
                  >
                    {/* Item NR */}
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-300">
                      #{item.item_nr}
                    </td>

                    {/* Descrição */}
                    <td className="py-3.5 px-4 font-medium text-white max-w-xs truncate" title={item.descricao}>
                      {item.descricao}
                    </td>

                    {/* Quantidade */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-mono text-slate-200">{item.quantidade_manifesto}</span>
                        <span className="text-slate-600">/</span>
                        <span className="font-mono text-slate-400">{item.quantidade_base}</span>

                        {isQtdDiff && (
                          <span
                            className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-red-900/80 text-red-200 border border-red-700 ml-1"
                            title={`Divergência de quantidade: ${qtdDelta > 0 ? '+' : ''}${qtdDelta}`}
                          >
                            {qtdDelta > 0 ? `+${qtdDelta}` : qtdDelta}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Peso */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-1.5">
                        <span className="font-mono text-slate-200">{item.peso_manifesto} kg</span>
                        <span className="text-slate-600">/</span>
                        <span className="font-mono text-slate-400">{item.peso_base} kg</span>

                        {isPesoDiff && (
                          <span
                            className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-red-900/80 text-red-200 border border-red-700 ml-1"
                            title={`Divergência de peso: ${pesoDelta > 0 ? '+' : ''}${pesoDelta} kg`}
                          >
                            {pesoDelta > 0 ? `+${pesoDelta}` : pesoDelta} kg
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Contêiner */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center space-x-1 font-mono">
                        <span className={isContDiff ? 'text-red-300 font-bold bg-red-950/80 px-1 py-0.5 rounded border border-red-800' : 'text-slate-200'}>
                          {item.conteiner_manifesto || '—'}
                        </span>

                        {isContDiff && (
                          <>
                            <span className="text-red-400 font-bold">≠</span>
                            <span className="text-slate-400 text-[11px] line-through">
                              {item.conteiner_base || '—'}
                            </span>
                          </>
                        )}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3.5 px-4">
                      {item.status === 'OK' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                          OK
                        </span>
                      )}

                      {item.status === 'DIVERGÊNCIA' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-950 text-red-300 border border-red-800">
                          <AlertTriangle className="w-3.5 h-3.5 mr-1 text-red-400 animate-pulse" />
                          DIVERGÊNCIA
                        </span>
                      )}

                      {item.status === 'NÃO CADASTRADO' && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-950 text-amber-300 border border-amber-800">
                          <HelpCircle className="w-3.5 h-3.5 mr-1 text-amber-400" />
                          NÃO CADASTRADO
                        </span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectItem(item);
                        }}
                        className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-semibold text-xs hover:underline"
                      >
                        <span>Detalhes</span>
                        <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                      </button>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div className="p-4 bg-slate-950 border-t border-slate-800 text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span>
          Exibindo <strong>{filteredItems.length}</strong> de <strong>{items.length}</strong> itens totais.
        </span>
        <span className="text-[11px] text-slate-500">
          Clique em qualquer linha com divergência para inspecionar os detalhes e recomendações operacionais.
        </span>
      </div>

    </div>
  );
};
