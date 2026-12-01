import { LanguageCourseItem } from "./LanguageCourseItem";

export interface LanguageItem {
    id: string;
    name: string;
    courses: LanguageCourseItem[];
}
