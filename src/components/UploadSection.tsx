import React, { useState, useRef } from 'react';
import { Upload, FileText, X, Search, Sparkles, AlertCircle, FileCheck } from 'lucide-react';
import { createSampleBLFile } from '../utils/sampleGenerator';

interface UploadSectionProps {
  onStartAudit: (blNumber: string, pdfFile: File) => void;
  isLoading: boolean;
}

export const UploadSection: React.FC<UploadSectionProps> = ({
  onStartAudit,
  isLoading,
}) => {
  const [blNumber, setBlNumber] = useState<string>('BL-2026-001');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      validateAndSetFile(file);
    }
  };

  const validateAndSetFile = (file: File) => {
    setErrorMessage(null);
    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      setErrorMessage('Por favor, selecione um arquivo em formato PDF.');
      return;
    }
    // Limit file size if needed, e.g., 25MB
    if (file.size > 25 * 1024 * 1024) {
      setErrorMessage('O arquivo excede o limite de 25MB.');
      return;
    }
    setSelectedFile(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleQuickLoadSample = () => {
    const sample = createSampleBLFile(blNumber || 'BL-2026-001');
    setSelectedFile(sample);
    if (!blNumber) setBlNumber('BL-2026-001');
    setErrorMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!blNumber.trim()) {
      setErrorMessage('Informe o número do Bill of Lading (BL).');
      return;
    }

    if (!selectedFile) {
      setErrorMessage('Envie o arquivo PDF do Manifesto de Carga.');
      return;
    }

    onStartAudit(blNumber.trim(), selectedFile);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' bytes';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      
      {/* Decorative ambient background blur */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="mb-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-950/80 border border-cyan-800/80 rounded-full text-xs font-semibold text-cyan-300 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Leitura & Comparação Automatizada com IA</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Envie seu Manifesto de Carga
        </h2>
        <p className="text-slate-400 text-sm sm:text-base mt-1 max-w-2xl">
          Automatize a leitura, comparação e identificação de divergências em documentos de carga (Bill of Lading).
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* BL Number Input */}
        <div>
          <label htmlFor="blInput" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            Número do BL (Bill of Lading) <span className="text-cyan-400">*</span>
          </label>
          <div className="relative rounded-xl shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <FileCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <input
              id="blInput"
              type="text"
              value={blNumber}
              onChange={(e) => setBlNumber(e.target.value)}
              placeholder="Ex: BL-2026-001"
              disabled={isLoading}
              className="w-full pl-11 pr-4 py-3.5 bg-slate-950 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-sm font-mono tracking-wide focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all disabled:opacity-50"
            />
          </div>
          <p className="text-xs text-slate-500 mt-1.5 flex items-center justify-between">
            <span>Identificador único do documento para localização na base.</span>
            <button
              type="button"
              onClick={() => setBlNumber('BL-2026-001')}
              className="text-cyan-400 hover:underline font-mono text-[11px]"
            >
              Exemplo: BL-2026-001
            </button>
          </p>
        </div>

        {/* Drag & Drop Upload Box */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            Documento Manifesto (PDF) <span className="text-cyan-400">*</span>
          </label>

          {!selectedFile ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-cyan-400 bg-cyan-950/40 scale-[1.01]'
                  : 'border-slate-700 hover:border-slate-500 bg-slate-950/60 hover:bg-slate-950/90'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="mx-auto w-16 h-16 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center mb-4 text-cyan-400 shadow-inner group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8" />
              </div>

              <p className="text-base font-semibold text-white">
                Arraste e solte o manifesto em PDF aqui
              </p>
              <p className="text-xs text-slate-400 mt-1">
                ou clique para selecionar do seu computador (máx. 25MB)
              </p>

              {/* Helper badge to quick load sample PDF */}
              <div className="mt-5 pt-4 border-t border-slate-800/80 inline-flex items-center space-x-2">
                <span className="text-xs text-slate-400">Não possui um PDF agora?</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleQuickLoadSample();
                  }}
                  className="px-2.5 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 rounded-lg text-xs font-semibold flex items-center space-x-1 transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span>⚡ Usar BL de Teste PDF</span>
                </button>
              </div>
            </div>
          ) : (
            /* Selected File Display Card */
            <div className="bg-slate-950 border border-slate-700 rounded-2xl p-4 sm:p-5 flex items-center justify-between shadow-lg">
              <div className="flex items-center space-x-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-red-950/60 border border-red-800/80 flex items-center justify-center text-red-400 shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-white truncate">
                    {selectedFile.name}
                  </h4>
                  <div className="flex items-center space-x-2 text-xs text-slate-400 mt-0.5">
                    <span className="font-mono">{formatFileSize(selectedFile.size)}</span>
                    <span>•</span>
                    <span className="uppercase text-[10px] bg-red-900/40 text-red-300 border border-red-800 px-1.5 py-0.2 rounded font-semibold">
                      PDF Document
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                disabled={isLoading}
                className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors shrink-0 ml-2 disabled:opacity-50"
                title="Remover arquivo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Error Alert inside form */}
        {errorMessage && (
          <div className="p-3.5 bg-red-950/60 border border-red-800/80 rounded-xl text-red-200 text-xs flex items-center space-x-2.5">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-4 px-6 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:via-blue-500 hover:to-indigo-500 text-white font-bold text-base rounded-xl shadow-lg shadow-cyan-900/30 flex items-center justify-center space-x-2.5 transition-all transform active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <Search className="w-5 h-5 text-cyan-200" />
            <span>🔍 Iniciar Conferência</span>
          </button>
        </div>

      </form>
    </div>
  );
};
