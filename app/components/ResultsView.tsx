"use client";

import { MinedSentence } from "@/app/types";
import { DefinitionSelector } from "./DefinitionSelector";

/**
 * Componente ResultsView
 * 
 * Exibe os resultados da mineração com as definições encontradas.
 * Permite ao usuário selecionar qual definição deseja usar.
 */

interface ResultsViewProps {
  results: MinedSentence[];
  selectedDefinitions: Record<number, number>;
  onDefinitionSelect: (resultIdx: number, defIdx: number) => void;
  onNewMining: () => void;
}

export function ResultsView({
  results,
  selectedDefinitions,
  onDefinitionSelect,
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
        </div>
      ))}
    </section>
  );
}
