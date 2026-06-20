/* ==================================================
   JUKO — Helper multi-langue pour contenus de jeux (SERVER)
   ==================================================
   Version server : autonome, pas de dépendance à i18n client.
*/

export type Locale = 'fr' | 'en' | 'es' | 'de' | 'pt' | 'it';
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
    const firstDefined = Object.values(s).find((v): v is T => v !== undefined) as T;
    return (s[locale] ?? s.en ?? s.fr ?? firstDefined) as T;
}

/**
 * Variante pour les datasets segmentés par catégorie.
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
