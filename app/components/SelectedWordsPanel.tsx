"use client";

/**
 * Componente SelectedWordsPanel
 * 
 * Painel flutuante que exibe as palavras selecionadas e permite
 * enviá-las para processamento no backend.
 * Aparece na parte inferior da tela quando há palavras selecionadas.
 */

interface SelectedWordsPanelProps {
  selectedWords: Record<number, { word: string; wordIndex: number }>;
  isLoading: boolean;
  onSend: () => void;
}

export function SelectedWordsPanel({
  selectedWords,
  isLoading,
  onSend,
}: SelectedWordsPanelProps) {
  const selectedCount = Object.keys(selectedWords).length;

  if (selectedCount === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 animate-fade-in-up max-w-[90vw] overflow-x-auto">
      <div className="flex flex-col">
        <span className="block text-sm text-gray-400 mb-2">
          Palavras selecionadas:
        </span>
        <div className="flex gap-2">
          {Object.entries(selectedWords).map(([sIdx, item]) => (
            <span
              key={sIdx}
              className="bg-gray-800 px-3 py-1 rounded-lg text-sm font-medium tracking-wide"
            >
              {item.word}
            </span>
          ))}
        </div>
      </div>
      <div className="w-px h-8 bg-gray-700 mx-2 shrink-0"></div>
      <button
        onClick={onSend}
        disabled={isLoading}
        className={`px-5 py-2 rounded-lg font-medium transition-colors whitespace-nowrap shadow-sm ${
          isLoading
            ? "bg-gray-600 text-gray-300 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-500 text-white active:scale-95"
        }`}
      >
        {isLoading ? "A Processar..." : `Enviar para API (${selectedCount})`}
      </button>
    </div>
  );
}
