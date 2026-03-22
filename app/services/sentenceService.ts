import { MinedSentence, MiningPayload, ExportData } from "@/app/types";
import { Package, Deck, Note, Model, Field, Card } from 'anki-apkg-generator';

/**
 * Serviço de comunicação com a API backend do AutoMiner
 * 
 * Esta classe encapsula todas as chamadas HTTP ao backend Java/Spring Boot,
 * fornecendo métodos tipados e tratamento padronizado de erros.
 * 
 * @example
 * const service = new SentenceService();
 * const results = await service.mineSentences(payload);
 */
export class SentenceService {
  /** URL base da API backend */
  private readonly baseUrl: string;

  constructor(baseUrl: string = "https://autominer-1j9m.onrender.com/") {
    this.baseUrl = baseUrl;
  }

  /**
   * Envia sentenças e palavras selecionadas para mineração.
   * O backend consulta o Cambridge Dictionary e retorna as definições.
   * 
   * @param payload Array de sentenças com palavras a serem mineradas
   * @returns Array de resultados com definições
   * @throws Error se a requisição falhar
   */
  async mineSentences(payload: MiningPayload[]): Promise<MinedSentence[]> {
    const response = await fetch(`${this.baseUrl}/sentence`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Erro na API: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Exporta os dados finais para geração de cards no Anki.
   * 
   * @param data Array de dados prontos para exportação
   * @param deckName Nome personalizado para o deck (opcional)
   * @throws Error se a requisição falhar
   */

async exportToAnki(data: ExportData[], deckName: string = "My English Mining Deck"): Promise<void> {
  try {
    console.log("Dados recebidos para exportação:", data); // O seu print aqui
  console.log("Quantidade de itens:", data.length);
    // 1. Configurar o Modelo do Cartão (CSS e Templates)
    const card = new Card();
    card.setCss(' .card { font-family: arial; font-size: 20px; text-align: center; color: black; background-color: white; }')
        .setTemplates([
          {
            name: 'Card 1',
            qfmt: '{{Question}}',
            afmt: '{{FrontSide}}<hr id="answer">{{Answer}}',
          },
        ]);

    const model = new Model(card);
    model.setName('_')
    .setSticky(true)
         .setFields([
           new Field('Question').setOrd(0),
           new Field('Answer').setOrd(1)
         ]);

    // 2. Criar o Deck com nome personalizado
const deck = new Deck(deckName, deckName);

  // 3. Adicionar as Notas
  data.forEach((item, index) => {
    const highlightedSentence = item.fullSentence.replace(
      new RegExp(`(${item.wordToMine})`, 'gi'),
      '<b style="color: #007bff;">$1</b>'
    );

    const note = new Note(model);
    note.setName(Date.now().toString() + '_' + index); // ID único para cada nota
    
    // 1. Gerar um timestamp único para esta nota específica
    const uniqueId = Date.now() + index;

    // 2. Adicionar o ID invisível no verso (Answer)
    // O Anki ignora a tag <span style="display:none"> na exibição, 
    // mas a usa para diferenciar as notas na importação.
    
    // Construir o verso com definição e imagens
    let backsideContent = item.selectedDef || "Sem definição";
    
    // Adicionar imagens selecionadas se existirem
    if (item.selectedImages && item.selectedImages.length > 0) {
      const imageTags = item.selectedImages
        .map(imageUrl => `<img src="${imageUrl}" style="max-width: 300px; max-height: 200px; margin: 5px 0;">`)
        .join('<br>');
      backsideContent += `<br><br>${imageTags}`;
    }

    note.setFieldsValue([
      highlightedSentence,
      backsideContent
    ]);

    // 3. Garantir que a nota tenha o ID único no objeto
    (note as any).id = uniqueId;

    //note.setTags([`mining_${uniqueId}`]);
    deck.addNote(note);
    console.log(deck);
  });

    // 4. Gerar o Pacote
    const pkg = new Package(deck);
    
    // Diferente do exemplo de Node.js, no Browser geramos um Blob/Buffer
    const zip: any = await pkg.writeToFile(); 

    // 5. Disparar o Download no Navegador
    const blob = new Blob([zip], { type: 'application/apkg' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    const fileName = data.length === 1 ? `${data[0].wordToMine}.apkg` : 'anki_export.apkg';
    
    link.href = url;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    
    // Limpeza
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

  } catch (error) {
    console.error("Erro na exportação com anki-apkg-generator:", error);
    throw new Error("Falha ao gerar o arquivo .apkg. Verifique o console.");
  }
}
}

/** Instância singleton padrão do serviço */
export const sentenceService = new SentenceService();
