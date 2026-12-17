import{u as a,j as e}from"./index-C-o2a2qR.js";import{M as i}from"./blocks-CMJ9ceIb.js";import{A as s}from"./alert.stories-xA3pA2tg.js";import"./iframe-CuMWFR1K.js";import"./preload-helper-PPVm8Dsz.js";function n(t){const r={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...a(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{of:s,name:"Docs"}),`
`,e.jsx(r.h1,{id:"toujou-alert",children:"Toujou Alert"}),`
`,e.jsxs(r.p,{children:["The ",e.jsx(r.code,{children:"<toujou-alert>"})," is a custom element that renders a alert element to the page."]}),`
`,e.jsx(r.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(r.pre,{children:e.jsx(r.code,{className:"language-html",children:`<toujou-alert class="alert" role="alert" alert-variant="primary">
    <typo3-icon></typo3-icon>
    This is an alert
</toujou-alert>
`})}),`
`,e.jsx(r.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsx(r.p,{children:"There are some attributes that allow us to customize the alert element:"}),`
`,e.jsxs(r.h3,{id:"role-required",children:["role ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(r.p,{children:["The ",e.jsx(r.code,{children:"<toujou-alert>"})," must have the ",e.jsx(r.code,{children:"role"})," attribute. It must be set to ",e.jsx(r.code,{children:'role="alert"'}),"."]}),`
`,e.jsxs(r.h3,{id:"alert-variant-required",children:["alert variant ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(r.p,{children:["By setting the ",e.jsx(r.code,{children:"alert-variant"})," attribute we can choose between different variants:"]}),`
`,e.jsxs(r.p,{children:[`| Name      | Attribute                   |
|-----------|-----------------------------|
| primary   | `,e.jsx(r.code,{children:'alert-variant="primary"'}),`   |
| secondary | `,e.jsx(r.code,{children:'alert-variant="secondary"'}),` |
| warning   | `,e.jsx(r.code,{children:'alert-variant="warning"'}),`   |
| success   | `,e.jsx(r.code,{children:'alert-variant="success"'}),`   |
| error     | `,e.jsx(r.code,{children:'alert-variant="success"'}),`   |
| info      | `,e.jsx(r.code,{children:'alert-variant="info"'}),"      |"]})]})}function u(t={}){const{wrapper:r}={...a(),...t.components};return r?e.jsx(r,{...t,children:e.jsx(n,{...t})}):n(t)}export{u as default};
