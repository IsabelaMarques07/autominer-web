"use client";

import { useState, useCallback } from "react";
import {
  MinedSentence,
  SelectedWordsMap,
  SelectedDefinitionsMap,
  ExportData,
  MiningPayload,
  ProcessedSentence,
} from "@/app/types";
import { sentenceService } from "@/app/services/sentenceService";

/**
 * Hook customizado para gerenciar o fluxo completo de Sentence Mining
 * 
 * Este hook encapsula toda a lógica de estado e operações da aplicação,
 * separando a camada de negócio da camada de apresentação (UI).
 * 
 * @returns Objeto com estados e handlers para controlar o fluxo de mineração
 */
export function useSentenceMining() {
  // ============ Estados de Input ============
  const [inputText, setInputText] = useState("");
  const [sentences, setSentences] = useState<ProcessedSentence[]>([]);
  const [selectedWords, setSelectedWords] = useState<SelectedWordsMap>({});

  // ============ Estados de Resultado ============
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<MinedSentence[]>([]);
  const [selectedDefinitions, setSelectedDefinitions] = useState<SelectedDefinitionsMap>({});

  // ============ Computed States ============
  const hasResults = results.length > 0;
  const hasSentences = sentences.length > 0;
  const selectedWordsCount = Object.keys(selectedWords).length;

  // ============ Handlers de Input ============

  /**
   * Processa o texto de input, dividindo em sentenças.
   * Limpa seleções anteriores ao processar novo texto.
   */
  const processText = useCallback(() => {
    const rawSentences = inputText.split(";");
    
    const processed = rawSentences
      .map((sentence) => sentence.trim())
      .filter((sentence) => sentence.length > 0)
      .map((text) => ({
        text,
        words: text.split(/\s+/),
      }));

    setSentences(processed);
    setSelectedWords({});
  }, [inputText]);

  /**
   * Limpa pontuação de uma palavra para envio à API.
   * Remove caracteres como .,!?()[]{}"'
   */
  const cleanWord = useCallback((rawWord: string): string => {
    return rawWord.replace(/[.,!?()[\]{}"']/g, "");
  }, []);

  /**
   * Seleciona uma palavra em uma sentença específica.
   * Substitui a seleção anterior da mesma sentença.
   */
  const selectWord = useCallback((rawWord: string, sentenceIdx: number, wordIdx: number) => {
    const cleanWord = rawWord.replace(/[.,!?()[\]{}"']/g, "");
    
    setSelectedWords((prev) => ({
      ...prev,
      [sentenceIdx]: { word: cleanWord, wordIndex: wordIdx },
    }));
  }, []);

  /**
   * Verifica se uma palavra específica está selecionada.
   */
  const isWordSelected = useCallback(
    (sentenceIdx: number, wordIdx: number): boolean => {
      return selectedWords[sentenceIdx]?.wordIndex === wordIdx;
    },
    [selectedWords]
  );

  // ============ Handlers de API ============

  /**
   * Envia as palavras selecionadas para o backend.
   * Após sucesso, limpa o estado de input e mostra resultados.
   */
  const sendToBackend = useCallback(async () => {
    const payload: MiningPayload[] = Object.entries(selectedWords).map(
      ([sIdx, item]) => ({
        fullSentence: sentences[Number(sIdx)].text,
        wordToMine: item.word,
      })
    );

    setIsLoading(true);

    try {
      const data = await sentenceService.mineSentences(payload);
      setResults(data);
      
      // Limpa estados de input para focar nos resultados
      setSelectedWords({});
      setSentences([]);
      setInputText("");
      setSelectedDefinitions({});
    } catch (error) {
      console.error("Erro na requisição:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [selectedWords, sentences]);

  // ============ Handlers de Resultado ============

  /**
   * Seleciona uma definição específica para um resultado.
   */
  const selectDefinition = useCallback((resultIdx: number, defIdx: number) => {
    setSelectedDefinitions((prev) => ({
      ...prev,
      [resultIdx]: defIdx,
    }));
  }, []);

  /**
   * Verifica se uma definição específica está selecionada.
   */
  const isDefinitionSelected = useCallback(
    (resultIdx: number, defIdx: number): boolean => {
      return selectedDefinitions[resultIdx] === defIdx;
    },
    [selectedDefinitions]
  );

  /**
   * Prepara os dados finais para exportação ao Anki.
   * Inclui apenas as definições que foram selecionadas pelo usuário.
   */
  const prepareExportData = useCallback((): ExportData[] => {
    return results.map((res, i) => ({
      fullSentence: res.fullSentence,
      wordToMine: res.wordToMine,
      selectedDef:
        res.definition && selectedDefinitions[i] !== undefined
          ? res.definition[selectedDefinitions[i]]
          : null,
    }));
  }, [results, selectedDefinitions]);

  /**
   * Exporta os dados selecionados para o Anki via API.
   */
  const exportToAnki = useCallback(async () => {
    const finalData = prepareExportData();
    
    setIsLoading(true);

    try {
      await sentenceService.exportToAnki(finalData);
    } catch (error) {
      console.error("Erro na exportação:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [prepareExportData]);

  // ============ Handlers de Reset ============

  /**
   * Reseta todo o estado para iniciar uma nova mineração.
   */
  const reset = useCallback(() => {
    setResults([]);
    setSelectedDefinitions({});
    setInputText("");
    setSentences([]);
    setSelectedWords({});
  }, []);

  /**
   * Retorna ao estado inicial mantendo o input (para nova tentativa).
   */
  const goBack = useCallback(() => {
    setResults([]);
    setSelectedDefinitions({});
  }, []);

  return {
    // Estados
    inputText,
    sentences,
    selectedWords,
    isLoading,
    results,
    selectedDefinitions,
    
    // Estados computados
    hasResults,
    hasSentences,
    selectedWordsCount,
    
    // Setters
    setInputText,
    
    // Handlers de Input
    processText,
    selectWord,
    isWordSelected,
    
    // Handlers de API
    sendToBackend,
    
    // Handlers de Resultado
    selectDefinition,
    isDefinitionSelected,
    exportToAnki,
    prepareExportData,
    
    // Handlers de Reset
    reset,
    goBack,
  };
}
