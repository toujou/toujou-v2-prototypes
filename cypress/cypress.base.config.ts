export const desktopViewportWidth = 1920;
export const desktopViewportHeight = 1080;
export const mobileViewportWidth = 375;
export const mobileViewportHeight = 667;

const THEME_TOKENS = {
    animation: {
        durationSlow: '1s',
        durationNormal: '0.5s',
        durationFast: '0.25s',
        durationVeryFast: '0.125s',
        easingNormal: 'ease-in-out',
        easingEaseIn: 'ease-in',
        easingEaseOut: 'ease-out'
    },
    aspectRatio: {
        auto: 'auto',
        square: '1 / 1',
        fourByThree: '4 / 3',
        sixteenToNine: '16 / 9',
        golden: '1.618 / 1',
        threeToOne: '3 / 1',
    },
    border: {
        l: '4px',
        m: '2px',
        normal: '1px',
    },
    borderRadius: {
        xxxxl: '48px',
        xxxl: '32px',
        xxl: '24px',
        xl: '16px',
        l: '12px',
        m: '8px',
        normal: '4px',
        s: '2px',
        xs: '1px',
        circle: '50%',
        zero: '0px'
    },
    shadow: {
        s: 'rgba(0, 0, 0, 0.05) 0px 4px 5px 0px, rgba(0, 0, 0, 0.06) 0px 1px 10px 0px, rgba(0, 0, 0, 0.1) 0px 2px 4px -1px',
        normal: 'rgba(0, 0, 0, 0.05) 0px 6px 10px 0px, rgba(0, 0, 0, 0.06) 0px 1px 18px 0px, rgba(0, 0, 0, 0.1) 0px 3px 5px -1px',
        l: 'rgba(0, 0, 0, 0.05) 0px 12px 15px 2px, rgba(0, 0, 0, 0.06) 0px 4px 24px 4px, rgba(0, 0, 0, 0.1) 0px 9px 8px -4px',
        xl: 'rgba(0, 0, 0, 0.05) 0px 16px 24px 2px, rgba(0, 0, 0, 0.06) 0px 6px 30px 6px, rgba(0, 0, 0, 0.1) 0px 12px 12px -5px',
    },
    spacing: {
        xxxxl: '120px',
        xxxl: '96px',
        xxl: '64px',
        xl: '48px',
        l: '32px',
        m: '24px',
        ms: '20px',
        normal: '16px',
        s: '8px',
        xs: '4px',
        xxs: '2px',
        onePx: '1px',
        twoPx: '2px'
    },
    type: {
        size: {
            base: '16px',
            xxxxl: '62px',
            xxxl: '48px',
            xxl: '40px',
            xl: '32px',
            l: '28px',
            m: '24px',
            ms: '20px',
            normal: '16px',
            s: '14px',
            xs: '12px',
            xxs: '10px'
        },
        lineHeight: {
            l: '32px',
            m: '28px',
            normal: '24px',
            s: '20px',
            xs: '18px',
            reset: '24px',
            one: '16px'
        },
        letterSpacing: {
            l: '2.4px',
            m: '0.8px',
            normal: '0',
            s: '-0.4px',
        },
        fontFamily: {
            headline: 'Ubuntu, sans-serif',
            text: 'Mulish, sans-serif',
        },
        fontWeight: {
            normal: '600',
            bold: '800',
            headline: '600'
        }
    },
    zIndex: {
        content: '1',
        pnNav: '30',
        topButton: '50',
        spinner: '75',
        inpageNav: '60',
        stickyNav: '200',
        topbar: '500',
        nav: '1000',
        notifications: '2000',
        backdrop: '3000',
        contactBox: '3500',
        modal: '10000',
        consent: '15000',
        overlay: '50000',
        important: '2147483641'
    }
}

/**
 * Shared Cypress configuration inherited by all theme configs.
 * Theme-specific overrides (specPattern, colors, etc.) go in cypress.<theme>.config.ts
 */
export const baseConfig = {
    e2e: {
        baseUrl: 'http://localhost:6006',
        includeShadowDom: true,
        viewportWidth: desktopViewportWidth,
        viewportHeight: desktopViewportHeight,
        experimentalRunAllSpecs: true,
        // Prevents Cypress from rewriting app code — important for Storybook compatibility
        modifyObstructiveCode: false,
        allowCypressEnv: false,
    },
    expose: {
        tokens: THEME_TOKENS,
        desktopViewportWidth: desktopViewportWidth,
        desktopViewportHeight: desktopViewportHeight,
        mobileViewportHeight: mobileViewportHeight,
        mobileViewportWidth: mobileViewportWidth
    },
};
