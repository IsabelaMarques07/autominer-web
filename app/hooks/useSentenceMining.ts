"use client";

import { useState, useCallback } from "react";
import {
  MinedSentence,
  SelectedWordsMap,
  SelectedDefinitionsMap,
  SelectedImagesMap,
  ExportData,
  MiningPayload,
  ProcessedSentence,
  ExportedCard,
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
  const [selectedImages, setSelectedImages] = useState<SelectedImagesMap>({});
  const [showPreview, setShowPreview] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportHistory, setExportHistory] = useState<ExportedCard[]>([]);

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
   * Seleciona ou desseleciona uma imagem para um resultado.
   */
  const toggleImageSelection = useCallback((resultIdx: number, imageIdx: number) => {
    setSelectedImages((prev) => {
      const currentSelection = prev[resultIdx] || [];
      const isSelected = currentSelection.includes(imageIdx);
      
      if (isSelected) {
        // Remove a imagem da seleção
        return {
          ...prev,
          [resultIdx]: currentSelection.filter(idx => idx !== imageIdx)
        };
      } else {
        // Adiciona a imagem à seleção
        return {
          ...prev,
          [resultIdx]: [...currentSelection, imageIdx].sort()
        };
      }
    });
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
   * Verifica se uma imagem específica está selecionada.
   */
  const isImageSelected = useCallback(
    (resultIdx: number, imageIdx: number): boolean => {
      return (selectedImages[resultIdx] || []).includes(imageIdx);
    },
    [selectedImages]
  );

  /**
   * Prepara os dados finais para exportação ao Anki.
   * Inclui apenas as definições e imagens que foram selecionadas pelo usuário.
   */
  const prepareExportData = useCallback((): ExportData[] => {
    return results.map((res, i) => {
      const selectedDef = res.definition && selectedDefinitions[i] !== undefined
        ? res.definition[selectedDefinitions[i]]
        : null;
      
      const selectedImageUrls = res.imageMeaningUrl && selectedImages[i]
        ? selectedImages[i].map(imgIdx => res.imageMeaningUrl![imgIdx])
        : null;
      
      return {
        fullSentence: res.fullSentence,
        wordToMine: res.wordToMine,
        selectedDef,
        selectedImages: selectedImageUrls
      };
    });
  }, [results, selectedDefinitions, selectedImages]);

  /**
   * Exporta os dados selecionados para o Anki via API.
   */
  const exportToAnki = useCallback(async (deckName?: string) => {
    const finalData = prepareExportData();
    
    setIsLoading(true);

    try {
      await sentenceService.exportToAnki(finalData, deckName);
    } catch (error) {
      console.error("Erro na exportação:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [prepareExportData]);

  /**
   * Abre o preview dos cards.
   */
  const openPreview = useCallback(() => {
    setShowPreview(true);
  }, []);

  /**
   * Fecha o preview dos cards.
   */
  const closePreview = useCallback(() => {
    setShowPreview(false);
  }, []);

  /**
   * Abre o modal de exportação.
   */
  const openExportModal = useCallback(() => {
    setShowExportModal(true);
  }, []);

  /**
   * Fecha o modal de exportação.
   */
  const closeExportModal = useCallback(() => {
    setShowExportModal(false);
  }, []);

  // ============ Handlers de Reset ============

  /**
   * Reseta todo o estado para iniciar uma nova mineração.
   */
  const reset = useCallback(() => {
    setResults([]);
    setSelectedDefinitions({});
    setSelectedImages({});
    setInputText("");
    setSentences([]);
    setSelectedWords({});
    setShowPreview(false);
    setShowExportModal(false);
  }, []);

  /**
   * Retorna ao estado inicial mantendo o input (para nova tentativa).
   */
  const goBack = useCallback(() => {
    setResults([]);
    setSelectedDefinitions({});
    setSelectedImages({});
  }, []);

  /**
   * Exporta com nome do deck personalizado.
   */
  const exportWithDeckName = useCallback(async (deckName: string) => {
    const finalData = prepareExportData();
    
    await exportToAnki(deckName);
    
    // Adicionar ao histórico
    const newHistoryItems: ExportedCard[] = finalData.map((card, index) => ({
      id: `${Date.now()}_${index}`,
      exportedAt: new Date(),
      deckName,
      card
    }));
    
    setExportHistory(prev => [...newHistoryItems, ...prev].slice(0, 50)); // Manter apenas os 50 mais recentes
    
    closeExportModal();
    closePreview();
    
    // Retornar à tela inicial
    reset();
  }, [exportToAnki, closeExportModal, closePreview, prepareExportData, reset]);

  /**
   * Limpa o histórico de exportação.
   */
  const clearHistory = useCallback(() => {
    setExportHistory([]);
  }, []);

  return {
    // Estados
    inputText,
    sentences,
    selectedWords,
    isLoading,
    results,
    selectedDefinitions,
    selectedImages,
    showPreview,
    showExportModal,
    exportHistory,
    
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
    toggleImageSelection,
    isImageSelected,
    exportToAnki,
    prepareExportData,
    
    // Handlers de Preview e Modal
    openPreview,
    closePreview,
    openExportModal,
    closeExportModal,
    exportWithDeckName,
    
    // Handlers de Histórico
    clearHistory,
    
    // Handlers de Reset
    reset,
    goBack,
  };
}
