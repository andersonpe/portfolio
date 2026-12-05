import { computed, inject, Service, signal } from "@angular/core";
import { MENU } from "../../data/menu/menu.data";
import { MenuItem } from "../../types/MenuItem";
import { LocalizedRouterService } from "../localized-routes/localized-routes.service";

@Service()
export class MenuService {
    // postService = inject()
    private menuOpen = signal(false);

    readonly isOpen = this.menuOpen.asReadonly();

    close() {
        this.menuOpen.update(valor => !valor);
    }

    readonly menu = computed<MenuItem[]>(() => {
        return MENU;
    });
}