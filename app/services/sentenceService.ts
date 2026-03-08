import { MinedSentence, MiningPayload, ExportData } from "@/app/types";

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

  constructor(baseUrl: string = "http://localhost:8080") {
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
   * @throws Error se a requisição falhar
   */
  async exportToAnki(data: ExportData[]): Promise<void> {
    const response = await fetch(`${this.baseUrl}/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Erro na exportação: ${response.status} ${response.statusText}`);
    }
  }
}

/** Instância singleton padrão do serviço */
export const sentenceService = new SentenceService();
