import{u,j as o}from"./index-CRPybKER.js";import{M as c}from"./blocks-DcwY6Dte.js";import{B as n}from"./blockquote-grid.stories-Vhg2EKOq.js";import"./iframe-B85Ak9Zo.js";import"./preload-helper-PPVm8Dsz.js";function i(t){const e={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...u(),...t.components};return o.jsxs(o.Fragment,{children:[o.jsx(c,{of:n,name:"Docs"}),`
`,o.jsx(e.h1,{id:"toujou-blockquote-grid",children:"<toujou-blockquote-grid>"}),`
`,o.jsxs(e.p,{children:["The ",o.jsx(e.code,{children:"<toujou-blockquote-grid>"})," is a custom element that renders a grid with ",o.jsx(e.code,{children:"<toujou-blockquote>"})," elements to the page."]}),`
`,o.jsx(e.h2,{id:"markup-example",children:"Markup example"}),`
`,o.jsx(e.pre,{children:o.jsx(e.code,{className:"language-html",children:`<toujou-blockquote-grid class="toujou-blockquote-grid" blockquote-grid-count="\${args.gridCount}">
    <toujou-blockquote role="figcaption" class="toujou-blockquote" blockquote-direction="\${args.direction}">
        <img slot="image" src="https://picsum.photos/200/200" alt="quote image" />
        <blockquote slot="quote">
            <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
        </blockquote>
        <figcaption slot="author">Jack Handey</figcaption>
    </toujou-blockquote>

    <toujou-blockquote role="figcaption" class="toujou-blockquote" blockquote-direction="\${args.direction}">
        <img slot="image" src="https://picsum.photos/200/200" alt="quote image" />
        <blockquote slot="quote">
            <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
        </blockquote>
        <figcaption slot="author">Jack Handey</figcaption>
    </toujou-blockquote>

    <toujou-blockquote role="figcaption" class="toujou-blockquote" blockquote-direction="\${args.direction}">
        <img slot="image" src="https://picsum.photos/200/200" alt="quote image" />
        <blockquote slot="quote">
            <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
        </blockquote>
        <figcaption slot="author">Jack Handey</figcaption>
    </toujou-blockquote>

    <toujou-blockquote role="figcaption" class="toujou-blockquote" blockquote-direction="\${args.direction}">
        <img slot="image" src="https://picsum.photos/200/200" alt="quote image" />
        <blockquote slot="quote">
            <p class="blockquote__text">Before you criticize someone, you should walk a mile in their shoes. That way when you criticize them, you are a mile away from them and you have their shoes.</p>
        </blockquote>
        <figcaption slot="author">Jack Handey</figcaption>
    </toujou-blockquote>

</toujou-blockquote-grid>
`})}),`
`,o.jsx(e.h2,{id:"attributes",children:"Attributes"}),`
`,o.jsxs(e.p,{children:["This element has a single attribute (",o.jsx(e.code,{children:"blockquote-grid-count"}),") which we can customize to set the number of columns on the grid (on mobile there is always only one column)."]}),`
`,o.jsxs(e.h3,{id:"blockquote-grid-count-required",children:["blockquote-grid-count ",o.jsx("toujou-chip",{class:"chip","chip-bg-color":"warning",children:"required"})]}),`
`,o.jsxs(e.p,{children:["The ",o.jsx(e.code,{children:"<toujou-blockquote>"})," must have the ",o.jsx(e.code,{children:"role"})," attribute. It must be set to ",o.jsx(e.code,{children:'role="figure"'}),"."]}),`
`,o.jsxs(e.p,{children:[`| value | Example |
|---|:---|
| 1 | `,o.jsx(e.code,{children:'<toujou-blockquote-grid blockquote-grid-count="1">'}),` |
| 2 | `,o.jsx(e.code,{children:'<toujou-blockquote-grid blockquote-grid-count="2">'}),` |
| 3 | `,o.jsx(e.code,{children:'<toujou-blockquote-grid blockquote-grid-count="3">'})," |"]})]})}function d(t={}){const{wrapper:e}={...u(),...t.components};return e?o.jsx(e,{...t,children:o.jsx(i,{...t})}):i(t)}export{d as default};
