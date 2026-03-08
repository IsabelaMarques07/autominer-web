"use client";

/**
 * Componente WordButton
 * 
 * Representa uma única palavra clicável dentro de uma sentença.
 * Visualmente destaca quando selecionada.
 */

interface WordButtonProps {
  word: string;
  isSelected: boolean;
  onClick: () => void;
}

export function WordButton({ word, isSelected, onClick }: WordButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        inline-block mx-1 px-1.5 py-0.5 rounded-md transition-all duration-200
        ${isSelected
          ? "bg-blue-600 text-white shadow-md transform scale-105"
          : "hover:bg-blue-100 text-gray-700 hover:text-blue-800"}
      `}
    >
      {word}
    </button>
  );
}
