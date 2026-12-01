import { computed, inject, Service } from "@angular/core";
import { EDUCATION as EDUCATION_PT } from "../../data/education/education.pt.data";
import { EDUCATION as EDUCATION_EN } from "../../data/education/education.en.data";
import { EducationItem } from "../../types/EducationItem";
import { I18nService } from "../i18n/i18n.service";

@Service()
export class EducationService {
    
    private readonly i18n = inject(I18nService);

    private readonly dataByLang: Record<string, EducationItem[]> = {
        pt: EDUCATION_PT,
        'pt-BR': EDUCATION_PT,
        en: EDUCATION_EN,
        'en-US': EDUCATION_EN,
    };

    readonly education = computed<EducationItem[]>(() => {
        const currentLang = this.i18n.lang(); 
        const list = this.dataByLang[currentLang] ?? EDUCATION_PT;
        return list;
    });
}