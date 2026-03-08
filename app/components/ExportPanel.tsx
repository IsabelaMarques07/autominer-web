"use client";

/**
 * Componente ExportPanel
 * 
 * Botão de exportação que aparece quando há resultados disponíveis.
 * Inicia o processo de exportação para o Anki.
 */

interface ExportPanelProps {
  onExport: () => void;
  disabled?: boolean;
}

export function ExportPanel({ onExport, disabled = false }: ExportPanelProps) {
  return (
    <div className="mt-8 flex justify-end">
      <button
        className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors shadow-md active:scale-95 flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
        onClick={onExport}
        disabled={disabled}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Exportar para o Anki
      </button>
    </div>
  );
}
