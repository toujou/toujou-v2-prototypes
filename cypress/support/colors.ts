/// <reference types="cypress" />

/**
 * Color tokens read at runtime from the active theme's CSS custom properties.
 *
 * The values are populated by `captureColors()` (which reads `getComputedStyle`)
 * and can then be read synchronously inside test bodies without a `.then`.
 *
 * @example
 * beforeEach(() => {
 *     cy.visit('/iframe.html?viewMode=story&id=...');
 *     captureColors();
 * });
 *
 * it('...', () => {
 *     cy.get('.el').should('have.css', 'background-color', colors['--color-primary']);
 * });
 */

/**
 * Color tokens keyed by CSS custom-property name (e.g. `colors['--color-primary']`).
 * Populated by `captureColors()` and read synchronously in test bodies.
 */
export const colors: Record<string, string> = {};

/**
 * camelCase mirror of {@link colors} (`colors.colorPrimary`, `colors.colorBg`, ...),
 * equivalent to the legacy `Cypress.expose('colors')` object. Populated by
 * `captureColors()` and read synchronously in test bodies.
 */
export const colorTokens: Record<string, string> = {};


/** All color custom-property names we expose to the tests. */
export const COLOR_TOKENS = [
    '--color-primary',
    '--color-primary-light',
    '--color-primary-dark',
    '--color-primary-o-10',
    '--color-primary-o-75',
    '--color-primary-light-o-75',
    '--color-primary-dark-o-75',
    '--color-secondary',
    '--color-secondary-light',
    '--color-secondary-dark',
    '--color-secondary-o-10',
    '--color-secondary-o-75',
    '--color-secondary-light-o-75',
    '--color-secondary-dark-o-75',
    '--color-font',
    '--color-font-light',
    '--color-font-dark',
    '--color-font-o-05',
    '--color-font-o-10',
    '--color-font-o-20',
    '--color-font-o-75',
    '--color-font-light-o-75',
    '--color-font-dark-o-75',
    '--color-bg',
    '--color-bg-o-10',
    '--color-bg-o-75',
    '--color-success',
    '--color-success-darken-15',
    '--color-success-l-15',
    '--color-success-o-25',
    '--color-warning',
    '--color-warning-darken-15',
    '--color-warning-l-15',
    '--color-warning-o-15',
    '--color-error',
    '--color-error-darken-15',
    '--color-error-l-15',
    '--color-error-o-25',
    '--color-info',
    '--color-info-darken-15',
    '--color-info-o-25',
    '--color-black-o-75',
    '--color-black-o-50',
    '--color-black-o-25',
    '--color-black-o-10',
    '--color-black-o-05',
    '--color-white',
    '--color-white-o-75',
    '--color-headline',
    '--color-link',
    '--color-link-hover',
    '--color-gold',
] as const;

export type ColorToken = (typeof COLOR_TOKENS)[number];

/**
 * camelCase alias for every exposed color, mirroring the legacy `THEME_COLORS`
 * shape (`colors.colorPrimary`, `colors.colorBg`, ...) so existing specs keep
 * working unchanged while the values are read from the live CSS custom properties.
 *
 * Each entry maps a camelCase key to either a CSS custom-property name or a
 * literal fallback (for values that have no backing custom property).
 */
const COLOR_ALIASES: Record<string, ColorToken | { literal: string }> = {
    colorPrimary: '--color-primary',
    colorPrimaryLight: '--color-primary-light',
    colorPrimaryDark: '--color-primary-dark',
    colorPrimaryO10: '--color-primary-o-10',
    colorSecondary: '--color-secondary',
    colorSecondaryLight: '--color-secondary-light',
    colorSecondaryDark: '--color-secondary-dark',
    colorSecondaryO10: '--color-secondary-o-10',
    colorFont: '--color-font',
    colorFontLight: '--color-font-light',
    colorFontDark: '--color-font-dark',
    colorFontO05: '--color-font-o-05',
    colorFontO04: '--color-font-o-05',
    colorFontO10: '--color-font-o-10',
    colorFontO20: '--color-font-o-20',
    colorBg: '--color-bg',
    colorBgO75: '--color-bg-o-75',
    colorSuccess: '--color-success',
    colorSuccessO25: '--color-success-o-25',
    colorSuccessO25Alpha: '--color-success-o-25',
    colorSuccessDarken15: '--color-success-darken-15',
    colorSuccessDarken25: '--color-success-o-25',
    colorSuccessL15: '--color-success-l-15',
    colorWarning: '--color-warning',
    colorWarningDarken15: '--color-warning-darken-15',
    colorWarningO15: '--color-warning-o-15',
    colorWarningO25: { literal: 'rgba(255, 145, 0, 0.25)' },
    colorWarningL15: '--color-warning-l-15',
    colorError: '--color-error',
    colorErrorO25: '--color-error-o-25',
    colorErrorO25Alpha: '--color-error-o-25',
    colorErrorDarken25: '--color-error-o-25',
    colorErrorDarken15: '--color-error-darken-15',
    colorErrorL15: '--color-error-l-15',
    colorBlackO75: '--color-black-o-75',
    colorBlackO50: '--color-black-o-50',
    colorBlackO10: '--color-black-o-10',
    colorBlackO05: '--color-black-o-05',
    colorInfo: '--color-info',
    colorInfoDarken15: '--color-info-darken-15',
    colorInfoO25Alpha: '--color-info-o-25',
    colorGold: '--color-gold',
    colorTransparent: { literal: 'rgba(0, 0, 0, 0)' },
};

/** ID of the runtime-injected theme stylesheet (see `.storybook/config-utils/set-theme-stylesheets.js`). */
const THEME_STYLESHEET_ID = 'storybook-theme-stylesheet';

/**
 * Token used to detect that the theme stylesheet has been applied. Its raw HSL
 * triples (`--color-primary-h/-s/-l`) come from the always-loaded base CSS, while
 * the composed `--color-primary` only exists once the theme stylesheet is loaded.
 */
const PROBE_TOKEN = '--color-primary';

/** Max time (ms) to wait for the theme stylesheet tokens to become available. */
const THEME_READY_TIMEOUT = 10000;
const THEME_READY_INTERVAL = 50;

/**
 * Resolves simple `calc(<n>% +/- <n>%)` (or `+`) expressions that browsers leave
 * unevaluated inside `hsl()` custom-property values (e.g. `hsl(118 99% calc(32% - 15%))`).
 */
const resolveCalc = (value: string): string =>
    value
        .replace(/calc\(\s*([\d.]+)%\s*-\s*([\d.]+)%\s*\)/gi, (_m, a, b) => `${parseFloat(a) - parseFloat(b)}%`)
        .replace(/calc\(\s*([\d.]+)%\s*\+\s*([\d.]+)%\s*\)/gi, (_m, a, b) => `${parseFloat(a) + parseFloat(b)}%`);

/**
 * Normalizes a computed color value to the canonical `rgb()`/`rgba()` string the
 * browser reports for `should('have.css', ...)`. The conversion is delegated to the
 * browser (via a throwaway element) so hue→rgb rounding matches exactly, and any
 * `calc()` left inside `hsl()` is resolved first. Returns the input unchanged when
 * it is already an `rgb()`/`rgba()` value or cannot be converted.
 */
const normalizeColor = (win: Window, value: string): string => {
    const resolved = resolveCalc(value);

    if (!/^hsla?\(/i.test(resolved)) {
        return resolved;
    }

    const probe = win.document.createElement('div');
    probe.style.color = resolved;
    win.document.body.appendChild(probe);
    const canonical = win.getComputedStyle(probe).color;
    probe.remove();

    return canonical || resolved;
};

/**
 * Standalone `hsl()` → `rgb()` conversion using the CSS Color 4 algorithm.
 * Kept for callers without access to a browser window; note this may differ by
 * one unit from the browser's own rounding. Prefer {@link captureColors}, which
 * delegates conversion to the browser for exact parity.
 */
export const hslToRgb = (value: string): string => {
    const match = resolveCalc(value)
        .trim()
        .match(/^hsla?\(\s*([\d.]+)(?:deg)?\s*[, ]\s*([\d.]+)%\s*[, ]\s*([\d.]+)%\s*(?:[,/]\s*([\d.]+)(%?))?\s*\)$/i);

    if (!match) return value;

    const h = parseFloat(match[1]);
    const s = parseFloat(match[2]) / 100;
    const l = parseFloat(match[3]) / 100;
    let alpha = 1;
    if (match[4] !== undefined) {
        alpha = match[5] === '%' ? parseFloat(match[4]) / 100 : parseFloat(match[4]);
    }

    const a = s * Math.min(l, 1 - l);
    const channel = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
        return Math.round(255 * color);
    };

    const r = channel(0);
    const g = channel(8);
    const b = channel(4);

    return alpha < 1 ? `rgba(${r}, ${g}, ${b}, ${alpha})` : `rgb(${r}, ${g}, ${b})`;
};

/**
 * Reads the resolved color tokens from the current page and populates the shared
 * {@link colors} (CSS-name keys) and {@link colorTokens} (camelCase keys) objects.
 * Call it in `beforeEach` after `cy.visit()` so values are available synchronously
 * in the test bodies.
 *
 * The composed color tokens only exist once the theme stylesheet has been injected
 * and loaded at runtime (asynchronously, after the iframe loads), so this waits for
 * the theme stylesheet and a non-empty probe token first. This avoids reading empty
 * strings on a cold/uncached run.
 *
 * Values are `rgb()`/`rgba()` strings (normalized from the computed `hsl()` values)
 * to match the format returned by `should('have.css', ...)`.
 */
export const captureColors = () => {
    cy.window({ log: false }).then((win) => {
        const root = win.document.documentElement;

        return new Cypress.Promise<void>((resolve) => {
            const start = Date.now();

            const check = () => {
                const link = win.document.getElementById(THEME_STYLESHEET_ID) as HTMLLinkElement | null;
                const probe = win.getComputedStyle(root).getPropertyValue(PROBE_TOKEN).trim();

                if (link?.sheet && probe) {
                    const style = win.getComputedStyle(root);

                    COLOR_TOKENS.forEach((token) => {
                        colors[token] = normalizeColor(win, style.getPropertyValue(token).trim());
                    });

                    Object.entries(COLOR_ALIASES).forEach(([key, source]) => {
                        colorTokens[key] = typeof source === 'string' ? colors[source] : source.literal;
                    });

                    resolve();
                    return;
                }

                if (Date.now() - start > THEME_READY_TIMEOUT) {
                    resolve();
                    return;
                }

                win.setTimeout(check, THEME_READY_INTERVAL);
            };

            check();
        });
    });
};
