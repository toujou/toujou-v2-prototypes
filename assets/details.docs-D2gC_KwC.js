import{u as o,j as e}from"./index-CRPybKER.js";import{M as i}from"./blocks-DcwY6Dte.js";import{D as l}from"./details.stories-CYAoCKBe.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function n(s){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...o(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:l,name:"Docs"}),`
`,e.jsx(t.h1,{id:"toujou-details",children:"<toujou-details>"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"<toujou-details>"})," renders a default html ",e.jsx(t.code,{children:"<details>"})," element."]}),`
`,e.jsx(t.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<toujou-details id="details-1" class="toujou-details" element-design="default">
    <h3 slot="summary" class="toujou-details__title">I am simple &lt;toujou-details&gt; element</h3>
    <toujou-icon class="icon toujou-details__chevron" icon-name="chevron-down" slot="chevron"></toujou-icon>
    <p slot="content">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
</toujou-details>
`})}),`
`,e.jsx(t.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsx(t.p,{children:"There are some attributes that allow us to customize the button"}),`
`,e.jsx(t.h3,{id:"is-open",children:"is-open"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"is-open"})," attribute allows us to define if the element is open or closed when the page loads. This is set by choosing the desired option on the BE."]}),`
`,e.jsx(t.p,{children:"Example:"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<toujou-details id="details-1" class="toujou-details" is-open>
    ...
</toujou-details>
`})}),`
`,e.jsx(t.h3,{id:"element-design",children:"element-design"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"element-design"})," attribute allows us to set the design for the details element. This is set by choosing the desired option on the BE."]}),`
`,e.jsxs(t.p,{children:["Possible values are: ",e.jsx(t.code,{children:"default"}),", ",e.jsx(t.code,{children:"primary"}),", ",e.jsx(t.code,{children:"secondary"})," and ",e.jsx(t.code,{children:"inverted"})]}),`
`,e.jsx(t.p,{children:"Example:"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<toujou-details id="details-1" class="toujou-details" element-design="primary">
    ...
</toujou-details>
`})})]})}function h(s={}){const{wrapper:t}={...o(),...s.components};return t?e.jsx(t,{...s,children:e.jsx(n,{...s})}):n(s)}export{h as default};
