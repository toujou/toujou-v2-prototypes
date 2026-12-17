import{u as s,j as e}from"./index-B5crmynl.js";import{M as r}from"./blocks-CnGEvhbV.js";import{E as d}from"./estimated-reading-time.stories-RvLYfAYn.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function i(n){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{of:d,name:"Docs"}),`
`,e.jsx(t.h1,{id:"estimated-reading-time",children:"Estimated reading time"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"toujou-estimated-reading-time"})," is an element that estimated the time needed to read a document (in minutes) depending on a reading speed."]}),`
`,e.jsx(t.h2,{id:"markup-example",children:"Markup example"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`    <toujou-estimated-reading-time class="estimated-reading-time" target-selector="main">
        <span slot="label">Estimated reading time:</span>
    </toujou-estimated-reading-time>
`})}),`
`,e.jsx(t.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(t.h3,{id:"class-required",children:["class ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"estimated-reading-time"})," class is required for the element to be displayed correctly"]}),`
`,e.jsxs(t.h3,{id:"target-selector-required",children:["target-selector ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"target-selector"})," attribute defines the container from which we will get the word count to estimate the reading time"]}),`
`,e.jsx(t.h3,{id:"reading-speed",children:"reading-speed"}),`
`,e.jsxs(t.p,{children:["With the ",e.jsx(t.code,{children:"reading-speed"})," attribute we can set a different reading speed."]}),`
`,e.jsx(t.p,{children:"The default is 250 words per minute"}),`
`,e.jsx(t.h3,{id:"minutes-singular-text",children:"minutes-singular-text"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"minutes-singular-text"})," attribute gives us the opportunity to set custom text for the word ",e.jsx(t.code,{children:"minute"}),"."]}),`
`,e.jsxs(t.p,{children:["Default is ",e.jsx(t.code,{children:"minute"})]}),`
`,e.jsx(t.p,{children:"Example:"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`    <toujou-estimated-reading-time class="estimated-reading-time" target-selector="main" minutes-singular-text="Minuto">
        <span slot="label">Estimated reading time:</span>
    </toujou-estimated-reading-time>

renders: "Estimated reading time: 1 Minuto"
`})}),`
`,e.jsx(t.h3,{id:"minutes-plural-text",children:"minutes-plural-text"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"minutes-plural-text"})," attribute gives us the opportunity to set custom text for the word ",e.jsx(t.code,{children:"minutes"}),`
.`]}),`
`,e.jsxs(t.p,{children:["Default is ",e.jsx(t.code,{children:"minutes "}),`
Example:`]}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`    <toujou-estimated-reading-time class="estimated-reading-time" target-selector="main" minutes-plural-text="Minutos">
        <span slot="label">Estimated reading time:</span>
    </toujou-estimated-reading-time>
`})}),`
`,e.jsx(t.p,{children:'renders: "Estimated reading time: 2 Minutos"'}),`
`,e.jsx(t.h3,{id:"less-than-text",children:"less-than-text"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"less-than-text"})," attribute gives us the opportunity to set custom text for the word ",e.jsx(t.code,{children:"under"}),"."]}),`
`,e.jsxs(t.p,{children:["Default is ",e.jsx(t.code,{children:"under"})]}),`
`,e.jsx(t.p,{children:"Example:"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`    <toujou-estimated-reading-time class="estimated-reading-time" target-selector="main" minutes-singular-text="minuto" less-than-text="Menos de">
        <span slot="label">Estimated reading time:</span>
    </toujou-estimated-reading-time>
`})}),`
`,e.jsx(t.p,{children:'renders: "Estimated reading time: Menos de 1 minuto"'})]})}function h(n={}){const{wrapper:t}={...s(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(i,{...n})}):i(n)}export{h as default};
