"use client";

import { ExportedCard } from "@/app/types";

interface ExportHistoryProps {
  history: ExportedCard[];
  onClearHistory: () => void;
}

export function ExportHistory({ history, onClearHistory }: ExportHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 text-center text-gray-500">
        <svg
          className="w-12 h-12 mx-auto mb-3 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
        <p className="text-sm">Nenhum card exportado ainda</p>
        <p className="text-xs mt-1">Seus cards exportados aparecerão aqui</p>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          <svg
            className="w-5 h-5 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Histórico de Exportação ({history.length})
        </h3>
        <button
          onClick={onClearHistory}
          className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
        >
          Limpar
        </button>
      </div>
      
      <div className="max-h-96 overflow-y-auto">
        {history.map((item) => (
          <div
            key={item.id}
            className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-blue-600">
                    {item.deckName}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(item.exportedAt)}
                  </span>
                </div>
                <div className="text-sm text-gray-700">
                  <span className="font-medium">Palavra:</span> {item.card.wordToMine}
                </div>
                <div className="text-xs text-gray-600 mt-1 line-clamp-2">
                  {item.card.fullSentence}
                </div>
                {item.card.selectedDef && (
                  <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                    <span className="font-medium">Definição:</span> {item.card.selectedDef}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
