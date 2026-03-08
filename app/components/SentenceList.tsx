"use client";

import { ProcessedSentence } from "@/app/types";
import { WordButton } from "./WordButton";

/**
 * Componente SentenceList
 * 
 * Exibe as sentenças processadas com palavras clicáveis.
 * Cada sentença é renderizada com seus WordButtons.
 */

interface SentenceListProps {
  sentences: ProcessedSentence[];
  selectedWords: Record<number, { word: string; wordIndex: number }>;
  onWordClick: (word: string, sentenceIdx: number, wordIdx: number) => void;
}

export function SentenceList({
  sentences,
  selectedWords,
  onWordClick,
}: SentenceListProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Frases Processadas
      </h2>

      {sentences.map((sentence, sentenceIdx) => (
        <div
          key={sentenceIdx}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 leading-relaxed text-lg"
        >
          {sentence.words.map((word, wordIdx) => (
            <WordButton
              key={`${sentenceIdx}-${wordIdx}`}
              word={word}
              isSelected={selectedWords[sentenceIdx]?.wordIndex === wordIdx}
              onClick={() => onWordClick(word, sentenceIdx, wordIdx)}
            />
          ))}
        </div>
      ))}
    </section>
  );
}
