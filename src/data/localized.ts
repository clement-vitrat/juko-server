/* ==================================================
   JUKO — Helper multi-langue pour contenus de jeux
   ==================================================
   Tous les fichiers de données peuvent maintenant exporter un objet
   { fr: [...], en: [...], es: [...], ... } et utiliser ce helper
   pour récupérer la bonne version selon la langue active.

   Fallback automatique : si la langue demandée est manquante,
   on retourne en EN. Si EN manque aussi, on retourne FR.

   USAGE :
     import { pickLocale } from '../data/localized';
     import { QUIZ_DATA } from '../data/quiz';

     const locale = useLocale(); // 'fr' | 'en' | ...
     const data = pickLocale(QUIZ_DATA, locale); // -> tableau dans la bonne langue
*/

import type { Locale } from '../i18n';

export type LocaleCode = Locale;
export type LocalizedSet<T> = Partial<Record<Locale, T>>;

/**
 * Retourne le contenu localisé pour la langue demandée.
 * Fallback : locale demandée → en → fr → premier disponible.
 */
export function pickLocale<T>(set: LocalizedSet<T> | T, locale: LocaleCode): T {
    // Si ce n'est pas un set localisé, on retourne tel quel (compat legacy)
    if (!set || typeof set !== 'object' || Array.isArray(set)) {
        return set as T;
    }
    const s = set as LocalizedSet<T>;
    if (!('fr' in s) && !('en' in s)) {
        return set as T;
    }
    const firstDefined = Object.values(s).find((v): v is T => v !== undefined);
    return s[locale] ?? s.en ?? s.fr ?? firstDefined;
}

/**
 * Variante pour les datasets segmentés par catégorie.
 * Ex: QUESTIONS_MOST_LIKELY = { fr: { party: [...], hot: [...] }, en: {...} }
 */
export function pickLocaleCategory<TCategory>(
    set: LocalizedSet<Record<string, TCategory>> | Record<string, TCategory>,
    locale: LocaleCode,
    category: string,
    fallbackCategory: string = 'party'
): TCategory | undefined {
    const data = pickLocale(set as any, locale) as Record<string, TCategory> | undefined;
    if (!data) return undefined;
    return data[category] ?? data[fallbackCategory] ?? Object.values(data)[0];
}
