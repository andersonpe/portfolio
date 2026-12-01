import { computed, inject, Service } from "@angular/core";
import { LANGUAGES as LANGUAGES_PT } from "../../data/languages/languages.pt.data";
import { LANGUAGES as LANGUAGES_EN } from "../../data/languages/languages.en.data";
import { EducationItem } from "../../types/EducationItem";
import { I18nService } from "../i18n/i18n.service";
import { LanguageItem } from "../../types/LanguageItem";

@Service()
export class LanguagesService {
    
    private readonly i18n = inject(I18nService);

    private readonly dataByLang: Record<string, LanguageItem[]> = {
        pt: LANGUAGES_PT,
        'pt-BR': LANGUAGES_PT,
        en: LANGUAGES_EN,
        'en-US': LANGUAGES_EN,
    };

    readonly languages = computed<LanguageItem[]>(() => {
        const currentLang = this.i18n.lang(); 
        const list = this.dataByLang[currentLang] ?? LANGUAGES_PT;
        return list;
    });
}