/**
 * Tipos centrais da aplicação AutoMiner
 * 
 * Este arquivo define todas as interfaces e tipos utilizados no sistema
 * de Sentence Mining, garantindo type safety em toda a aplicação.
 */

/**
 * Representa uma sentença processada pela API do backend.
 * Contém a frase completa, a palavra selecionada para mineração
 * e as definições encontradas no Cambridge Dictionary.
 */
export interface MinedSentence {
  /** Frase completa fornecida pelo usuário */
  fullSentence: string;
  /** Palavra selecionada para mineração (limpa de pontuação) */
  wordToMine: string;
  /** Lista de definições encontradas no Cambridge Dictionary */
  definition: string[] | null;
  /** Lista de URLs de imagens para ilustrar o significado */
  imageMeaningUrl: string[] | null;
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
 * Mapa de imagens selecionadas por resultado.
 * A chave é o índice do resultado, o valor é o array de índices das imagens escolhidas.
 */
export type SelectedImagesMap = Record<number, number[]>;

/**
 * Dados finais prontos para exportação ao Anki.
 * Contém a sentença, palavra, definição selecionada e imagens.
 */
export interface ExportData {
  fullSentence: string;
  wordToMine: string;
  selectedDef: string | null;
  selectedImages: string[] | null;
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

/**
 * Representa um card exportado no histórico.
 */
export interface ExportedCard {
  /** ID único do card exportado */
  id: string;
  /** Data e hora da exportação */
  exportedAt: Date;
  /** Nome do deck onde foi exportado */
  deckName: string;
  /** Dados do card */
  card: ExportData;
}
