import { computed, inject, Service } from "@angular/core";
import { I18nService } from "../i18n/i18n.service";
import { SkillItem } from "../../types/SkillItem";
import {  SKILLS as SKILLS_PT } from "../../data/skills/skills.pt.data";
import {  SKILLS as SKILLS_EN } from "../../data/skills/skills.en.data";
import { ApdsChipOption } from "../../ui/filter-chips";

@Service()
export class SkillService {

    private readonly i18n = inject(I18nService);

    private readonly dataByLang: Record<string, SkillItem[]> = {
        pt: SKILLS_PT,
        'pt-BR': SKILLS_PT,
        en: SKILLS_EN,
        'en-US': SKILLS_EN,
    };

    readonly skills = computed<SkillItem[]>(() => {
        const currentLang = this.i18n.lang(); 
        console.log(this.dataByLang[currentLang])
        return this.dataByLang[currentLang] ?? SKILLS_PT;
    });

    readonly skillsOptions = computed<ApdsChipOption[]>(() => {
        return this.skills().map((skill) => ({
            value: skill.category,
            label: this.i18n.t(skill.category_i18n)
        }));
    });



}