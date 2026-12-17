import{u as s,j as n}from"./index-C-o2a2qR.js";import{M as a}from"./blocks-CMJ9ceIb.js";import{P as o}from"./pn-nav.stories-DIgbhY3e.js";import"./iframe-CuMWFR1K.js";import"./preload-helper-PPVm8Dsz.js";function i(t){const e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{of:o,name:"Docs"}),`
`,n.jsx(e.h1,{id:"pn-navigation",children:"PN Navigation"}),`
`,n.jsx(e.p,{children:'The "previous / next page navigation" element can be added as a content element to any page ("Widgets" tab on the new element wizard).'}),`
`,n.jsx(e.p,{children:"It provides a way to navigate to a previous or next page inside the same folder, which is very nice for instance on recipe or product pages."}),`
`,n.jsx(e.p,{children:"The element is fixed in the middle of the screen and shows an arrow. On :hover it also shows the title and resource image of the target page."}),`
`,n.jsx(e.h2,{id:"markup-example",children:"Markup example:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-html",children:`<toujou-pn-nav class="pn-nav" aria-label="Page navigation buttons">
    <link rel="prefetch" href="link1">
    <link rel="prefetch" href="link2">
    <a href="link1" class="pn-nav__link" button-direction="prev" title="Vorherige Seite">
        <span class="pn-nav__button">
            <toujou-icon class="icon pn-nav__icon" icon-name="arrow-left" icon-size="m" icon-color="background"></toujou-icon>
        </span>
        <span class="pn-nav__content">
            <span class="pn-nav__title">Another Page</span>
            <img src="https://picsum.photos/72" alt="beautiful image" class="pn-nav__image">
        </span>
    </a>
    <a href="link2" class="pn-nav__link" button-direction="next" title="Nächste Seite">
        <span class="pn-nav__button">
            <toujou-icon class="icon pn-nav__icon" icon-name="arrow-right" icon-size="m" icon-color="background"></toujou-icon>
        </span>
        <span class="pn-nav__content">
            <span class="pn-nav__title">Nice Page</span>
            <img src="https://picsum.photos/72" alt="beautiful image" class="pn-nav__image">
        </span>
    </a>
</toujou-pn-nav>
`})}),`
`,n.jsx(e.h2,{id:"toujou-library",children:"Toujou library"}),`
`,n.jsxs(e.p,{children:["The toujou library has a link with some information about this content element ",n.jsx(e.a,{href:"https://www.toujou.de/service/elementbibliothek/widgets/previous/next-page-navigation/",rel:"nofollow",children:"here"})]}),`
`,n.jsx(e.h2,{id:"attributes",children:"Attributes"}),`
`,n.jsx(e.h3,{id:"image-hidden",children:"image-hidden"}),`
`,n.jsxs(e.p,{children:["The ",n.jsx(e.code,{children:"image-hidden"})," attribute is added to the element when the users set the ",n.jsx(e.code,{children:"showImage"})," to ",n.jsx(e.code,{children:"0"})," on the settings."]}),`
`,n.jsx(e.p,{children:"Typoscript:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typo3_typoscript",children:`tt_content.prev_next_nav.20.settings {
    showImage = 0
}
`})}),`
`,n.jsx(e.h3,{id:"title-hidden",children:"title-hidden"}),`
`,n.jsxs(e.p,{children:["The ",n.jsx(e.code,{children:"image-hidden"})," attribute is added to the element when the users set the ",n.jsx(e.code,{children:"showTitle"})," to ",n.jsx(e.code,{children:"0"})," on the settings."]}),`
`,n.jsx(e.p,{children:"Typoscript:"}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-typo3_typoscript",children:`tt_content.prev_next_nav.20.settings {
    showTitle = 0
}
`})})]})}function d(t={}){const{wrapper:e}={...s(),...t.components};return e?n.jsx(e,{...t,children:n.jsx(i,{...t})}):i(t)}export{d as default};
