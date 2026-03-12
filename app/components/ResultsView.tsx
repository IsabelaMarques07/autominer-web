"use client";

import { MinedSentence, SelectedImagesMap } from "@/app/types";
import { DefinitionSelector } from "./DefinitionSelector";
import { ImageSelector } from "./ImageSelector";

/**
 * Componente ResultsView
 * 
 * Exibe os resultados da mineração com as definições encontradas.
 * Permite ao usuário selecionar qual definição e imagens deseja usar.
 */

interface ResultsViewProps {
  results: MinedSentence[];
  selectedDefinitions: Record<number, number>;
  selectedImages: SelectedImagesMap;
  onDefinitionSelect: (resultIdx: number, defIdx: number) => void;
  onToggleImage: (resultIdx: number, imageIdx: number) => void;
  onNewMining: () => void;
}

export function ResultsView({
  results,
  selectedDefinitions,
  selectedImages,
  onDefinitionSelect,
  onToggleImage,
  onNewMining,
}: ResultsViewProps) {
  return (
    <section className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Resultados da Mineração</h2>
        <button
          onClick={onNewMining}
          className="text-blue-600 hover:text-blue-800 font-medium underline"
        >
          Nova Mineração
        </button>
      </div>

      {results.map((result, idx) => (
        <div
          key={idx}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200"
        >
          <div className="mb-4">
            <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
              Palavra selecionada
            </span>
            <h3 className="text-2xl font-bold text-blue-700">{result.wordToMine}</h3>
            <p className="text-gray-600 italic mt-1 border-l-4 border-gray-300 pl-3">
              &ldquo;{result.fullSentence}&rdquo;
            </p>
          </div>

          <DefinitionSelector
            definitions={result.definition}
            selectedIndex={selectedDefinitions[idx]}
            onSelect={(defIdx: number) => onDefinitionSelect(idx, defIdx)}
          />
          
          <ImageSelector
            images={result.imageMeaningUrl || []}
            selectedImages={selectedImages[idx] || []}
            onToggleImage={(imageIdx: number) => onToggleImage(idx, imageIdx)}
            resultIndex={idx}
          />
        </div>
      ))}
    </section>
  );
}
