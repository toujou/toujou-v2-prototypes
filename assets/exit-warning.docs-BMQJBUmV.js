import{u as r,j as e}from"./index-B5crmynl.js";import{M as s}from"./blocks-CnGEvhbV.js";import{E as a}from"./exit-warning.stories-CXfpEXhT.js";import"./iframe-CTcX3tQz.js";import"./preload-helper-PPVm8Dsz.js";function i(t){const n={code:"code",h1:"h1",p:"p",pre:"pre",...r(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(s,{of:a,name:"Docs"}),`
`,e.jsx(n.h1,{id:"exit-warning",children:"Exit warning"}),`
`,e.jsxs(n.p,{children:["The link must have the ",e.jsx(n.code,{children:"toujou-exit-warning"})," attribute:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`    <a class="link" target="toujou-exit-warning" href="https://google.com">Link</a>
`})}),`
`,e.jsxs(n.p,{children:["and we also need to add the ",e.jsx(n.code,{children:"exit warning"})," element to the page"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<exit-warning title="Sie sind dabei die Seite zu verlassen">
    <template>
        <span id="c283"></span>
        <p>Sie werden in <strong>\${secondsRemaining} Sekunden</strong> auf die Seite <a href="\${targetUrl}">\${targetUrl}</a> weitergeleitet. Wenn Sie dies abbrechen wollen, schließen Sie dieses Popup.</p>
    </template>
</exit-warning>
`})}),`
`,e.jsxs(n.p,{children:["The variables (",e.jsx(n.code,{children:"$secondsRemaining}"})," and ",e.jsx(n.code,{children:"${targetURL}"}),") need to be rendered like that so they are then filled by the webcomponent"]})]})}function x(t={}){const{wrapper:n}={...r(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(i,{...t})}):i(t)}export{x as default};
