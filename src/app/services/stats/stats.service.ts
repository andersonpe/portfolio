import { Service } from "@angular/core";
import { STATS } from "../../data/stats/stats.data";
import { JOB } from "../../data/job/job.pt.data";
import { StatsItem } from "../../types/StatsItem";

@Service()
export class StatsService {

    private calcExperience(inclusive: boolean = true): string {

        const toTotalMonths = function(value: string, allowEmptyAsNow: boolean): number {
            const trimmed = value.trim();

            if (
                (allowEmptyAsNow && !trimmed) ||
                /^(atualmente|atual|present|presente|hoje|current)$/i.test(trimmed)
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

        if (!JOB || !JOB.length) {
            return '0';
        }

        // 1. Extrai todos os cargos de todas as empresas em uma única lista
        const allRoles = JOB.flatMap((company) => company.roles ?? []);

        // 2. Converte cada cargo em um intervalo [início, fim] em meses
        const intervals: { start: number; end: number }[] = [];

        for (const role of allRoles) {
            const start = toTotalMonths(role.startDate, false);
            if (start <= 0) continue;

            const end = toTotalMonths(role.endDate ?? '', true);
            if (end >= start) {
            intervals.push({ start, end });
            }
        }

        if (!intervals.length) {
            return '0';
        }

        // 3. Ordena cronologicamente e mescla períodos sobrepostos (ex: dois empregos ao mesmo tempo)
        intervals.sort((a, b) => a.start - b.start);

        const merged: { start: number; end: number }[] = [];

        for (const current of intervals) {
            const last = merged.at(-1);

            if (last && current.start <= last.end + (inclusive ? 1 : 0)) {
            last.end = Math.max(last.end, current.end);
            } else {
            merged.push({ ...current });
            }
        }

        // 4. Soma o total de meses líquidos de toda a carreira
        const totalMonths = merged.reduce(
            (sum, item) => sum + (item.end - item.start + (inclusive ? 1 : 0)),
            0
        );

        // 5. Retorna 'X' se for inteiro exato ou 'X+' se tiver meses extras
        const years = Math.floor(totalMonths / 12);
        const remainingMonths = totalMonths % 12;

        if (years === 0) {
            return remainingMonths > 0 ? '< 1' : '0';
        }

        return remainingMonths > 0 ? `${years}+` : `${years}`;
    }

    public getData(): StatsItem[] {
        STATS.forEach((s: StatsItem) => {
            if (s.dynamic && 'anos de experiência' === s.level) {
                s.item = this.calcExperience();
            }
        });
        return STATS;
    }
    
}