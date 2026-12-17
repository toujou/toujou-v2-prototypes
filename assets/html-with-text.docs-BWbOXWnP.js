import{u as r,j as e}from"./index-CRPybKER.js";import{M as i}from"./blocks-DcwY6Dte.js";import{H as s}from"./html-with-text.stories-O3uUY-Yx.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function o(n){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:s,name:"Docs"}),`
`,e.jsx(t.h1,{id:"html-with-text",children:"HTML with text"}),`
`,e.jsx(t.p,{children:'The "HTML with text" elements allow the user to render custom html alongside with some text.'}),`
`,e.jsx(t.p,{children:"It is the same as the HTML content element, but it is rendered inside a grid"}),`
`,e.jsx(t.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<toujou-grid class="grid" grid-type="default" number-of-columns="2" column-layout="third-left">
    <toujou-grid-column class="grid-column">
        <toujou-html-container class="html-container" fullwidth="">
            <!-- Here goes the custom html -->
        </toujou-html-container>
    </toujou-grid-column>
    <toujou-grid-column class="grid-column">
        <!-- Here goes the text content -->
    </toujou-grid-column>
</toujou-grid>
`})}),`
`,e.jsx(t.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(t.h3,{id:"fullwidth--required",children:["fullwidth  ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(t.p,{children:["When rendered inside a grid, the ",e.jsx(t.code,{children:"toujou-html-container"})," must have the ",e.jsx(t.code,{children:"fullwidth"})," attribute"]})]})}function m(n={}){const{wrapper:t}={...r(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(o,{...n})}):o(n)}export{m as default};
