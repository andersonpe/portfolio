import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'dateRange',
  standalone: true,
})
export class DateRangePipe implements PipeTransform {
  
    transform<T extends Record<string, any>>(
        items: T[] | null | undefined,
        startKey: keyof T = 'startDate',
        endKey: keyof T = 'endDate',
        separator = ' - ',
        currentLabel = 'Atualmente'
    ): string {
    
    if (!items || !items.length) {
        return '';
    }

    let minDate = { raw: '', score: Infinity };
    let maxDate = { raw: '', score: -Infinity };

    for (const item of items) {
      const startRaw = String(item[startKey] ?? '').trim();
      const rawEndValue = String(item[endKey] ?? '').trim();
      
      // Se endDate estiver vazio, assume 'Atualmente'
      const endRaw = rawEndValue || currentLabel;

      const startScore = this.parseMonthYear(startRaw);
      if (startRaw && startScore > 0 && startScore < minDate.score) {
        minDate = { raw: startRaw, score: startScore };
      }

      // Só avalia o endDate se o registro tiver uma data inicial válida
      if (startRaw) {
        const endScore = this.parseMonthYear(endRaw);
        if (endScore > 0 && endScore > maxDate.score) {
          maxDate = { raw: endRaw, score: endScore };
        }
      }
    }

    if (!minDate.raw && !maxDate.raw) return '';
    if (minDate.raw === maxDate.raw) return minDate.raw;

    return `${minDate.raw}${separator}${maxDate.raw}`;
  }

  private parseMonthYear(value: string): number {
    if (/^(atualmente|atual|present|presente|hoje|current)$/i.test(value)) {
      return Number.MAX_SAFE_INTEGER;
    }

    const [monthStr, yearStr] = value.split('/');
    const month = Number(monthStr);
    const year = Number(yearStr);

    if (!month || !year || isNaN(month) || isNaN(year)) {
      return 0;
    }

    return year * 12 + month;
  }
}

