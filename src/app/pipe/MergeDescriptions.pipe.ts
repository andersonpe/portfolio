import { Pipe, PipeTransform } from "@angular/core";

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