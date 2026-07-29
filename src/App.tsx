/**
 * @license
 * CargoGuard AI - Sistema Profissional de Conferência de Manifestos de Carga (Bill of Lading / BL)
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { ProgressTracker } from './components/ProgressTracker';
import { DashboardStats } from './components/DashboardStats';
import { SuccessBanner } from './components/SuccessBanner';
import { ComparisonTable } from './components/ComparisonTable';
import { DivergenceModal } from './components/DivergenceModal';
import { ErrorAlert } from './components/ErrorAlert';
import { AuditHistory } from './components/AuditHistory';

import { WebhookResponse, ItemManifesto, ProcessingStep, AuditRecord } from './types';
import { Shield, Sparkles, Anchor, Compass, Info } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'cargoguard_audit_history';

export default function App() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [processingStep, setProcessingStep] = useState<ProcessingStep>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [activeBlNumber, setActiveBlNumber] = useState<string>('');
  const [activeFileName, setActiveFileName] = useState<string>('');
  const [currentAuditData, setCurrentAuditData] = useState<WebhookResponse | null>(null);
  const [selectedItem, setSelectedItem] = useState<ItemManifesto | null>(null);

  const [lastSubmittedFile, setLastSubmittedFile] = useState<File | null>(null);

  // History & Drawer state
  const [auditRecords, setAuditRecords] = useState<AuditRecord[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setAuditRecords(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Could not load local audit history', e);
    }
  }, []);

  // Sync history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(auditRecords));
    } catch (e) {
      console.warn('Could not save audit history', e);
    }
  }, [auditRecords]);

  // Execute Webhook Request
  const handleStartAudit = async (blNumber: string, pdfFile: File) => {
    setIsLoading(true);
    setProcessingStep('received');
    setErrorMessage(null);
    setCurrentAuditData(null);
    setSelectedItem(null);
    setActiveBlNumber(blNumber);
    setActiveFileName(pdfFile.name);
    setLastSubmittedFile(pdfFile);

    try {
      // Build FormData as mandated by contract
      const formData = new FormData();
      formData.append('manifesto', pdfFile);
      formData.append('bl', blNumber);

      // Real integration POST request to Make.com Webhook
      const response = await fetch('https://hook.us2.make.com/wb2qmqorc6ydlamatalhrn46pjapjpnm', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Servidor respondeu com código HTTP ${response.status} (${response.statusText}).`);
      }

      const responseText = await response.text();
      let data: WebhookResponse;

      try {
        data = JSON.parse(responseText);
      } catch (parseErr) {
        throw new Error(`A resposta do servidor não é um JSON válido. Conteúdo retornado: ${responseText.slice(0, 150)}`);
      }

      // Schema validation
      if (!data || !Array.isArray(data.itens)) {
        throw new Error('A resposta do webhook não contém o atributo "itens" no formato esperado.');
      }

      // Normalize items
      const normalizedData: WebhookResponse = {
        bl: data.bl || blNumber,
        itens: data.itens.map((item, idx) => ({
          item_nr: item.item_nr ?? idx + 1,
          descricao: item.descricao || `Item #${idx + 1}`,
          quantidade_manifesto: Number(item.quantidade_manifesto ?? 0),
          quantidade_base: Number(item.quantidade_base ?? 0),
          peso_manifesto: Number(item.peso_manifesto ?? 0),
          peso_base: Number(item.peso_base ?? 0),
          conteiner_manifesto: item.conteiner_manifesto || '',
          conteiner_base: item.conteiner_base || '',
          status: (item.status || 'OK').toUpperCase(),
        })),
      };

      setCurrentAuditData(normalizedData);
      setProcessingStep('completed');

      // Add to session audit records
      const divergentCount = normalizedData.itens.filter((i) => i.status === 'DIVERGÊNCIA').length;
      const unregisteredCount = normalizedData.itens.filter((i) => i.status === 'NÃO CADASTRADO').length;
      const isApproved = divergentCount === 0 && unregisteredCount === 0;

      const newRecord: AuditRecord = {
        id: Date.now().toString(),
        blNumber: normalizedData.bl,
        fileName: pdfFile.name,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        totalItems: normalizedData.itens.length,
        okItems: normalizedData.itens.filter((i) => i.status === 'OK').length,
        divergentItems: divergentCount,
        unregisteredItems: unregisteredCount,
        status: isApproved ? 'APROVADO' : 'DIVERGÊNCIAS',
        data: normalizedData,
      };

      setAuditRecords((prev) => [newRecord, ...prev]);

    } catch (err: any) {
      console.error('Webhook Call Failed:', err);
      setErrorMessage(
        err.message || 'Falha de comunicação com o serviço externo de inteligência artificial.'
      );
      setProcessingStep('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setIsLoading(false);
    setProcessingStep('idle');
    setErrorMessage(null);
    setCurrentAuditData(null);
    setSelectedItem(null);
  };

  const handleSelectRecord = (record: AuditRecord) => {
    setActiveBlNumber(record.blNumber);
    setActiveFileName(record.fileName);
    setCurrentAuditData(record.data);
    setProcessingStep('completed');
    setErrorMessage(null);
  };

  const handleClearHistory = () => {
    setAuditRecords([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const isAllApproved =
    currentAuditData &&
    currentAuditData.itens.every((i) => i.status === 'OK');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 flex flex-col antialiased">
      
      {/* Navigation Header */}
      <Header
        historyCount={auditRecords.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onReset={handleReset}
        hasActiveResult={currentAuditData !== null}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        
        {/* Upload Form View (When idle or reset) */}
        {!isLoading && !currentAuditData && !errorMessage && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Upload Section Card */}
            <UploadSection
              onStartAudit={handleStartAudit}
              isLoading={isLoading}
            />

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative">
                <div className="w-10 h-10 rounded-xl bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  Extração Inteligente com OCR
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Lê e reconhece automaticamente descrições, quantidades, pesos e códigos de contêiner diretamente dos PDFs originais.
                </p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative">
                <div className="w-10 h-10 rounded-xl bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  Cruzamento com Base do Sistema
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Compara cada linha do manifesto com os dados de referência cadastrados, isolando variações específicas de carga.
                </p>
              </div>

              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative">
                <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400 mb-4">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  Triagem para Mitigação de Riscos
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Acelera a aprovação de lotes conformes e direciona a equipe técnica para checagem física apenas onde houver divergência.
                </p>
              </div>

            </div>

            {/* Footnote Notice */}
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-4 text-xs text-slate-400 flex items-center space-x-3">
              <Info className="w-5 h-5 text-cyan-400 shrink-0" />
              <span>
                <strong>Importante:</strong> Esta ferramenta realiza a triagem automatizada da conferência inicial. Em conformidade com as diretrizes operacionais, divergências apontadas exigem revisão do documento físico original antes da liberação legal do lote.
              </span>
            </div>

          </div>
        )}

        {/* Loading Progress State */}
        {isLoading && (
          <div className="animate-in fade-in duration-300">
            <ProgressTracker
              blNumber={activeBlNumber}
              fileName={activeFileName}
            />
          </div>
        )}

        {/* Error State View */}
        {errorMessage && !isLoading && (
          <div className="animate-in fade-in duration-300">
            <ErrorAlert
              blNumber={activeBlNumber}
              errorMessage={errorMessage}
              onRetry={() => {
                if (activeBlNumber && lastSubmittedFile) {
                  handleStartAudit(activeBlNumber, lastSubmittedFile);
                } else {
                  handleReset();
                }
              }}
            />
          </div>
        )}

        {/* Audit Results View */}
        {currentAuditData && !isLoading && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Top Stats Banner & Dynamic Cards */}
            <DashboardStats
              data={currentAuditData}
              fileName={activeFileName}
              onReset={handleReset}
            />

            {/* Special Case: All OK Success Banner */}
            {isAllApproved && (
              <SuccessBanner
                blNumber={currentAuditData.bl}
                totalItems={currentAuditData.itens.length}
              />
            )}

            {/* Interactive Comparison Table */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Anchor className="w-5 h-5 text-cyan-400" />
                  <span>Tabela de Conferência de Itens do Manifesto</span>
                </h3>
                <span className="text-xs text-slate-400">
                  Total de itens: <strong className="text-white font-mono">{currentAuditData.itens.length}</strong>
                </span>
              </div>

              <ComparisonTable
                items={currentAuditData.itens}
                onSelectItem={(item) => setSelectedItem(item)}
              />
            </div>

          </div>
        )}

      </main>

      {/* Item Detail Inspector Modal */}
      <DivergenceModal
        item={selectedItem}
        blNumber={activeBlNumber || currentAuditData?.bl || ''}
        onClose={() => setSelectedItem(null)}
      />

      {/* Past Audit History Drawer */}
      <AuditHistory
        isOpen={isHistoryOpen}
        records={auditRecords}
        onClose={() => setIsHistoryOpen(false)}
        onSelectRecord={handleSelectRecord}
        onClearHistory={handleClearHistory}
      />

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 text-xs py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white">CargoGuard AI</span>
            <span>— Conferência Automatizada de Manifestos de Carga</span>
          </div>
          <div className="text-slate-500">
            Integração Real Webhook Make.com • Ferramenta de Triagem Operacional
          </div>
        </div>
      </footer>

    </div>
  );
}
