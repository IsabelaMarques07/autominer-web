"use client";

import { useSentenceMining } from "@/app/hooks/useSentenceMining";
import {
  Header,
  TextInputSection,
  SentenceList,
  ResultsView,
  ExportPanel,
  CardPreview,
  ExportModal,
  ExportHistory,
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
    selectedImages,
    showPreview,
    showExportModal,
    exportHistory,
    
    // Estados computados
    hasResults,
    hasSentences,
    
    // Actions
    setInputText,
    processText,
    selectWord,
    sendToBackend,
    selectDefinition,
    toggleImageSelection,
    openPreview,
    closePreview,
    openExportModal,
    closeExportModal,
    exportWithDeckName,
    clearHistory,
    goBack,
  } = useSentenceMining();

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-800">
      <main className="max-w-3xl mx-auto space-y-8">
        
        {/* Cabeçalho sempre visível */}
        <Header />

        {/* Tela de Input - visível apenas sem resultados */}
        {!hasResults && (
          <>
            <TextInputSection
              value={inputText}
              onChange={setInputText}
              onProcess={processText}
            />
            
            {/* Histórico de Exportações */}
            <ExportHistory
              history={exportHistory}
              onClearHistory={clearHistory}
            />
          </>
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
        {hasResults && !showPreview && (
          <>
            <ResultsView
              results={results}
              selectedDefinitions={selectedDefinitions}
              selectedImages={selectedImages}
              onDefinitionSelect={selectDefinition}
              onToggleImage={toggleImageSelection}
              onNewMining={goBack}
            />
            <ExportPanel
              onPreview={openPreview}
              disabled={isLoading}
            />
          </>
        )}

        {/* Preview dos Cards - visível quando showPreview é true */}
        {showPreview && (
          <CardPreview
            cards={results.map((res, i) => ({
              fullSentence: res.fullSentence,
              wordToMine: res.wordToMine,
              selectedDef:
                res.definition && selectedDefinitions[i] !== undefined
                  ? res.definition[selectedDefinitions[i]]
                  : null,
              selectedImages: res.imageMeaningUrl && selectedImages[i]
                ? selectedImages[i].map(imgIdx => res.imageMeaningUrl![imgIdx])
                : null
            }))}
            onExport={openExportModal}
            onBack={closePreview}
          />
        )}

        {/* Painel de Palavras Selecionadas - flutuante */}
        <SelectedWordsPanel
          selectedWords={selectedWords}
          isLoading={isLoading}
          onSend={sendToBackend}
        />

        {/* Overlay de Loading */}
        <LoadingOverlay isLoading={isLoading} />

        {/* Modal de Exportação */}
        <ExportModal
          isOpen={showExportModal}
          onClose={closeExportModal}
          onExport={exportWithDeckName}
          cardCount={results.filter((_, i) => 
            selectedDefinitions[i] !== undefined
          ).length}
        />

      </main>
    </div>
  );
}