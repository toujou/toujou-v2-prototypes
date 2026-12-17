import{u as o,j as e}from"./index-CRPybKER.js";import{M as r}from"./blocks-DcwY6Dte.js";import{G as t}from"./grid.stories-CEaj5Myb.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function d(i){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...o(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:t,name:"Docs"}),`
`,e.jsx(n.h1,{id:"toujou-grid",children:"<toujou-grid>"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"<toujou-grid>"})," is a custom element to help us place content on the page. It provides a width and max-width and nothing else"]}),`
`,e.jsx(n.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<toujou-grid class="toujou-grid" grid-type="fullwidth" number-of-columns="4">
    ...
</toujou-grid>
`})}),`
`,e.jsx(n.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(n.p,{children:["This element has a single attribute (",e.jsx(n.code,{children:"grid-type"}),") which defines how wide the grid is on the page"]}),`
`,e.jsxs(n.h3,{id:"grid-type-required",children:["grid-type ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(n.p,{children:[`| value     | width                                              | Example                               |
|-----------|----------------------------------------------------|:--------------------------------------|
| default   | normal content width and max-width                 | `,e.jsx(n.code,{children:'<toujou-grid grid-type="default">'}),`   |
| medium    | medium content max-width                           | `,e.jsx(n.code,{children:'<toujou-grid grid-type="medium">'}),`    |
| wide      | wide content max-width                             | `,e.jsx(n.code,{children:'<toujou-grid grid-type="wide">'}),`      |
| fullwidth | fullwidth, no paddings or margins                  | `,e.jsx(n.code,{children:'<toujou-grid grid-type="fullwidth">'}),` |
| ignore    | `,e.jsx(n.code,{children:"display: contents"})," so the grid element is ignored | ",e.jsx(n.code,{children:'<toujou-grid grid-type="ignore">'}),"    |"]}),`
`,e.jsxs(n.h3,{id:"number-of-columns-required",children:["number-of-columns ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsx(n.p,{children:"Define the number of columns for the grid (may not be the same across all viewport widths)."}),`
`,e.jsxs(n.p,{children:["Possible values are: ",e.jsx(n.code,{children:"1"}),", ",e.jsx(n.code,{children:"2"}),", ",e.jsx(n.code,{children:"3"}),", and ",e.jsx(n.code,{children:"4"})]}),`
`,e.jsx(n.h3,{id:"column-layout",children:"column-layout"}),`
`,e.jsx(n.p,{children:"The column layout defines the columns width for the grid with two columns."}),`
`,e.jsx(n.p,{children:"It uses the following CSS:"}),`
`,e.jsx(n.p,{children:e.jsx(n.code,{children:'.grid[number-of-columns="2"][column-layout="third-left"]'})}),`
`,e.jsxs(n.p,{children:[`| value         | description             | Example                                                                              |
|---------------|-------------------------|:-------------------------------------------------------------------------------------|
| `,e.jsx(n.code,{children:"third-left"}),"  | define a 33% - 66% grid | ",e.jsx(n.code,{children:'<toujou-grid grid-type="default" number-of-columns="2" column-layout=third-left">'}),`  |
| `,e.jsx(n.code,{children:"third-right"})," | define a 66% - 33% grid | ",e.jsx(n.code,{children:'<toujou-grid grid-type="default" number-of-columns="2" column-layout=third-right">'})," |"]})]})}function a(i={}){const{wrapper:n}={...o(),...i.components};return n?e.jsx(n,{...i,children:e.jsx(d,{...i})}):d(i)}export{a as default};
