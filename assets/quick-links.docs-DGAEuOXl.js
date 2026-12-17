import{u as t,j as i}from"./index-CRPybKER.js";import{M as l}from"./blocks-DcwY6Dte.js";import{Q as a}from"./quick-links.stories-TQYNEZ5T.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function s(e){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...t(),...e.components};return i.jsxs(i.Fragment,{children:[i.jsx(l,{of:a,name:"Docs"}),`
`,i.jsx(n.h1,{id:"quick-links",children:"Quick links"}),`
`,i.jsx(n.p,{children:`The Quick Links component renders a fixed-position navigation menu of floating action links.
It helps users quickly access important areas of the site, and is always visible on the page.`}),`
`,i.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,i.jsx(n.pre,{children:i.jsx(n.code,{className:"language-html",children:`<nav
    class="quick-links"
    aria-label="Quick links"
    data-vertical-position="bottom"
    data-horizontal-position="right"
>
    <ul class="quick-links__list">
        <li class="quick-links__item">
            <a
                href="#"
                class="quick-link"
                title="This is a link"
                data-element-design="primary"
            >
                <figure class="quick-link__figure">
                    <span
                        class="quick-link__icon"
                        style="--quick-link-image-icon: url('/assets/themes/kojo/icons/icon-star.svg')"
                        aria-hidden="true"
                    ></span>
                </figure>
                <span class="quick-link__text">First link</span>
            </a>
        </li>
    </ul>
</nav>
`})}),`
`,i.jsx(n.h2,{id:"attributes",children:"Attributes"}),`
`,i.jsxs(n.h3,{id:"data-vertical-position-required",children:["data-vertical-position ",i.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,i.jsx(n.p,{children:'Controls the vertical alignment of the quick links block. Possible values are "top", "middle" and "bottom"'}),`
`,i.jsxs(n.h3,{id:"data-horizontal-position-required",children:["data-horizontal-position ",i.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,i.jsx(n.p,{children:'Controls the horizontal alignment of the quick links block. Possible values are "left" or "right"'}),`
`,i.jsxs(n.h3,{id:"data-element-required",children:["data-element ",i.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,i.jsx(n.p,{children:'Defines the background design of each quick link. Possible values are "primary", "secondary" and "inverted"'}),`
`,i.jsx(n.h3,{id:"icononly",children:"iconOnly"}),`
`,i.jsx(n.p,{children:"Defines whether the quick link displays only the icon, or both the icon and the text."}),`
`,i.jsx(n.p,{children:"When iconOnly is true, text element is omitted."}),`
`,i.jsx(n.h2,{id:"accessibility-notes",children:"Accessibility notes"}),`
`,i.jsx(n.p,{children:"Each link element must include an accessible aria-label if the visible text is hidden (icon-only mode)."}),`
`,i.jsx(n.p,{children:'The quick-links nav element must have an aria-label="Quick links" or a similar descriptive label.'})]})}function u(e={}){const{wrapper:n}={...t(),...e.components};return n?i.jsx(n,{...e,children:i.jsx(s,{...e})}):s(e)}export{u as default};
