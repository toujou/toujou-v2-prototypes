import{u as r,j as e}from"./index-B5crmynl.js";import{M as s}from"./blocks-CnGEvhbV.js";import{R as i}from"./rating-stars.stories-COT6J4LP.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function a(n){const t={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...r(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:i,name:"Docs"}),`
`,e.jsx(t.h1,{id:"rating-stars",children:"Rating-stars"}),`
`,e.jsx(t.p,{children:'The rating stars element allows us to quickly add a "rating" element without having to deal with images for the different values.'}),`
`,e.jsx(t.p,{children:'The rating element is configurable: we can change the color, the "rating entity", size, number of elements, ...'}),`
`,e.jsx(t.h2,{id:"markup-example",children:"Markup Example"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:` <toujou-rating-stars
    class="rating-stars"
    rating-value="3.5"
    rating-total="5"
    rating-suffix="D"
    aria-label="3.5 out of 5 stars"
></toujou-rating-stars>
`})}),`
`,e.jsx(t.h2,{id:"attributes",children:"Attributes"}),`
`,e.jsxs(t.h3,{id:"class-required",children:["class ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(t.p,{children:["The rating stars element must have the ",e.jsx(t.code,{children:"rating-stars"})]}),`
`,e.jsxs(t.h3,{id:"rating-value-required",children:["rating-value ",e.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"rating-value"})," defines the value that should be shown on the element."]}),`
`,e.jsxs(t.p,{children:["This value is used together with the ",e.jsx(t.code,{children:"rating-total"})," to calculate the rate percentage"]}),`
`,e.jsx(t.h3,{id:"rating-total",children:"rating-total"}),`
`,e.jsxs(t.p,{children:["The ",e.jsx(t.code,{children:"rating-total"})," allows us to show a ratings element with a different number of items, for instance for a 0 - 10 rating."]}),`
`,e.jsx(t.p,{children:"If not available, the default value if 5"}),`
`,e.jsx(t.pre,{children:e.jsx(t.code,{className:"language-html",children:`<toujou-rating-stars class="rating-stars" rating-total="10" rating-value="7">
`})})]})}function u(n={}){const{wrapper:t}={...r(),...n.components};return t?e.jsx(t,{...n,children:e.jsx(a,{...n})}):a(n)}export{u as default};
