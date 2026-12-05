import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'pluckJoin',
  standalone: true,
})
export class PluckJoinPipe implements PipeTransform {
  /**
   * @param items Array de objetos
   * @param key Nome da propriedade a ser extraída
   * @param separator Separador entre os itens (padrão: ' -> ')
   * @param deduplicateWords Remove palavras repetidas do primeiro item a partir do segundo
   */
  transform<T extends Record<string, any>>(
    items: T[] | null | undefined,
    key: keyof T,
    separator = ' → ',
    deduplicateWords = true
  ): string {
    if (!items || !items.length) {
      return '';
    }

    const values = items
      .map((item) => String(item[key] ?? '').trim())
      .filter(Boolean);

    if (!values.length) return '';

    // Palavras presentes no primeiro item (ex: ['Desenvolvedor', 'III'])
    // const firstItemWords = new Set(values[0].split(/\s+/));
    const firstItemWords = new Set((values.at(0) ?? '').split(/\s+/));

    const processed = values.map((val, index) => {
      // Mantém o primeiro item intacto
      if (index === 0 || !deduplicateWords) {
        return val;
      }

      // A partir do segundo item, remove palavras que já estavam no primeiro
      const remainingWords = val
        .split(/\s+/)
        .filter((word) => !firstItemWords.has(word));

      return remainingWords.join(' ').trim();
    });

    // Remove duplicatas idênticas (ex: se 'Remoto' aparecer 2x) e strings vazias
    return [...new Set(processed.filter(Boolean))].join(separator);
  }
}