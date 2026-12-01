import { inject, Pipe, PipeTransform } from "@angular/core";
import { I18nService } from "../services/i18n/i18n.service";

@Pipe({
  name: 'dateDuration',
  standalone: true,
  pure: false, // Permite atualizar automaticamente ao trocar o idioma no I18nService
})
export class DateDurationPipe implements PipeTransform {
  private readonly i18n = inject(I18nService);

  transform<T extends Record<string, any>>(
    items: T[] | null | undefined,
    startKey: keyof T = 'startDate',
    endKey: keyof T = 'endDate',
    inclusive = true
  ): string {
    if (!items || !items.length) {
      return '';
    }

    let minMonths = Infinity;
    let maxMonths = -Infinity;

    for (const item of items) {
      const startRaw = String(item[startKey] ?? '').trim();
      const endRaw = String(item[endKey] ?? '').trim();

      const startScore = this.toTotalMonths(startRaw, false);
      if (startRaw && startScore > 0 && startScore < minMonths) {
        minMonths = startScore;
      }

      if (startRaw && startScore > 0) {
        const endScore = this.toTotalMonths(endRaw, true);
        if (endScore > 0 && endScore > maxMonths) {
          maxMonths = endScore;
        }
      }
    }

    if (minMonths === Infinity || maxMonths === -Infinity || maxMonths < minMonths) {
      return '';
    }

    const totalMonths = maxMonths - minMonths + (inclusive ? 1 : 0);
    return this.formatDuration(totalMonths);
  }

  private toTotalMonths(value: string, allowEmptyAsNow: boolean): number {
    if (
      (allowEmptyAsNow && !value) ||
      /^(atualmente|atual|present|presente|hoje|current)$/i.test(value)
    ) {
      const now = new Date();
      return now.getFullYear() * 12 + (now.getMonth() + 1);
    }

    const [monthStr, yearStr] = value.split('/');
    const month = Number(monthStr);
    const year = Number(yearStr);

    if (!month || !year || isNaN(month) || isNaN(year)) {
      return 0;
    }

    return year * 12 + month;
  }

  private formatDuration(totalMonths: number): string {
    if (totalMonths <= 0) return '';

    // Verifica se o idioma atual é inglês (ajuste para a propriedade do seu I18nService)
    const currentLang = String(this.i18n.lang()).toLowerCase();
    const isEn = currentLang.startsWith('en');

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    const parts: string[] = [];

    if (years > 0) {
      if (isEn) {
        parts.push(years === 1 ? '1 year' : `${years} years`); // ou '1 year' / 'years'
      } else {
        parts.push(years === 1 ? '1 ano' : `${years} anos`);
      }
    }

    if (months > 0) {
      if (isEn) {
        parts.push(months === 1 ? '1 month' : `${months} months`); // ou '1 month' / 'months'
      } else {
        parts.push(months === 1 ? '1 mês' : `${months} meses`);
      }
    }

    return parts.join(isEn ? ' and ' : ' e ');
  }
}