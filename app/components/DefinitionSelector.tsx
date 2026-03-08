"use client";

/**
 * Componente DefinitionSelector
 * 
 * Exibe as definições disponíveis para uma palavra minerada.
 * Permite ao usuário selecionar a definição desejada.
 */

interface DefinitionSelectorProps {
  definitions: string[] | null;
  selectedIndex?: number;
  onSelect: (defIndex: number) => void;
}

export function DefinitionSelector({
  definitions,
  selectedIndex,
  onSelect,
}: DefinitionSelectorProps) {
  if (!definitions || definitions.length === 0) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-xl border border-red-100">
        Nenhuma definição encontrada no Cambridge Dictionary para esta palavra.
      </div>
    );
  }

  return (
    <div>
      <h4 className="font-semibold text-gray-800 mb-3">
        Selecione uma definição:
      </h4>
      <div className="space-y-2">
        {definitions.map((defText, defIndex) => {
          const isSelected = selectedIndex === defIndex;

          return (
            <button
              key={defIndex}
              onClick={() => onSelect(defIndex)}
              className={`
                w-full text-left p-4 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-blue-500
                ${isSelected
                  ? "bg-blue-50 border-blue-500 shadow-sm text-blue-900"
                  : "bg-gray-50 border-gray-200 hover:bg-gray-100 hover:border-gray-300 text-gray-700"}
              `}
            >
              <span
                className={`font-bold mr-2 ${
                  isSelected ? "text-blue-600" : "text-gray-500"
                }`}
              >
                {defIndex + 1}.
              </span>
              {defText}
            </button>
          );
        })}
      </div>
    </div>
  );
}
