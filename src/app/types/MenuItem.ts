import { RouteKey } from "../routes/route-slugs";

export interface MenuItem { 
    label: string;
    key: RouteKey; 
    // fragment?: string; 
    // link: string; 
}