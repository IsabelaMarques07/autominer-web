"use client";

import { useSentenceMining } from "@/app/hooks/useSentenceMining";
import {
  Header,
  TextInputSection,
  SentenceList,
  ResultsView,
  ExportPanel,
  SelectedWordsPanel,
  LoadingOverlay,
} from "@/app/components";

/**
 * Página principal do AutoMiner
 * 
 * Fluxo da aplicação:
 * 1. Usuário insere frases separadas por ponto e vírgula
 * 2. Clica em "Processar Frases" para visualizar as sentenças
 * 3. Seleciona palavras clicáveis em cada sentença
 * 4. Envia para API que busca definições no Cambridge Dictionary
 * 5. Seleciona a melhor definição para cada palavra
 * 6. Exporta cards prontos para o Anki
 */

export default function Page() {
  const {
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
    
    // Actions
    setInputText,
    processText,
    selectWord,
    sendToBackend,
    selectDefinition,
    exportToAnki,
    goBack,
  } = useSentenceMining();

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <main className="max-w-3xl mx-auto space-y-8">
        
        {/* Cabeçalho sempre visível */}
        <Header />

        {/* Tela de Input - visível apenas sem resultados */}
        {!hasResults && (
          <TextInputSection
            value={inputText}
            onChange={setInputText}
            onProcess={processText}
          />
        )}

        {/* Lista de Sentenças - visível quando processadas e sem resultados */}
        {hasSentences && !hasResults && (
          <SentenceList
            sentences={sentences}
            selectedWords={selectedWords}
            onWordClick={selectWord}
          />
        )}

        {/* Resultados da Mineração - visível quando há resultados */}
        {hasResults && (
          <>
            <ResultsView
              results={results}
              selectedDefinitions={selectedDefinitions}
              onDefinitionSelect={selectDefinition}
              onNewMining={goBack}
            />
            <ExportPanel
              onExport={exportToAnki}
              disabled={isLoading}
            />
          </>
        )}

        {/* Painel de Palavras Selecionadas - flutuante */}
        <SelectedWordsPanel
          selectedWords={selectedWords}
          isLoading={isLoading}
          onSend={sendToBackend}
        />

        {/* Overlay de Loading */}
        <LoadingOverlay isLoading={isLoading} />

      </main>
    </div>
  );
}