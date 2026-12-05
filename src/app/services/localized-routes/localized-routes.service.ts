import { Injectable, inject } from '@angular/core';
import { ROUTE_SLUGS, RouteKey, Lang } from '../../routes/route-slugs';
import { I18nService } from '../i18n/i18n.service';
import { ActivatedRouteSnapshot, Params, Router } from '@angular/router';

export type RouteParamTranslator = (
  currentParams: Params,
  targetLang: Lang
) => Params;

@Injectable({ providedIn: 'root' })
export class LocalizedRouterService {
  private readonly i18n = inject(I18nService);
  private readonly router = inject(Router);
  private readonly paramTranslators = new Map<RouteKey, RouteParamTranslator>();

  /** Registra como traduzir os parâmetros de uma rota específica */
  registerParamTranslator(routeKey: RouteKey, translator: RouteParamTranslator): void {
    this.paramTranslators.set(routeKey, translator);
  }

  /** Remove o tradutor quando necessário (ex.: ao sair do componente) */
  unregisterParamTranslator(routeKey: RouteKey): void {
    this.paramTranslators.delete(routeKey);
  }

  /** Retorna o array de segmentos para usar em [routerLink] */
  commands(routeKey: RouteKey, lang: Lang = this.i18n.lang(), routeParams: Params = {}): string[] {
    const baseSlug = ROUTE_SLUGS[routeKey][lang];
    const baseSegments = baseSlug ? ['/', ...baseSlug.split('/').filter(Boolean)] : ['/'];

    const paramValues = Object.values(routeParams).filter(
      (v): v is string => typeof v === 'string' && v.length > 0
    );

    return [...baseSegments, ...paramValues];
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

    const translator = this.paramTranslators.get(routeKey);
    const nextParams = translator ? translator(deepest.params, lang) : deepest.params;

    const targetCommands = this.commands(routeKey, lang, nextParams);
    const targetPath = '/' + targetCommands.slice(1).join('/');
    const currentPathname = this.router.url.split('?')[0].split('#')[0];

    if (currentPathname === targetPath) return;

    this.router.navigate(targetCommands, {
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