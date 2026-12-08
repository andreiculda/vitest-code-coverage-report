/**
 * Where the viewer loads its data from. URLs are relative to the page, so the viewer works both at the
 * root of the CLI server and when a static export is served from a sub-path (e.g. `/coverage/`).
 *
 * A static export (`code-coverage-report --export <dir>`) marks its index.html with
 * `<meta name="coverage-report-mode" content="static">` and ships plain files instead of `__cov/*` endpoints.
 */
export function isStaticReport(): boolean {
    if (typeof document === 'undefined') return false
    return document.querySelector('meta[name="coverage-report-mode"]')?.getAttribute('content') === 'static'
}

export function metaUrl(): string {
    return isStaticReport() ? 'meta.json' : '__cov/meta'
}

export function dataUrl(): string {
    return isStaticReport() ? 'data.json' : '__cov/data'
}

export function sourceUrl(relOrAbsPath: string): string {
    if (!isStaticReport()) return `__cov/source?path=${encodeURIComponent(relOrAbsPath)}`
    const segments = relOrAbsPath.replace(/\\/g, '/').split('/').filter(Boolean)
    return `sources/${segments.map(encodeURIComponent).join('/')}`
}
