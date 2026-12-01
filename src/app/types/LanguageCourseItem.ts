import { LanguageCourseDocument } from "./LanguageCourseDocument";

export interface LanguageCourseItem {
    level: string;
    institution?: string;
    date?: string;
    description?: string;
    documents?: LanguageCourseDocument[];
} 