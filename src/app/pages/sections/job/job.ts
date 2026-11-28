import { ChangeDetectionStrategy, Component, inject, Pipe, PipeTransform } from "@angular/core";
import { AdsTranslatePipe, I18nService } from "../../../services/i18n/i18n.service";
import { JobService } from "../../../services/work/work.service";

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



interface GroupedTopic {
  boldLabel: string;
  bodies: string[];
}

@Pipe({
  name: 'mergeDescriptions',
  standalone: true,
})
export class MergeDescriptionsPipe implements PipeTransform {
  /**
   * @param roles Array de cargos da empresa
   * @param key Propriedade com o array de strings HTML (padrão: 'descriptionHTML')
   * @param reverseOrder Se true, inicia pelos cargos mais recentes
   * @param joinSeparator Separador usado ao unir descrições da mesma chave (padrão: ' ')
   */
  transform<T extends Record<string, any>>(
    roles: T[] | null | undefined,
    key: keyof T = 'descriptionHTML',
    reverseOrder = false,
    joinSeparator = ' '
  ): string[] {
    if (!roles || !roles.length) {
      return [];
    }

    const orderedRoles = reverseOrder ? [...roles].reverse() : roles;

    const allDescriptions = orderedRoles
      .flatMap((role) => (Array.isArray(role[key]) ? role[key] : []))
      .map((item) => String(item).trim())
      .filter(Boolean);

    const grouped = new Map<string, GroupedTopic>();
    const standaloneItems: string[] = [];

    for (const desc of allDescriptions) {
      const match = desc.match(/^<b>(.*?)<\/b>\s*(.*)$/i);

      if (match) {
        const boldLabel = match.at(1)?.trim() ?? '';
        let body = match.at(2)?.trim() ?? '';

        // Garante pontuação final antes de juntar com outro texto
        if (body && !/[.!?]$/.test(body)) {
          body += '.';
        }

        // Normaliza a chave (sem dois-pontos finais e em minúsculo)
        const normalizedKey = boldLabel.replace(/:$/, '').toLowerCase();

        const existing = grouped.get(normalizedKey);
        if (existing) {
          // Capitaliza a primeira letra a partir da segunda frase unida
          const capitalizedBody = this.capitalizeFirst(body);
          if (capitalizedBody && !existing.bodies.includes(capitalizedBody)) {
            existing.bodies.push(capitalizedBody);
          }
        } else {
          grouped.set(normalizedKey, {
            boldLabel,
            bodies: body ? [body] : [],
          });
        }
      } else if (!standaloneItems.includes(desc)) {
        standaloneItems.push(desc);
      }
    }

    const mergedResults = Array.from(grouped.values()).map(
      ({ boldLabel, bodies }) => `<b>${boldLabel}</b> ${bodies.join(joinSeparator)}`.trim()
    );

    return [...mergedResults, ...standaloneItems];
  }

  private capitalizeFirst(text: string): string {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}


@Component({
  selector: 'apds-job',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ 
    AdsTranslatePipe,
    PluckJoinPipe,
    DateRangePipe,
    DateDurationPipe,
    RoleProgressionPipe,
    MergeDescriptionsPipe
  ],
  templateUrl: 'job.html',
})
export class Job {
  protected readonly i18n = inject(I18nService);
  protected readonly jobService = inject(JobService);
  
  readonly job = this.jobService.jobs;
}


