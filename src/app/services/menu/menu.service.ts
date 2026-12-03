import { computed, inject, Service } from "@angular/core";
import { MENU } from "../../data/menu/menu.data";
import { MenuItem } from "../../types/MenuItem";
import { LocalizedRouterService } from "../localized-routes/localized-routes.service";

@Service()
export class MenuService {
    // postService = inject()
    

    readonly menu = computed<MenuItem[]>(() => {
        return MENU;
    });
}