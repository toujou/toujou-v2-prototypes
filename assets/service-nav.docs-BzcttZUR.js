import{u as t,j as n}from"./index-B5crmynl.js";import{M as s}from"./blocks-CnGEvhbV.js";import{T as l}from"./topbar.stories-DkBv83hZ.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";const o=""+new URL("service-nav-mobile-D3QlnV6C.jpg",import.meta.url).href,c=""+new URL("service-nav-desktop-Qjwajety.jpg",import.meta.url).href;function i(a){const e={code:"code",h2:"h2",p:"p",pre:"pre",...t(),...a.components};return n.jsxs(n.Fragment,{children:[n.jsx(s,{of:l,name:"Service Nav"}),`
`,n.jsx(e.h2,{id:"service-nav",children:"Service nav"}),`
`,n.jsxs(e.p,{children:["The service navigation renders a ",n.jsx(e.code,{children:"nav"})," element, which allows users to quickly navigate to the most important service pages on the website."]}),`
`,n.jsxs(e.p,{children:["It is automatically generated according to the pages added to the ",n.jsx(e.code,{children:"Service-Navigation"})," folder on the BE."]}),`
`,n.jsx(e.p,{children:"On mobile it is visible inside the menu, which can be opened / closed with a burger button click. It is also rendered on the default footer"}),`
`,n.jsx(e.h2,{id:"main-nav",children:"Main nav"}),`
`,n.jsxs(e.p,{children:["The main navigation render a ",n.jsx(e.code,{children:"<nav>"})," element which allows the users to navigate between the different pages on the website."]}),`
`,n.jsx(e.p,{children:"It is automatically generated according to the pages that are created on the BE."}),`
`,n.jsx(e.p,{children:"On mobile it is visible by opening the navigation (click on the burger button), on desktop it is always visible."}),`
`,n.jsx(e.p,{children:"The main navigation can show up to 3 nested navigation levels."}),`
`,n.jsx(e.h2,{id:"markup-example",children:"Markup example:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<nav id="mainNavigation" class="main-nav" aria-label="Main navigation" open-level="1">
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
`})}),`
`,n.jsx(e.p,{children:"The mobile main navigation requires click to navigate between the different menu levels"}),`
`,n.jsx("img",{src:o}),`
`,n.jsx(e.p,{children:"The desktop navigation open and closes on hover events"}),`
`,n.jsx("img",{src:c})]})}function d(a={}){const{wrapper:e}={...t(),...a.components};return e?n.jsx(e,{...a,children:n.jsx(i,{...a})}):i(a)}export{d as default};
