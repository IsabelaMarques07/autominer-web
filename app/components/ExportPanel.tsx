"use client";

/**
 * Componente ExportPanel
 * 
 * Botão de exportação que aparece quando há resultados disponíveis.
 * Inicia o processo de exportação para o Anki.
 */

interface ExportPanelProps {
  onPreview: () => void;
  disabled?: boolean;
}

export function ExportPanel({ onPreview, disabled = false }: ExportPanelProps) {
  return (
    <div className="mt-8 flex justify-end">
      <button
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-md active:scale-95 flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
        onClick={onPreview}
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
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        Próximo (Preview)
      </button>
    </div>
  );
}
