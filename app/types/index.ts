/**
 * Tipos centrais da aplicação AutoMiner
 * 
 * Este arquivo define todas as interfaces e tipos utilizados no sistema
 * de Sentence Mining, garantindo type safety em toda a aplicação.
 */

/**
 * Representa uma sentença processada pela API do backend.
 * Contém a frase completa, a palavra selecionada para mineração
 * e as definições encontradas no dicionário.
 */
export interface MinedSentence {
  /** Frase completa fornecida pelo usuário */
  fullSentence: string;
  /** Palavra selecionada para mineração (limpa de pontuação) */
  wordToMine: string;
  /** Lista de definições encontradas no Cambridge Dictionary */
  definition: string[] | null;
}

/**
 * Representa uma palavra selecionada pelo usuário em uma frase específica.
 * Usado no estado interno para rastrear seleções antes do envio à API.
 */
export interface SelectedWord {
  /** Palavra selecionada (sem pontuação) */
  word: string;
  /** Índice da palavra dentro da frase */
  wordIndex: number;
}

/**
 * Mapa de palavras selecionadas por índice de frase.
 * A chave é o índice da sentença, o valor contém a palavra e seu índice.
 */
export type SelectedWordsMap = Record<number, SelectedWord>;

/**
 * Mapa de definições selecionadas por resultado.
 * A chave é o índice do resultado, o valor é o índice da definição escolhida.
 */
export type SelectedDefinitionsMap = Record<number, number>;

/**
 * Dados finais prontos para exportação ao Anki.
 * Contém a sentença, palavra e definição selecionada.
 */
export interface ExportData {
  fullSentence: string;
  wordToMine: string;
  selectedDef: string | null;
}

/**
 * Payload enviado ao backend para processamento de mineração.
 */
export interface MiningPayload {
  fullSentence: string;
  wordToMine: string;
}

/**
 * Representa uma sentença processada e dividida em palavras.
 * Usado internamente para renderização da lista de palavras clicáveis.
 */
export interface ProcessedSentence {
  /** Texto original da frase */
  text: string;
  /** Palavras da frase (ainda com pontuação) */
  words: string[];
}
