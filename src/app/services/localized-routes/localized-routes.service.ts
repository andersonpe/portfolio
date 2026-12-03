import { Injectable, inject } from '@angular/core';
import { ROUTE_SLUGS, RouteKey, Lang } from '../../routes/route-slugs';
import { I18nService } from '../i18n/i18n.service';
import { ActivatedRouteSnapshot, Router } from '@angular/router';


@Injectable({ providedIn: 'root' })
export class LocalizedRouterService {
  private readonly i18n = inject(I18nService);
  private readonly router = inject(Router);

  /** Retorna o array de segmentos para usar em [routerLink] */
  commands(routeKey: RouteKey, lang: Lang = this.i18n.lang()): string[] {
    const slug = ROUTE_SLUGS[routeKey][lang];
    return slug ? ['/', slug] : ['/'];
  }

  /** Retorna a string do path (útil para href, canonical, etc.) */
  path(routeKey: RouteKey, lang: Lang = this.i18n.lang()): string {
    const slug = ROUTE_SLUGS[routeKey][lang];
    return slug ? `/${slug}` : '/';
  }

  syncCurrentRouteToLang(lang: Lang): void {
    const deepest = this.getDeepestSnapshot(this.router.routerState.snapshot.root);
    const routeKey = deepest.data['routeKey'] as RouteKey | undefined;

    if (!routeKey) return;

    const targetSlug = ROUTE_SLUGS[routeKey][lang];
    const currentPathname = this.router.url.split('?')[0].split('#')[0];
    const targetPath = targetSlug ? `/${targetSlug}` : '/';

    if (currentPathname === targetPath) return;

    this.router.navigate(targetSlug ? ['/', targetSlug] : ['/'], {
      queryParams: deepest.queryParams,
      fragment: deepest.fragment ?? undefined,
    });
  }

  private getDeepestSnapshot(snapshot: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    let current = snapshot;
    while (current.firstChild) {
      current = current.firstChild;
    }
    return current;
  }
}