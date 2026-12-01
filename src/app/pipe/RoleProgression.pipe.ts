import { inject, Pipe, PipeTransform } from "@angular/core";
import { I18nService } from "../services/i18n/i18n.service";

@Pipe({
  name: 'roleProgression',
  standalone: true,
})
export class RoleProgressionPipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform<T extends Record<string, any>>(
    items: T[] | null | undefined,
    titleKey: keyof T = 'title',
    startKey: keyof T = 'startDate',
    endKey: keyof T = 'endDate',
    separator = ', ',
    currentLabel = 'Atualmente'
  ): string {
    if (!items || items.length <= 1) {
      return '';
    }

    const isEn = String(this.i18n.lang()).toLowerCase().startsWith('en');
    currentLabel = isEn ? 'Present' : 'Atualmente';

    const titles = items.map((item) => String(item[titleKey] ?? '').trim());

    // Encontra as palavras que aparecem em TODOS os títulos (ex: "Desenvolvedor")
    const wordSets = titles.map((t) => new Set(t.split(/\s+/)));
    const commonWords = new Set(
      [...(wordSets.at(0) ?? [])].filter((word) =>
        wordSets.every((set) => set.has(word))
      )
    );

    return items
      .map((item, index) => {
        const rawTitle = titles.at(index) ?? '';

        // Remove palavras repetidas em todos os cargos
        const filteredTitle = rawTitle
          .split(/\s+/)
          .filter((word) => !commonWords.has(word))
          .join(' ')
          .trim();

        const cleanTitle = filteredTitle || rawTitle;

        const startRaw = String(item[startKey] ?? '').trim();
        const endRaw = String(item[endKey] ?? '').trim();

        const startYear = this.extractYear(startRaw, false, currentLabel);
        // Se endDate estiver vazio (e houver startDate), assume 'Atualmente'
        const endYear = startRaw
          ? this.extractYear(endRaw, true, currentLabel)
          : '';

        const period =
          startYear && endYear && startYear !== endYear
            ? `${startYear}–${endYear}`
            : startYear || endYear;

        return period ? `${cleanTitle} (${period})` : cleanTitle;
      })
      .filter(Boolean)
      .join(separator);
  }

  private extractYear(
    value: string,
    allowEmptyAsCurrent: boolean,
    currentLabel: string
  ): string {
    const trimmed = value.trim();

    if (allowEmptyAsCurrent && !trimmed) {
      return currentLabel;
    }

    if (!trimmed) return '';

    if (/^(atualmente|atual|present|presente|hoje|current)$/i.test(trimmed)) {
      return currentLabel;
    }

    const [, yearStr] = trimmed.split('/');
    return yearStr?.trim() || trimmed;
  }
}
