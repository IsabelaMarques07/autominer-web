"use client";

import { ExportData } from "@/app/types";

interface CardPreviewProps {
  cards: ExportData[];
  onExport: () => void;
  onBack: () => void;
}

export function CardPreview({ cards, onExport, onBack }: CardPreviewProps) {
  return (
    <div className="mt-8 space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Preview dos Cards ({cards.length})
        </h2>
        <div className="flex gap-3">
          <button
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors shadow-md active:scale-95"
            onClick={onBack}
          >
            Voltar
          </button>
          <button
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors shadow-md active:scale-95 flex items-center gap-2"
            onClick={onExport}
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
      </div>

      <div className="grid gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-500 mb-2">
                Card {index + 1}
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Frente (Question)
                  </span>
                  <div 
                    className="mt-1 p-3 bg-blue-50 rounded border border-blue-200 text-gray-800"
                    dangerouslySetInnerHTML={{
                      __html: card.fullSentence.replace(
                        new RegExp(`(${card.wordToMine})`, 'gi'),
                        '<b style="color: #007bff;">$1</b>'
                      )
                    }}
                  />
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Verso (Answer)
                  </span>
                  <div 
                    className="mt-1 p-3 bg-green-50 rounded border border-green-200 text-gray-800"
                    dangerouslySetInnerHTML={{
                      __html: `
                        ${card.selectedDef || "Sem definição"}
                        ${card.selectedImages && card.selectedImages.length > 0 
                          ? `<br><br>${card.selectedImages
                              .map(url => `<img src="${url}" style="max-width: 200px; max-height: 150px; margin: 3px 0; border-radius: 4px;" onerror="this.style.display='none'">`)
                              .join('<br>')}`
                          : ''
                        }
                      `
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
