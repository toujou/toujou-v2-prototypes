import{u as o,j as n}from"./index-B5crmynl.js";import i from"./main-nav.docs-DT_Wfi3P.js";import s from"./service-nav.docs-BzcttZUR.js";import r from"./burger-button.docs-CoD0Sdq7.js";import{M as l}from"./blocks-CnGEvhbV.js";import{T as c}from"./topbar.stories-DkBv83hZ.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";const h=""+new URL("topbar-mobile-Di9Mhn-b.jpg",import.meta.url).href,d=""+new URL("topbar-desktop-U98wAP54.jpg",import.meta.url).href;function a(t){const e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(l,{of:c,name:"Topbar Docs"}),`
`,n.jsx(e.h1,{id:"topbar",children:"Topbar"}),`
`,n.jsx(e.p,{children:"The topbar is a complex element, which render a topbar possibly with a main navigation, service navigation, logo and burger button."}),`
`,n.jsx(e.p,{children:"The topbar element is composed by different elements, which also have they own docs:"}),`
`,n.jsxs(e.ul,{children:[`
`,n.jsx(e.li,{children:n.jsx(e.a,{href:"#main-navigation",children:"main navigation"})}),`
`,n.jsx(e.li,{children:n.jsx(e.a,{href:"#service-navigation",children:"service navigation"})}),`
`,n.jsx(e.li,{children:n.jsx(e.a,{href:"#burger-button",children:"burger button"})}),`
`]}),`
`,n.jsx(e.h2,{id:"markup-example",children:"Markup example"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<toujou-topbar id="topbar" class="topbar" navigation-theme="light" logo-size="medium">
    <a href="#" class="topbar__logo-link">
        <img src="https://placehold.co/300x150.png?text=Logo" alt="logo" class="topbar__logo">
    </a>

    <ul class="topbar__actions">
        <li class="topbar__actions-item">
            <a href="#" class="topbar__actions-link" data-element-design="secondary">
                <span class="topbar__actions-text">Suche</span>
                <toujou-icon icon-name="search" icon-color="font" icon-size="xl" class="icon"></toujou-icon>
            </a>
        </li>
    </ul>

    <toujou-burger-button
            class="burger-button"
            role="button"
            aria-pressed="false"
            aria-haspopup="true"
            aria-controls="mainNavigation"
            aria-expanded="false"
            aria-label="Menu button"
            toggle-element-selector="#topbar"
            tabindex="0"
        >
        <span class="burger-button__line" line-position="top" aria-hidden="true" slot="content"></span>
        <span class="burger-button__line" line-position="middle" aria-hidden="true" slot="content"></span>
        <span class="burger-button__line" line-position="bottom" aria-hidden="true" slot="content"></span>
    </toujou-burger-button>

    <nav class="service-nav">
        <a href="#" class="service-nav__link">Impressum</a>
        <a href="#" class="service-nav__link">Datenschutz</a>
    </nav>

    <nav id="mainNavigation" class="main-nav" aria-label="Main navigation" open-level="1">
        <button is="toujou-button" class="button main-nav__back-button" button-type="default" button-size="normal" button-variant="primary" button-icon-position="left">
            <toujou-icon class="icon" icon-color="background" icon-size="m" icon-name="arrow-left"></toujou-icon>
            Zurück
        </button>

        <ul class="main-nav__list" nav-list-level="1">
            <li class="main-nav__list-item" nav-item-level="1">
                <a href="#" class="main-nav__link">
                    <span class="main-nav__text">Startseite</span>
                </a>
            </li>
            <li class="main-nav__list-item" nav-item-level="1" has-subnav="">
                <a href="#" class="main-nav__link">
                    <span class="main-nav__text">Bürgerservice</span>
                </a>
                <span class="main-nav__chevron">
                    <toujou-icon class="icon" icon-size="l" icon-name="chevron-right" icon-color="background"></toujou-icon>
                </span>
                <ul class="main-nav__list" nav-list-level="2">
                    <li class="main-nav__list-item" nav-item-level="2">
                        <a href="#" class="main-nav__link">
                            <span class="main-nav__text">Arbeit und Beruf</span>
                        </a>
                    </li>
                    <li class="main-nav__list-item" nav-item-level="2">
                        <a href="#" class="main-nav__link">
                            <span class="main-nav__text">Ausweise und Dokumente</span>
                        </a>
                    </li>
                    </li>
                </ul>
            </li>
            <li class="main-nav__list-item" nav-item-level="1">
                <a href="#" class="main-nav__link">
                    <span class="main-nav__text">Online-Terminvergabe</span>
                </a>
            </li>
        </ul>
    </nav>
</toujou-topbar>
`})}),`
`,n.jsx("br",{}),`
`,n.jsx("br",{}),`
`,n.jsx(e.h2,{id:"topbar-layout",children:"Topbar layout"}),`
`,n.jsx(e.p,{children:"On mobile devices the topbar shows the logo / site title, the burger button and the topbar actions:"}),`
`,n.jsx("img",{src:h}),`
`,n.jsx(e.p,{children:"On desktop it shows the logo / site title, the main navigation and the topbar actions:"}),`
`,n.jsx("img",{src:d}),`
`,n.jsx("br",{}),`
`,n.jsx("br",{}),`
`,n.jsx(e.h2,{id:"options",children:"Options"}),`
`,n.jsx(e.p,{children:"The topbar isn't a content element. It is automatically generate according to the page's content and settings."}),`
`,n.jsx(e.p,{children:"There are some settings that change the way the topbar looks and behaves:"}),`
`,n.jsx(e.h3,{id:"navigation-theme",children:"Navigation theme"}),`
`,n.jsxs(e.p,{children:['The navigation theme can be set on the "toujou theme" module, on the "Theme" tab. We can set the "Enable light navigation colors" option either to ',n.jsx(e.code,{children:"dark navigation"})," or ",n.jsx(e.code,{children:"light navigation"})]}),`
`,n.jsxs(e.p,{children:["This will in turn set the correct attribute (",n.jsx(e.code,{children:"navigation-theme"}),") value on the topbar element, and therefore giving the topbar the correct styles."]}),`
`,n.jsxs(e.p,{children:["Example: ",n.jsx(e.code,{children:'<toujou-topbar id="topbar" class="topbar" navigation-theme="dark" logo-size="medium">...<toujou-topbar>'})]}),`
`,n.jsx(e.h3,{id:"page-title-type",children:"Page title type"}),`
`,n.jsxs(e.p,{children:['On the "toujou theme" module, on the "Theme" tab we can choose between ',n.jsx(e.code,{children:"Site title"})," and ",n.jsx(e.code,{children:"Top bar logo"}),' on the "Mobile top bar content option.']}),`
`,n.jsx(e.p,{children:"This will render either the logo or the site title on the topbar (not only on mobile, like the option name says)"}),`
`,n.jsx(e.p,{children:"Example:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<toujou-topbar id="topbar" class="topbar" navigation-theme="light" logo-size="medium">
    <a href="#" class="topbar__logo-link">
        <span class="topbar__title">Nice title</span>
    </a>
    ...
</toujou-topbar>
`})}),`
`,n.jsx(e.h3,{id:"logo-size",children:"Logo size"}),`
`,n.jsxs(e.p,{children:['The logo size can be defined on the "toujou theme" module "Logo" tab. For the "Logo size" we can choose between ',n.jsx(e.code,{children:"small"}),", ",n.jsx(e.code,{children:"medium"})," and ",n.jsx(e.code,{children:"large"}),"."]}),`
`,n.jsx(e.p,{children:"This will affect the height of the whole topbar, not only the logo size."}),`
`,n.jsxs(e.p,{children:["Example: ",n.jsx(e.code,{children:'<toujou-topbar id="topbar" class="topbar" navigation-theme="light" logo-size="small">...</toujou-topbar>'})]}),`
`,n.jsx("br",{}),`
`,n.jsx("br",{}),`
`,n.jsx(e.h2,{id:"attributes",children:"Attributes"}),`
`,n.jsxs(e.h3,{id:"navigation-theme-required",children:["navigation-theme ",n.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,n.jsxs(e.p,{children:["Change between light and dark theme. Valid values are ",n.jsx(e.code,{children:"light"})," and ",n.jsx(e.code,{children:"dark"})]}),`
`,n.jsxs(e.p,{children:["Example: ",n.jsx(e.code,{children:'<toujou-topbar id="topbar" class="topbar" navigation-theme="dark" logo-size="medium"></toujou-topbar>'})]}),`
`,n.jsxs(e.h3,{id:"logo-size-required",children:["logo-size ",n.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,n.jsxs(e.p,{children:["Change between the different logo sizes, which affects the topbar's height. Valie values are ",n.jsx(e.code,{children:"small"}),", ",n.jsx(e.code,{children:"medium"})," and ",n.jsx(e.code,{children:"large"})]}),`
`,n.jsxs(e.p,{children:["Example: ",n.jsx(e.code,{children:'<toujou-topbar id="topbar" class="topbar" navigation-theme="dark" logo-size="large"></toujou-topbar>'})]}),`
`,n.jsx(e.h2,{id:"events",children:"Events"}),`
`,n.jsxs(e.p,{children:["The ",n.jsx(e.code,{children:"<toujou-topbar>"})," element dispatches and reacts to some custom events."]}),`
`,n.jsx(e.h3,{id:"toujou-topbar-breakpoint-change",children:"toujou-topbar-breakpoint-change"}),`
`,n.jsxs(e.p,{children:["Whenever the window size changes and the breakpoint between mobile and desktop is crossed, the topbar dispatches a custom ",n.jsx(e.code,{children:"toujou-topbar-breakpoint-change"})," event."]}),`
`,n.jsx(e.h3,{id:"toujou-burger-button-state-change",children:"toujou-burger-button-state-change"}),`
`,n.jsxs(e.p,{children:["The topbar element reacts to the ",n.jsx(e.code,{children:"toujou-burger-button-state-change"})," by setting / removing the open navigation attribute on itself according to the received state"]}),`
`,n.jsx(e.hr,{}),`
`,n.jsx("a",{id:"main-navigation"}),`
`,n.jsx(i,{}),`
`,n.jsx("br",{}),`
`,n.jsx("br",{}),`
`,n.jsx("a",{id:"service-navigation"}),`
`,n.jsx(s,{}),`
`,n.jsx("br",{}),`
`,n.jsx("br",{}),`
`,n.jsx("a",{id:"burger-button"}),`
`,n.jsx(r,{})]})}function _(t={}){const{wrapper:e}={...o(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(a,{...t})}):a(t)}export{_ as default};
