import{u as o,j as e}from"./index-C-o2a2qR.js";import{M as l}from"./blocks-CMJ9ceIb.js";import{S as c}from"./social-media-bar.stories-yp5ip292.js";import"./iframe-CuMWFR1K.js";import"./preload-helper-PPVm8Dsz.js";function a(i){const n={blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",ul:"ul",...o(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(l,{of:c,name:"Docs"}),`
`,e.jsx(n.h1,{id:"social-media-bar",children:"Social media bar"}),`
`,e.jsx(n.p,{children:'The social media bar element is rendered when the "Social Media Bar" content element is used.'}),`
`,e.jsx(n.p,{children:"It renders a section on the page containing a headline (optional) and links for social media accounts."}),`
`,e.jsx(n.p,{children:"It can be displayed in the default, 'primary', 'secondary' or 'inverted' designs, which are selected on the BE."}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-social-media-bar class="social-media-bar" element-design="default">
    <h3 class="social-media-bar__headline">Get in touch</h3>
    <div class="social-media-bar__links">
        <a href="#" class="social-media-bar__link" aria-label="Our facebook account">
            <toujou-icon class="icon" icon-name="sm-facebook" icon-size="xxl" icon-color="primary" aria-hidden></toujou-icon>
        </a>
        <a href="#" class="social-media-bar__link" aria-label="Our twitter account">
            <toujou-icon class="icon" icon-name="sm-twitter" icon-size="xxl" icon-color="primary" aria-hidden></toujou-icon>
        </a>
    </div>
</toujou-social-media-bar>
`})}),`
`,e.jsx(n.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsx(n.h3,{id:"no-headline",children:"No headline"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"no-headline"})," attribute should be added to the element if relevant."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-social-media-bar class="social-media-bar" element-design="default" no-headline>
    <div class="social-media-bar__links">
        <a href="#" class="social-media-bar__link" aria-label="Our facebook account">
            <toujou-icon class="icon" icon-name="sm-facebook" icon-size="xxl" icon-color="primary" aria-hidden></toujou-icon>
        </a>
    </div>
</toujou-social-media-bar>
`})}),`
`,e.jsx(n.h3,{id:"element-design",children:"Element design"}),`
`,e.jsxs(n.p,{children:["With the ",e.jsx(n.code,{children:"element-design"})," element we can set element's colors. Accepted values are:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"default"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"primary"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"secondary"})}),`
`,e.jsx(n.li,{children:e.jsx(n.code,{children:"inverted"})}),`
`]}),`
`,e.jsx(n.h3,{id:"inline",children:"inline"}),`
`,e.jsxs(n.p,{children:["With the ",e.jsx(n.code,{children:"inline"})," attribute we can place the social-media-bar inline with other elements, like for instance inside the address element."]}),`
`,e.jsx(n.p,{children:"This attribute adds styles to remove padding, margins, and alignment."}),`
`,e.jsxs(n.p,{children:["Works well combined with the ",e.jsx(n.code,{children:"no-headline"})," attribute."]}),`
`,e.jsxs(n.blockquote,{children:[`
`,e.jsxs(n.p,{children:["Icon inside the ",e.jsx(n.code,{children:"inline"})," social-media-bar are only ",e.jsx(n.code,{children:"l"})," in size, instead of ",e.jsx(n.code,{children:"xxl"})," in the normal social-media-bar"]}),`
`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-social-media-bar class="social-media-bar" element-design="default" no-headline inline>
    <div class="social-media-bar__links">
        <a href="#" class="social-media-bar__link" aria-label="Our facebook account">
            <toujou-icon class="icon" icon-name="sm-facebook" icon-size="l" icon-color="primary" aria-hidden></toujou-icon>
        </a>
    </div>
</toujou-social-media-bar>
`})})]})}function m(i={}){const{wrapper:n}={...o(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(a,{...i})}):a(i)}export{m as default};
