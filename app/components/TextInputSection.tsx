"use client";

/**
 * Componente TextInputSection
 * 
 * Área de input para o usuário digitar as sentenças.
 * Contém o textarea e o botão de processar.
 */

interface TextInputSectionProps {
  value: string;
  onChange: (value: string) => void;
  onProcess: () => void;
  placeholder?: string;
}

export function TextInputSection({
  value,
  onChange,
  onProcess,
  placeholder = "Exemplo: The software engineer wrote a clean code; She deployed the application to the cloud;",
}: TextInputSectionProps) {
  return (
    <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <textarea
        className="w-full h-32 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="mt-4 flex justify-end">
        <button
          onClick={onProcess}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-sm active:scale-95"
        >
          Processar Frases
        </button>
      </div>
    </section>
  );
}
