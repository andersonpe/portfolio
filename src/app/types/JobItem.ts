import { RoleItem } from "./RoleItem";

export interface JobItem {
    company: string;
    location: string;
    roles: RoleItem[];
}