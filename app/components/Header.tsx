/**
 * Componente Header
 * 
 * Exibe o título e descrição da aplicação.
 * Componente puro sem lógica de negócio.
 */

interface HeaderProps {
  title?: string;
  description?: string;
}

export function Header({
  title = "Sentence Mining",
  description = "Insira suas frases separadas por ponto e vírgula (;) para começar a minerar palavras.",
}: HeaderProps) {
  return (
    <header>
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="text-gray-500 mt-2">{description}</p>
    </header>
  );
}
