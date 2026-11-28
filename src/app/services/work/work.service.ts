import { computed, inject, Service } from "@angular/core";
import { JobItem } from "../../types/JobItem";
import { JOB as JOB_PT } from "../../data/job/job.pt.data";
import { JOB as JOB_EN } from "../../data/job/job.en.data";
import { I18nService } from "../i18n/i18n.service";

@Service()
export class JobService {
    private readonly i18n = inject(I18nService);

    private readonly dataByLang: Record<string, JobItem[]> = {
        pt: JOB_PT,
        'pt-BR': JOB_PT,
        en: JOB_EN,
        'en-US': JOB_EN,
    };

    readonly jobs = computed<JobItem[]>(() => {
        // Ajuste para a propriedade/signal de idioma do seu I18nService (ex: this.i18n.lang() ou this.i18n.currentLang())
        const currentLang = this.i18n.lang(); 
        const list = this.dataByLang[currentLang] ?? JOB_PT;
        
        return list.toReversed();
    });

}
