import{u as o,j as i}from"./index-B5crmynl.js";import{M as s}from"./blocks-CnGEvhbV.js";import{C as l}from"./chip.stories-DGvr8cqn.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function r(e){const c={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...o(),...e.components};return i.jsxs(i.Fragment,{children:[i.jsx(s,{of:l,name:"Docs"}),`
`,i.jsx(c.h1,{id:"toujou-chip",children:"<toujou-chip>"}),`
`,i.jsxs(c.p,{children:["The ",i.jsx(c.code,{children:"<toujou-chip>"})," is simple chip element which allows us to render a small piece of information, like a filter option or a category. It may be displayed in many colors, sizes, with or without icon, ..."]}),`
`,i.jsx(c.h2,{id:"example",children:"Example"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal">Jetzt 30% Rabatt</toujou-chip>
`})}),`
`,i.jsx(c.h2,{id:"markup-example",children:"Markup example"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal">Jetzt 30% Rabatt</toujou-chip>
`})}),`
`,i.jsx(c.h2,{id:"attributes",children:"Attributes"}),`
`,i.jsx(c.p,{children:"This element has a several attributes which allow us to customizae it to our needs"}),`
`,i.jsxs(c.h3,{id:"background-color-required",children:["background color ",i.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,i.jsx(c.p,{children:"Define the background color of the chip element"}),`
`,i.jsxs(c.p,{children:[`| Value | Example |
|---|---|:---|
| transparent | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="transparent" chip-border-radius="small" chip-size="normal">'}),` |
| primary | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal">'}),` |
| primary-light | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary-light" chip-border-radius="small" chip-size="normal">'}),` |
| primary-very-light | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary-very-light" chip-border-radius="small" chip-size="normal">'}),` |
| secondary | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="secondary" chip-border-radius="small" chip-size="normal">'}),` |
| secondary-light | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="secondary-light" chip-border-radius="small" chip-size="normal">'}),` |
| secondary-very-light | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="secondary-very-light" chip-border-radius="small" chip-size="normal">'}),` |
| font | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="font" chip-border-radius="small" chip-size="normal">'}),` |
| font-light | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="font-light" chip-border-radius="small" chip-size="normal">'}),` |
| font-very-light | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="font-very-light" chip-border-radius="small" chip-size="normal">'}),` |
| success | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="success" chip-border-radius="small" chip-size="normal">'}),` |
| warning | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="warning" chip-border-radius="small" chip-size="normal">'}),` |
| error | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="error" chip-border-radius="small" chip-size="normal">'})," |"]}),`
`,i.jsxs(c.h3,{id:"border-radius-required",children:["border radius ",i.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,i.jsx(c.p,{children:"Define the border-radius amount of the chip element"}),`
`,i.jsxs(c.p,{children:[`| Value | Example |
|---|---|:---|
| none | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="none" chip-size="normal">'}),` |
| small | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal">'}),` |
| medium | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="medium" chip-size="normal">'}),` |
| round | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="round" chip-size="normal">'})," |"]}),`
`,i.jsxs(c.h3,{id:"size-required",children:["size ",i.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,i.jsx(c.p,{children:"Define the chip element's text size"}),`
`,i.jsxs(c.p,{children:[`| Value | Example |
|---|---|:---|
| extra-small | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="none" chip-size="extra-small">'}),` |
| small | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="none" chip-size="small">'}),` |
| normal | `,i.jsx(c.code,{children:'<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="none" chip-size="normal">'})," |"]}),`
`,i.jsx(c.h3,{id:"is-clickable",children:"is clickable"}),`
`,i.jsx(c.p,{children:"If this attribute is set the chip element will have a hover effect"}),`
`,i.jsx(c.p,{children:"Example:"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip chip-icon-position="left" class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal" is-clickable>Jetzt 30% Rabatt</toujou-chip>
`})}),`
`,i.jsx(c.p,{children:"Markup Example:"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal" is-clickable="">
`})}),`
`,i.jsx(c.h3,{id:"icon-position",children:"icon position"}),`
`,i.jsxs(c.p,{children:["Set if the icon should be shown on the left or right side of the text. It must be used in combination with a ",i.jsx(c.code,{children:"toujou-icon"})," element (see example)"]}),`
`,i.jsx(c.p,{children:"Example:"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip chip-icon-position="left" class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal">
    <toujou-icon class="icon chip__icon" icon-name="home"></toujou-icon> Jetzt 30% Rabatt
</toujou-chip>
`})}),`
`,i.jsx(c.p,{children:"Markup Example:"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip chip-icon-position="left" class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal">
    <toujou-icon class="icon chip__icon" icon-name="home"></toujou-icon> Jetzt 30% Rabatt
</toujou-chip>
`})}),`
`,i.jsx(c.h3,{id:"is-uppercase",children:"is uppercase"}),`
`,i.jsx(c.p,{children:"Set the chip element's text as uppercase"}),`
`,i.jsx(c.p,{children:"Example:"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip chip-icon-position="left" class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal" is-uppercase>Jetzt 30% Rabatt</toujou-chip>
`})}),`
`,i.jsx(c.p,{children:"Markup Example:"}),`
`,i.jsx(c.pre,{children:i.jsx(c.code,{className:"language-html",children:`<toujou-chip class="chip" chip-bg-color="primary" chip-border-radius="small" chip-size="normal" is-clickable="" is-uppercase>
`})})]})}function t(e={}){const{wrapper:c}={...o(),...e.components};return c?i.jsx(c,{...e,children:i.jsx(r,{...e})}):r(e)}export{t as default};
